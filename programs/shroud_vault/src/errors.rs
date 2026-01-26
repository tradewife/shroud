use anchor_lang::prelude::*;

#[error_code]
pub enum ShroudError {
    #[msg("Unauthorized")]
    Unauthorized,
    #[msg("Vault is locked")]
    VaultLocked,
    #[msg("Invalid leverage")]
    InvalidLeverage,
    #[msg("Invalid strategy config")]
    InvalidStrategy,
    #[msg("Zero key not allowed")]
    ZeroKey,
}
