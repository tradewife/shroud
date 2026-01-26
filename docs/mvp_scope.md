# MVP Scope

This MVP aligns to Shroud_PRD_v1.md and focuses on a demonstrable, end-to-end flow suitable for the Solana Privacy Hack.

## Core Deliverables
- On-chain vault program with:
  - Vault creation and ownership binding (ring key + secret key shares)
  - Confidential balance commitment storage
  - Strategy config with hard max leverage cap (<= 3x)
  - Deposit/withdraw plumbing hooks for confidential SPL or commitments
- Pacifica mainnet integration:
  - Builder program approval flow (signed payloads)
  - Off-chain keeper that submits DCA/grid orders with `builder_code`
- Noir circuits (stubs for now):
  - Ring + secret auth proof
  - Risk bounds proof (max leverage, grid width, DCA frequency)
- Web UI demo:
  - Create vault
  - Deposit
  - View (balances/PnL placeholder)
  - Withdraw
  - Update strategy
  - 3D ring render for demo (no physical ring)

## Non-Goals (MVP)
- Full Arcium C-SPL integration (replace with placeholders)
- Hardware NFC provisioning pipeline

## Interfaces (First Pass)
- Instruction: `create_vault(vault_id, ring_pubkey, secret_pubkey, max_leverage_bp)`
- Instruction: `deposit(amount, commitment)`
- Instruction: `withdraw(amount, commitment)`
- Instruction: `update_strategy(config, risk_proof)`
- Instruction: `set_lock(is_locked)`
- Off-chain: Pacifica API signing + `create_market_order` / `create_order`
