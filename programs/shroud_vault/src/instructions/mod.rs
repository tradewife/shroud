pub mod create_vault;
pub mod deposit;
pub mod set_lock;
pub mod update_strategy;
pub mod withdraw;

// Export handle functions with unique names to avoid ambiguous re-exports
pub use create_vault::handle as handle_create_vault;
pub use deposit::handle as handle_deposit;
pub use set_lock::handle as handle_set_lock;
pub use update_strategy::handle as handle_update_strategy;
pub use withdraw::handle as handle_withdraw;

// Re-export types
pub use create_vault::{CreateVault, CreateVaultBumps};
pub use deposit::Deposit;
pub use set_lock::SetLock;
pub use update_strategy::UpdateStrategy;
pub use withdraw::Withdraw;
