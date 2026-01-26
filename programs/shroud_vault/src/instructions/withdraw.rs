use anchor_lang::prelude::*;

use crate::errors::ShroudError;
use crate::state::ShroudVault;

#[derive(Accounts)]
pub struct Withdraw<'info> {
    #[account(mut)]
    pub vault_pda: Account<'info, ShroudVault>,
    pub authority: Signer<'info>,
}

pub fn handle(ctx: Context<Withdraw>, new_commitment: [u8; 32]) -> Result<()> {
    let vault = &mut ctx.accounts.vault_pda;

    if vault.is_locked {
        return Err(ShroudError::VaultLocked.into());
    }
    if ctx.accounts.authority.key() != vault.owner {
        return Err(ShroudError::Unauthorized.into());
    }

    vault.shielded_balance_commitment = new_commitment;
    Ok(())
}
