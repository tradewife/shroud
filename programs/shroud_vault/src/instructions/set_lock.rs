use anchor_lang::prelude::*;

use crate::errors::ShroudError;
use crate::state::ShroudVault;

#[derive(Accounts)]
pub struct SetLock<'info> {
    #[account(mut)]
    pub vault_pda: Account<'info, ShroudVault>,
    pub authority: Signer<'info>,
}

pub fn handle(ctx: Context<SetLock>, is_locked: bool) -> Result<()> {
    let vault = &mut ctx.accounts.vault_pda;

    if ctx.accounts.authority.key() != vault.owner {
        return Err(ShroudError::Unauthorized.into());
    }

    vault.is_locked = is_locked;
    Ok(())
}
