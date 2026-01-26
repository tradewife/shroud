use anchor_lang::prelude::*;

use crate::errors::ShroudError;
use crate::state::{ShroudVault, StrategyConfig};

#[derive(Accounts)]
pub struct UpdateStrategy<'info> {
    #[account(mut)]
    pub vault_pda: Account<'info, ShroudVault>,
    pub authority: Signer<'info>,
}

pub fn handle(
    ctx: Context<UpdateStrategy>,
    strategy_config: StrategyConfig,
    _risk_proof: Vec<u8>,
) -> Result<()> {
    let vault = &mut ctx.accounts.vault_pda;

    if vault.is_locked {
        return Err(ShroudError::VaultLocked.into());
    }
    if ctx.accounts.authority.key() != vault.owner {
        return Err(ShroudError::Unauthorized.into());
    }
    strategy_config.validate(vault.max_leverage_bp)?;

    vault.strategy_config = strategy_config;
    Ok(())
}
