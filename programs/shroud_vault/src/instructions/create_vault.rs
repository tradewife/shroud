use anchor_lang::prelude::*;

use crate::errors::ShroudError;
use crate::state::{ShroudVault, StrategyConfig, MAX_LEVERAGE_BP};

#[derive(Accounts)]
#[instruction(vault_id: [u8; 32])]
pub struct CreateVault<'info> {
    #[account(
        init,
        payer = creator,
        space = 8 + ShroudVault::LEN,
        seeds = [b"vault", creator.key().as_ref(), vault_id.as_ref()],
        bump
    )]
    pub vault_pda: Account<'info, ShroudVault>,
    #[account(mut)]
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn handle(
    ctx: Context<CreateVault>,
    vault_id: [u8; 32],
    ring_key: Pubkey,
    secret_key: Pubkey,
    max_leverage_bp: u16,
    strategy_config: StrategyConfig,
) -> Result<()> {
    if ring_key == Pubkey::default() || secret_key == Pubkey::default() {
        return Err(ShroudError::ZeroKey.into());
    }
    if max_leverage_bp > MAX_LEVERAGE_BP {
        return Err(ShroudError::InvalidLeverage.into());
    }
    strategy_config.validate(max_leverage_bp)?;

    let vault = &mut ctx.accounts.vault_pda;
    let now = Clock::get()?.unix_timestamp;

    vault.vault_id = vault_id;
    vault.owner = ctx.accounts.creator.key();
    vault.ring_key = ring_key;
    vault.secret_key = secret_key;
    vault.shielded_balance_commitment = [0u8; 32];
    vault.total_perps_notional = 0;
    vault.max_leverage_bp = max_leverage_bp;
    vault.strategy_config = strategy_config;
    vault.last_rebalance = now;
    vault.accumulated_pnl = 0;
    vault.vault_bump = ctx.bumps.vault_pda;
    vault.is_locked = false;

    Ok(())
}
