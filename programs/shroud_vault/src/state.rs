use anchor_lang::prelude::*;

pub const MAX_LEVERAGE_BP: u16 = 300;

#[account]
pub struct ShroudVault {
    pub vault_id: [u8; 32],
    pub owner: Pubkey,
    pub ring_key: Pubkey,
    pub secret_key: Pubkey,
    pub shielded_balance_commitment: [u8; 32],
    pub total_perps_notional: u64,
    pub max_leverage_bp: u16,
    pub strategy_config: StrategyConfig,
    pub last_rebalance: i64,
    pub accumulated_pnl: i128,
    pub vault_bump: u8,
    pub is_locked: bool,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, Default)]
pub struct StrategyConfig {
    pub strategy_type: u8,
    pub dca_frequency_slots: u32,
    pub dca_amount_bps: u16,
    pub grid_width_bps: u16,
    pub target_leverage_bp: u16,
}

impl StrategyConfig {
    pub const LEN: usize = 1 + 4 + 2 + 2 + 2;

    pub fn validate(&self, max_leverage_bp: u16) -> Result<()> {
        if self.dca_frequency_slots == 0 || self.grid_width_bps == 0 {
            return Err(crate::errors::ShroudError::InvalidStrategy.into());
        }
        if self.target_leverage_bp > max_leverage_bp {
            return Err(crate::errors::ShroudError::InvalidLeverage.into());
        }
        Ok(())
    }
}

impl ShroudVault {
    pub const LEN: usize = 32 + 32 + 32 + 32 + 32 + 8 + 2 + StrategyConfig::LEN + 8 + 16 + 1 + 1;
}
