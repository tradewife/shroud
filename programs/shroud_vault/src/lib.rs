use anchor_lang::prelude::*;

pub mod errors;
pub mod instructions;
pub mod state;

use instructions::{CreateVault, Deposit, SetLock, UpdateStrategy, Withdraw};
use state::StrategyConfig;

declare_id!("Fg6PaFpoGXkYsidMpWxTWqR9AgP4c2h7NcEbfJcFuC7C");

#[program]
pub mod shroud_vault {
    use super::*;

    pub fn create_vault(
        ctx: Context<CreateVault>,
        vault_id: [u8; 32],
        ring_key: Pubkey,
        secret_key: Pubkey,
        max_leverage_bp: u16,
        strategy_config: StrategyConfig,
    ) -> Result<()> {
        handle_create_vault(
            ctx,
            vault_id,
            ring_key,
            secret_key,
            max_leverage_bp,
            strategy_config,
        )
    }

    pub fn deposit(ctx: Context<Deposit>, new_commitment: [u8; 32]) -> Result<()> {
        handle_deposit(ctx, new_commitment)
    }

    pub fn withdraw(ctx: Context<Withdraw>, new_commitment: [u8; 32]) -> Result<()> {
        handle_withdraw(ctx, new_commitment)
    }

    pub fn update_strategy(
        ctx: Context<UpdateStrategy>,
        strategy_config: StrategyConfig,
        risk_proof: Vec<u8>,
    ) -> Result<()> {
        handle_update_strategy(ctx, strategy_config, risk_proof)
    }

    pub fn set_lock(ctx: Context<SetLock>, is_locked: bool) -> Result<()> {
        handle_set_lock(ctx, is_locked)
    }
}
