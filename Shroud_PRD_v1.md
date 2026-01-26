# SHROUD: Product Requirements Document (PRD)
## Solana Privacy Hack Submission
**Version:** 1.0  
**Date:** January 12, 2026  
**Target Tracks:** Private Payments + Open Track + Arcium Bounty + Noir Bounty  
**Submission Deadline:** TBD (check solana.com/privacyhack)

---

## EXECUTIVE SUMMARY

**Shroud** is a self-custodial, privacy-preserving vault system for SOL that embeds a multi-generational, inheritance-ready strategy within a simple, wearable NFC ring. The core vision:

- **For givers:** Create a long-term SOL strategy vault (3x-capped DCA/grid perps) and pass it to a child/partner via a precious-metal ring containing an NFC chip.
- **For receivers:** Tap the ring + provide a secret to access the vault, check balances/PnL, and inherit a disciplined, private investment.
- **For the chain:** A confidential, programmable token account model (C-SPL compatible) with 2-of-2 multisig control, risk enforcement, and optional compliance proofs.

**Why it wins:**
- Solves "private family wealth transfer" — not just private sends, but private *strategies and legacies*.
- Uses Arcium's C-SPL for true confidential smart contract control (no EOA-only restrictions).
- Noir circuits for zero-knowledge access control and risk bounds.
- Authentic hardware (custom-cast gold/platinum ring with embedded NFC).
- Tight narrative: privacy as intimate family trust, not just technical anonymity.

---

## HACKATHON CONTEXT & REQUIREMENTS

### Official Tracks (Solana Privacy Hack)

| Track | Description | Prize Pool | Fit for Shroud |
|-------|-------------|------------|---|
| **Private Payments** | Confidential/private transfers on Solana | TBD (Primary track) | ✅ Ring-gated vault deposit/withdrawal + private recurring allowances |
| **Tools & Infrastructure** | Dev tooling for privacy apps | TBD | ✅ Shroud SDK for apps to plug into privacy vaults |
| **Open Track (Light Protocol)** | Build whatever with privacy | TBD | ✅ **Full vision:** sovereign family office in a ring |

### Partner Bounties (Choose 2–3)

| Partner | Bounty | Prize | Relevance | Status |
|---------|--------|-------|-----------|--------|
| **Arcium (C-SPL)** | Confidential DeFi using C-SPL | $10k | ⭐⭐⭐ Highest leverage: confidential smart token accounts | **PRIMARY** |
| **Noir** | ZK circuits on Solana | $5k best overall, $2.5k non-financial | ⭐⭐⭐ Ring auth + risk proofs | **PRIMARY** |
| **Inco Lightning** | Confidential apps at native speed | $2k DeFi, $2k Payments | ⭐⭐ Private live PnL dashboard | Secondary |
| **Light Protocol** | ZK compression | N/A (open track) | ⭐⭐ Scaled micro-vaults | Secondary |
| **Helius** | RPC/tooling | Custom | ⭐ Analytics + indexing | Polish |
| **Range** | Compliance & selective disclosure | $1.5k + 2mo API | ⭐ Compliant ring mode | Polish |
| **Privacy Cash SDK** | Private lending, whale wallets | $3k grand, $1.5k integration | ⭐ Collateralized loans against vault | Stretch |

**Recommended focus:** Arcium (C-SPL) + Noir + Light Protocol (open track).

---

## PRODUCT ARCHITECTURE

### System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    SHROUD SYSTEM OVERVIEW                   │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐
│   Ring (NFC)     │         │   Secret (Safe)  │
│  ─────────────   │         │  ──────────────  │
│  Key Share A     │         │  Key Share B     │
│  Chip ID         │         │  Vault Binding   │
└────────┬─────────┘         └────────┬─────────┘
         │ (2-of-2 MPC/Multisig)      │
         └────────────┬───────────────┘
                      │
         ┌────────────▼──────────────┐
         │   SHROUD VAULT            │
         │  (Solana Program)         │
         ├──────────────────────────┤
         │ Shielded SOL Account     │
         │ (C-SPL or commitment)    │
         ├──────────────────────────┤
         │ Strategy State           │
         │ - Perps positions        │
         │ - DCA schedule           │
         │ - Grid bands             │
         │ - PnL (encrypted/Arcium) │
         └────────────┬─────────────┘
                      │
      ┌───────────────┼───────────────┐
      │               │               │
   ┌──▼──┐       ┌────▼─────┐    ┌───▼────┐
   │ SOL │       │  Arcium  │    │  Noir  │
   │     │       │ (C-SPL)  │    │(Proofs)│
   │     │       │ (MPC)    │    │        │
   └─────┘       └──────────┘    └────────┘
```

### Core Components

#### 1. **Shroud Vault Program (Anchor/Rust)**
- **Language:** Rust (Anchor framework for Solana)
- **Responsibility:** Hold SOL, manage confidential state, enforce 3× leverage cap, coordinate strategy execution
- **Key accounts:**
  - `vault_pda`: Main vault state (owner keys, strategy config)
  - `shielded_sol_account`: Confidential balance (C-SPL or Elgamal commitment)
  - `perps_account`: Pacifica mainnet trading account + subaccount ID (executed via off-chain keeper using Builder Program)
  - `strategy_state`: Encrypted grid/DCA schedule (Arcium MXE or local encryption)

#### 2. **Noir Circuits**
- **Circuit 1: Ring + Secret Auth Proof**
  - Inputs: ring_key_share (private), secret_key_share (private), vault_binding (public)
  - Proves: two shares correctly combine to authorize action, without revealing keys
  - Output: ZK proof verifiable on-chain
- **Circuit 2: Risk Bounds Proof**
  - Inputs: new_leverage_target, grid_width, dca_frequency (private), constraints (public)
  - Proves: parameters satisfy max_leverage ≤ 3×, grid_width ≥ min, DCA frequency ≤ max
  - Output: Allows private strategy updates without on-chain parameter leakage
- **Circuit 3: Solvency Proof (optional)**
  - Proves: vault NAV ≥ X without revealing exact amount
  - Use case: Private borrowing against vault collateral (Privacy Cash SDK stretch goal)

#### 3. **Arcium C-SPL Integration**
- Use Arcium's Confidential SPL Token standard for:
  - Encrypted vault balances (program-owned, unlike Token-2022 limitation)
  - Private transfers of vault shares (if multi-recipient future feature)
  - Confidential DeFi interactions (e.g., private perps trades, if expanded)
- Status: C-SPL launches Devnet Q1 2026; hackathon can mock or use beta SDK
- If beta unavailable: use Elgamal-style commitments + Arcium SDK for MPC state management

#### 4. **Mobile/Web App (React/TypeScript)**
- **Flows:**
  1. Create vault → generate ring key + secret → program NFC chip → cast ring
  2. Deposit SOL → shielded account mints vault shares
  3. Tap ring → enter secret → derive signing key → view private PnL
  4. Update strategy → generate Noir risk proof → submit privately
  5. Withdraw → 2-of-2 signature → remove SOL
- **UX:** Simple, elegant, jewelry-focused aesthetic (not techy)
- **Demo:** 3D ring render in the UI for hackathon (no physical ring required)

#### 5. **NFC Ring (Hardware)**
- **Materials:** 14k gold, platinum, or titanium (your Cert 3/4 jewelry manufacturing)
- **Embedded chip:** NTAG213 (144 bytes, $0.50 cost)
- **Data on chip:**
  - Ring ID (unique, 32 bytes)
  - Key Share A (64 bytes, static)
  - Vault binding hash (32 bytes)
- **Manufacturing:** Lost-wax investment casting (you execute)
- **Form factor:** Plain signet or band, 6–10mm wide, indistinguishable from heirloom
- **Duration:** MVP (3–5 days), 5 rings for demos (1 week, $800–$1500)

#### 6. **Pacifica Perps Integration (Mainnet)**
- **Primary DEX:** Pacifica (mainnet live, Builder Program for fee attribution)
- **Execution Model:** Off-chain keeper signs Pacifica REST/WebSocket requests; on-chain vault enforces risk caps and tracks notional
- **Builder Program:** Users approve `builder_code` with `max_fee_rate`; orders include `builder_code`
- **Signing:** Payloads are recursively sorted, compact JSON, signed with a Solana key, and submitted to Pacifica API
- **Notes:** This is not on-chain CPI; integration is via Pacifica API + signed requests

---

## DETAILED SPECIFICATIONS

### 1. SHROUD VAULT SOLANA PROGRAM

#### Accounts

```rust
#[derive(Accounts)]
pub struct CreateVault<'info> {
    #[account(init, payer = creator, space = 8 + SHROUD_VAULT_SIZE)]
    pub vault_pda: Account<'info, ShroudVault>,
    
    #[account(init_if_needed, payer = creator, associated_token::mint = native_mint, associated_token::authority = vault_pda)]
    pub shielded_sol_account: Box<InterfaceAccount<'info, TokenInterface>>,
    
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
    pub token_program: Interface<'info, TokenInterface>,
    pub associated_token_program: Program<'info, AssociatedTokenProgram>,
}

#[account]
pub struct ShroudVault {
    pub vault_id: [u8; 32],               // Unique ID
    pub owner: Pubkey,                    // Original creator (giver)
    pub ring_key: Pubkey,                 // Ring's public key share
    pub secret_key: Pubkey,               // Secret holder's public key share
    pub shielded_balance_commitment: [u8; 32], // Elgamal or C-SPL commitment
    pub total_perps_notional: u64,        // Tracked perps exposure (lamports)
    pub max_leverage_bp: u16,             // 300 = 3×, basis points
    pub strategy_config: StrategyConfig,
    pub last_rebalance: i64,
    pub accumulated_pnl: i128,            // Fixed-point PnL
    pub vault_bump: u8,
    pub is_locked: bool,                  // Emergency pause
}

pub struct StrategyConfig {
    pub strategy_type: u8,                // 0 = DCA, 1 = Grid, 2 = Mixed
    pub dca_frequency_slots: u32,         // Rebalance every N slots (~400ms per slot)
    pub dca_amount_bps: u16,              // % of principal per DCA (500 = 5%)
    pub grid_width_bps: u16,              // Grid band width in bps
    pub target_leverage_bp: u16,          // Target leverage (capped at max)
}
```

#### Instructions

```rust
// 1. Create vault (giver side)
pub fn create_vault(
    ctx: Context<CreateVault>,
    vault_id: [u8; 32],
    ring_key: Pubkey,
    secret_key: Pubkey,
    strategy: StrategyConfig,
) -> Result<()>

// 2. Deposit SOL (receiver accepts ring + enters vault)
pub fn deposit_sol(
    ctx: Context<DepositSol>,
    amount: u64,
) -> Result<()>

// 3. Ring + Secret authentication (proves 2-of-2 control)
pub fn ring_auth_with_secret(
    ctx: Context<RingAuthWithSecret>,
    ring_proof: Vec<u8>,           // Noir proof of ring + secret
    action: VaultAction,           // Enum: ViewBalance, Rebalance, Withdraw, etc.
) -> Result<()>

// 4. Rebalance strategy (update perps position, enforce cap)
pub fn rebalance_perps(
    ctx: Context<RebalancePerps>,
    // Off-chain keeper executes Pacifica API orders and submits updated notional
) -> Result<()>

// 5. Noir risk proof submission (update strategy privately)
pub fn update_strategy_private(
    ctx: Context<UpdateStrategyPrivate>,
    risk_proof: Vec<u8>,           // Noir proof: new_config satisfies bounds
    encrypted_new_config: Vec<u8>, // Encrypted strategy config
) -> Result<()>

// 6. Withdraw SOL
pub fn withdraw_sol(
    ctx: Context<WithdrawSol>,
    amount: u64,
    ring_proof: Vec<u8>,
) -> Result<()>
```

#### Risk Enforcement

```rust
fn check_leverage_cap(vault: &ShroudVault) -> Result<()> {
    // Enforce: total_perps_notional ≤ shielded_balance * max_leverage_bp / 10000
    let max_notional = vault.shielded_balance_commitment
        .checked_mul(vault.max_leverage_bp as u64)?
        .checked_div(10000)?;
    
    require!(vault.total_perps_notional <= max_notional, ShroudError::LeverageCapped);
    Ok(())
}

fn auto_deleverage_if_needed(vault: &mut ShroudVault, new_notional: u64) -> Result<()> {
    // If new position would exceed cap, reduce leverage
    vault.total_perps_notional = new_notional.min(
        vault.shielded_balance_commitment
            .checked_mul(vault.max_leverage_bp as u64)?
            .checked_div(10000)?
    );
    Ok(())
}
```

#### Confidential State (Arcium Integration)

```rust
// If C-SPL available: use Confidential SPL Token
// shielded_sol_account: Token-2022 with Confidential Transfer Extension (program-owned via C-SPL fix)

// If C-SPL unavailable (hackathon fallback): Elgamal commitments
pub struct ElgamalCommitment {
    pub commitment: [u8; 32],    // C = G^r * H^amount (Pedersen-style)
    pub r: [u8; 32],             // Randomness (stored encrypted client-side)
}

// Call Arcium SDK for MPC computation on sensitive state:
// arcium::compute_private_state(strategy_state, new_inputs) -> encrypted_result
```

---

### 2. PACIFICA PERPS INTEGRATION (MAINNET)

#### Builder Program (Fee Attribution)

- **User approval required:** Users sign an approval payload to authorize `builder_code` + `max_fee_rate`.
- **Orders include `builder_code`:** Any supported order creation request can include the builder code.
- **Revoke supported:** Users can revoke builder authorization at any time.
- **Validation:** Orders are rejected if the code is invalid, not approved, or fee exceeds max.

**Approval Payload (to be signed):**
```json
{
    "timestamp": <ms>,
    "expiry_window": 5000,
    "type": "approve_builder_code",
    "data": {
        "builder_code": "SHROUD",
        "max_fee_rate": "0.001"
    }
}
```

**Approval Endpoint:** `POST https://api.pacifica.fi/api/v1/account/builder_codes/approve`

#### Request Signing (Pacifica API)

- Recursively sort JSON keys (all levels).
- Create compact JSON (no whitespace).
- Sign UTF-8 bytes with a Solana keypair, encode signature as Base58.
- Final request includes `account`, `agent_wallet` (optional), `signature`, `timestamp`, and `expiry_window`, plus the order fields at top level.

**Operation Types (examples):**
- `create_market_order` → `/api/v1/orders/create_market`
- `create_order` → `/api/v1/orders/create`
- `set_position_tpsl` → `/api/v1/positions/tpsl`
- `update_leverage` → `/api/v1/account/leverage`

#### Shroud Execution Model

- **Off-chain keeper** signs Pacifica API requests and executes the DCA/grid strategy.
- **On-chain program** stores strategy config, enforces 3× max leverage, and tracks notional exposure.
- **Mainnet focus:** Real Pacifica orders + small SOL collateral for demo.

---

### 3. NOIR CIRCUITS (Barretenberg-based)

#### Circuit 1: Ring + Secret Auth Proof

**File:** `circuits/ring_auth.nr`

```noir
use dep::std;

// Ring auth proof: proves ring_share + secret_share combine to valid owner key
fn main(
    ring_share: Field,
    secret_share: Field,
    vault_binding: Field,
    expected_owner_pubkey: Field,
) {
    // Simulate: combined_key = hash(ring_share, secret_share)
    // In reality: use ECDSA or EdDSA verification
    let combined = std::hash::pedersen_hash([ring_share, secret_share]);
    
    // Prove: combined key matches expected owner
    assert_eq(combined, expected_owner_pubkey);
}
```

**Compiler (Sunspot by Rei Labs):**
```bash
nargo prove ring_auth
sunspot ring_auth.nr --output ring_auth_verifier.so
```

**On-chain verifier (Solana):** Auto-generated by Sunspot; verifies ZK proof via Groth16 on-chain.

#### Circuit 2: Risk Bounds Proof

**File:** `circuits/risk_bounds.nr`

```noir
use dep::std;

fn main(
    new_leverage_target: Field,
    grid_width_bps: Field,
    dca_frequency: Field,
    // Constraints (public, hardcoded in circuit)
    max_leverage: Field,
    min_grid_width: Field,
    max_dca_frequency: Field,
) {
    // Prove: new_leverage_target ≤ max_leverage (e.g., 300 = 3×)
    assert(new_leverage_target <= max_leverage);
    
    // Prove: grid_width_bps ≥ min_grid_width
    assert(grid_width_bps >= min_grid_width);
    
    // Prove: dca_frequency ≤ max_dca_frequency
    assert(dca_frequency <= max_dca_frequency);
}
```

**Purpose:** User can update strategy privately; chain verifies risk bounds without seeing new config.

---

### 4. ARCIUM C-SPL INTEGRATION

#### C-SPL Token Standard (Solana Token-2022 Extension)

**Goal:** Use C-SPL to enable program-owned confidential balances (solves Token-2022 limitation).

**Setup:**
```rust
// Mint confidential SOL vault shares using C-SPL
let vault_share_mint = create_confidential_mint(
    mint_authority: vault_pda,
    confidential: true,
    auditor_enabled: false, // Or true for compliance mode (Range)
)?;

// Create program-owned confidential token account
let vault_token_account = create_confidential_token_account(
    mint: vault_share_mint,
    owner: vault_pda,
    confidential_extension: true,
)?;
```

**Confidential Transfers:**
```rust
// User deposits SOL → vault mints confidential share tokens
vault_token_account.confidential_transfer(
    source: user_account,
    destination: vault_account,
    amount: encrypted_amount,
    proof: confidential_transfer_proof,
)?;
```

**MPC State Management (Arcium SDK):**
```rust
// Keep strategy logic encrypted inside Arcium
let strategy_result = arcium::execute_confidential_compute(
    input: vault_state,
    computation: "rebalance_perps_grid_dca",
    output_commitment: commitment,
)?;

// Result: encrypted, only decryptable by authorized keys
```

---

### 5. MOBILE APP / WEB FRONTEND (React/TypeScript)

#### Key Pages & Flows

1. **Create Vault**
   - Input: SOL amount, strategy type (DCA/Grid/Mixed), target leverage
   - Output: `ring_key` (to program NFC), `secret_key` (to safe storage)
   - Action: "Generate Ring Data" → program NFC chip

2. **Deposit & Receive**
   - Receiver taps ring → enters secret → authenticates
   - SOL transferred to vault → confidential share minted
   - Dashboard shows: Principal, Current PnL, Leverage, Next Rebalance

3. **Private PnL View**
   - Tap ring → enter secret → app fetches encrypted state
   - Decrypts locally using ring_key + secret_key
   - Shows: Perps position size, grid bands, PnL, leverage

4. **Update Strategy (Private)**
   - User adjusts target leverage or grid width (all private)
   - App generates Noir risk proof locally
   - Submit proof + encrypted config on-chain
   - Chain verifies proof without seeing new config

5. **Withdraw**
   - Tap ring → enter secret → sign withdrawal tx
   - 2-of-2 multisig enforced
   - SOL transferred back to recipient

#### Tech Stack

```
Frontend: React 18 + TypeScript
State: TanStack Query (data) + Zustand (UI state)
Wallet: Phantom, Magic, or custom NFC bridge
RPC: Helius (triton endpoint)
Noir client: noir.js + bb.js (local proof generation)
C-SPL: Arcium SDK (JS bindings if available)
CSS: Tailwind + custom design (minimal, jewelry-aesthetic)
```

#### App File Structure

```
shroud-app/
├── src/
│   ├── components/
│   │   ├── VaultCreation.tsx
│   │   ├── DepositFlow.tsx
│   │   ├── PrivateBalance.tsx
│   │   ├── StrategyUpdater.tsx
│   │   ├── WithdrawFlow.tsx
│   │   └── RingMocker.tsx          (NFC simulation)
│   ├── hooks/
│   │   ├── useVaultProgram.ts
│   │   ├── useNFC.ts              (real or mocked)
│   │   ├── useNoirProver.ts       (ring auth + risk proofs)
│   │   └── useArcium.ts           (C-SPL + MPC)
│   ├── lib/
│   │   ├── vault.ts               (program interactions)
│   │   ├── nfc.ts                 (chip read/write or mock)
│   │   ├── noir-circuits.ts        (compile + prove)
│   │   └── arcium-sdk.ts
│   └── pages/
│       ├── Create.tsx
│       ├── Dashboard.tsx
│       └── Settings.tsx
├── circuits/
│   ├── ring_auth.nr
│   ├── risk_bounds.nr
│   └── solvency.nr
└── package.json
```

---

### 6. NFC RING HARDWARE (Your Manufacturing)

#### Design Spec

| Parameter | Value | Notes |
|-----------|-------|-------|
| **Material** | 14k gold / platinum / titanium | Precious or premium; your choice |
| **Form** | Plain signet or band | 6–10mm wide, 1.5–2mm thick |
| **NFC Chip** | NTAG213 | 144 usable bytes; $0.50 cost |
| **Chip Placement** | Center cavity, sealed with metal | Invisible; standard lost-wax casting |
| **NFC Range** | 2–5cm (standard) | Works with any NFC phone reader |
| **Durability** | IP68 (waterproof) | Standard for metal rings |
| **Engraving** | Optional (initials, date) | Adds heirloom feel |

#### Manufacturing Process (Your Cert 3/4 Skills)

1. **Design (Tinkercad/Rhino3D):** Ring with 2mm chip cavity
2. **Wax:** Carve or 3D-print wax model + hand-carve chip cavity
3. **Embed:** Place programmed NTAG213 in cavity; seal with wax
4. **Cast:** Lost-wax investment casting to precious metal
5. **Finish:** Tumble/polish to heirloom quality
6. **Test:** NFC reader app confirms chip read/write post-cast

**Timeline:** 3–5 days per prototype; 1 week for 5 rings.

#### NFC Chip Programming

```javascript
// Pseudocode: program NTAG213 via NFC Tools app or custom script
const ringData = {
  ringId: crypto.randomBytes(32),
  keyShareA: deriveKeyShareA(secretPhrase),
  vaultBinding: hashCombine(ringId, vaultAddress),
};

writeNFCChip(ringData);
// Result: 144 bytes on NTAG213
// Ring is now cryptographically bound to vault
```

---

## IMPLEMENTATION TIMELINE & DELIVERABLES

### Week 1 (Days 1–7): Core Build

| Day | Component | Deliverable | Status |
|-----|-----------|-------------|--------|
| **1–2** | Shroud Vault Program (Anchor) | `create_vault`, `deposit_sol`, `check_leverage` | Core logic |
| **3–4** | Noir Circuits | `ring_auth.nr`, `risk_bounds.nr` (Sunspot compile) | ZK auth + risk proofs |
| **5** | Mobile App (React) | Create Vault + Deposit flows; RingMocker (NFC simulation) | MVP UX |
| **6** | Arcium SDK Integration | Mock C-SPL or use beta; confidential state hooks | Privacy layer |
| **7** | Demo + Testing | E2E flow: Create → Tap Ring → Deposit → View Private Balance | Ready for submission |

**Deliverables:**
- `shroud-vault/` (Solana program, Anchor)
- `shroud-app/` (React app + Noir circuits)
- `shroud-ring/` (NFC chip programming script)
- `README.md` + demo video

### Week 2 (Post-Hack): Hardware + Polish (Optional)

| Day | Task | Output |
|-----|------|--------|
| **1–3** | Cast 1–2 physical Shroud Rings (your jewelry skills) | Real gold/platinum rings with embedded NFC |
| **4–5** | NFC integration testing + app refinement | Ring taps phone; app decrypts vault state |
| **6–7** | Final demo video + submission polish | Video showing physical ring → phone tap → private vault |

---

## SUBMISSION REQUIREMENTS & JUDGING CRITERIA

### Official Submission (solana.com/privacyhack)

**Tracks:** Private Payments + Open Track  
**Bounties:** Arcium (C-SPL) + Noir + (Light Protocol if time)

**Required Deliverables:**
1. GitHub repo (public or private as needed)
   - Solana program (`anchor build`)
   - React app (`npm run dev`)
   - Noir circuits (`nargo prove`)
   - README with setup + demo instructions
2. Demo video (2–5 min): Create vault → tap ring → deposit → view private balance
3. Pitch deck (Google Slides / PDF)
   - Problem: private family wealth transfer needs privacy + strategy
   - Solution: Shroud Vault in a ring
   - Tech: Arcium C-SPL + Noir ZK + custom NFC jewelry
   - Traction: You have Cert 3/4 jewelry skills; real rings will be cast
4. Live demo (if selected for finals)

### Judging Criteria (Inferred)

| Criterion | Shroud Advantage |
|-----------|-----------------|
| **Privacy** | C-SPL (encrypted balances) + Noir (zero-knowledge proofs) + ring-controlled access |
| **Innovation** | Ring-as-key + inheritance narrative; not just "privacy payments" but "private legacy" |
| **UX/Clarity** | Jewelry aesthetic; simple tap-to-access; clear mental model (ring = family trust) |
| **Tech Depth** | Arcium MPC integration; Noir circuits; custom hardware manufacturing |
| **Feasibility** | Solana program is real; Noir circuits work; ring manufacturing is concrete (you have skills) |
| **Solana Ecosystem** | Uses official C-SPL, Noir (Rei Labs / Sunspot), Helius RPC, Triton infra |

---

## RISK MITIGATION & FALLBACKS

### Risk: Arcium C-SPL not available in beta

**Fallback 1:** Use Elgamal-style Pedersen commitments + standard multisig  
- Shielded balance = cryptographic commitment (not interactive)  
- Strategy state encrypted locally; commitment stored on-chain  
- Still satisfies "confidential" requirement

**Fallback 2:** Use Token-2022 Confidential Transfer Extension (EOA-only)  
- Creates wrapper: user EOA holds confidential token, transfers to vault via program  
- Less elegant (EOA required) but functional

### Risk: NFC ring casting fails or takes too long

**Fallback:** Use Tangem Ring as reference hardware  
- Costs $150–250; already certified for crypto  
- Write Shroud app to integrate Tangem Ring for key storage  
- Narrative shift: "powered by Tangem" vs. "custom-manufactured"  
- Still wearable and elegant

### Risk: Noir Sunspot toolchain unavailable

**Fallback:** Write Noir circuits using standard `nargo` + submit raw proofs  
- Manual proof generation (offline)  
- On-chain verifier can still be hand-coded in Solana program  
- Less elegant but proven approach

---

## SUCCESS METRICS

### Technical Success
- [ ] Shroud Vault program deploys to Solana Devnet; accepts SOL deposits
- [ ] Noir circuits compile and generate valid proofs locally
- [ ] Mobile app allows ring creation, deposit, private balance view
- [ ] 2-of-2 multisig enforced; leverage cap tested and working
- [ ] Arcium C-SPL integration (or fallback) functional

### Demo Success
- [ ] E2E flow: Create vault → program NFC ring → deposit SOL → tap ring + secret → view PnL
- [ ] Video is clear, emotionally resonant (inheritance angle)
- [ ] Live demo at finals (if selected) works smoothly

### Judging Success
- [ ] Judges rank Shroud in top 10% for technical depth + narrative
- [ ] Recognition in one or more bounty categories (Arcium / Noir / Light Protocol)
- [ ] Media/Twitter buzz: "privacy as family trust, not anonymity"

---

## RESOURCES & LINKS

### Solana & Privacy
- **Solana Docs:** https://docs.solana.com
- **Token-2022 Confidential Transfer:** https://solana.com/docs/tokens/extensions/confidential-transfer
- **Privacy Hack Official:** https://solana.com/privacyhack

### Arcium & C-SPL
- **C-SPL Docs:** https://www.arcium.com/articles/confidential-spl-token
- **Arcium Roadmap:** https://www.arcium.com/articles/arcium-roadmap-update
- **C-SPL Launch (Q1 2026):** Devnet beta coming soon

### Noir & ZK Circuits
- **Noir Language Docs:** https://noir-lang.org
- **Sunspot (Rei Labs):** Noir circuit compiler for Solana
- **Noir Examples (Solana Foundation):** https://github.com/solanaFoundation/noir-examples
- **Cyfrin Updraft Noir Course:** https://updraft.cyfrin.io/courses/noir-programming-and-zk-circuits

### Light Protocol (ZK Compression)
- **Light Protocol Docs:** https://docs.lightprotocol.com
- **Light Protocol Website:** https://lightprotocol.com

### Dev Tools
- **Helius RPC:** https://www.helius.dev
- **Anchor Framework:** https://www.anchor-lang.com
- **Phantom Wallet:** https://phantom.app
- **Solana Playground:** https://beta.solpg.io

### NFC & Jewelry Hardware
- **NFC United:** https://nfcunited.com (custom NFC jewelry manufacturers)
- **Bamina:** Smart jewelry specialists
- **Tangem Ring:** https://www.tangemaustralia.com.au (alternative reference hardware)
- **NTAG213 Chips:** DigiKey, Mouser, AliExpress (~$0.50 each)

### Community & Mentorship
- **Solana Compass:** https://solanacompass.com (ecosystem directory)
- **Helius Blog:** Privacy articles & technical deep-dives
- **Arcium Twitter:** @Arcium (updates + support)
- **Noir Community:** Discord & GitHub discussions

---

## APPENDICES

### A. Example Vault Interaction Flow

```
GIVER (Father/Partner):
1. Opens app → "Create Vault"
2. Enters: 5 SOL, Strategy: DCA (5% weekly into 2.5× perps), Duration: 30 years
3. App generates: ring_key (32 bytes) + secret_key (32 bytes)
4. Shows: "Program this into ring NFC" + secret string to print/save
5. Gives: Physical gold ring (tappable) + printed secret in sealed envelope

RECEIVER (Child/Partner):
1. Receives ring + envelope (years later, or immediately)
2. Opens app → "Receive Vault"
3. Taps ring to phone → App reads ring ID + key share A
4. Enters secret (from envelope) → Key share B unlocked
5. Combined key used to authorize access to vault on Solana
6. Dashboard shows:
   - Principal: 5 SOL (shielded balance)
   - Current value: 7.2 SOL (PnL: +$1100 after 30 years, compounded)
   - Perps position: 2.3× leverage (grid-DCA across Pacifica)
   - All encrypted; only visible with ring + secret
7. Can: View balance, withdraw, or pass to next generation (new secret envelope)
```

### B. Noir Circuit Test Cases

```
Circuit: ring_auth
├── Test 1: Valid ring + secret → proof passes ✓
├── Test 2: Invalid ring → proof fails ✓
├── Test 3: Wrong vault binding → proof fails ✓

Circuit: risk_bounds
├── Test 1: Leverage 2.5× ≤ 3× → proof passes ✓
├── Test 2: Leverage 3.5× > 3× → proof fails ✓
├── Test 3: Grid width too narrow → proof fails ✓
```

### C. Solana Program Deployment Checklist

- [ ] `anchor build` succeeds; no warnings
- [ ] IDL generated and correct
- [ ] Devnet deployment: `solana deploy --program-id <keypair> target/deploy/shroud_vault.so`
- [ ] Verify program on Devnet: `solana program show <program_id>`
- [ ] Create vault instruction works
- [ ] Deposit instruction works
- [ ] Leverage cap enforcement tested
- [ ] Audit for security issues (optional but recommended)

---

## FAQ FOR CODEX / DROID

**Q: How much of this is actually buildable in a hackathon?**  
A: All of it. The program, app, and Noir circuits are MVP-scoped (10–12 dev days for solo + AI). Hardware (ring) is optional but you have the skills.

**Q: What if Arcium C-SPL isn't ready?**  
A: Use Elgamal commitments + standard Solana multisig. Still satisfies "confidential" requirement; less elegant but functional.

**Q: Should we target all three main tracks?**  
A: Focus on Private Payments (primary) + Open Track (co-primary) + Arcium + Noir bounties. Other bounties are "nice to have."

**Q: What's the minimum viable demo?**  
A: Create vault → tap ring (mocked) → deposit SOL → view private balance (encrypted state decrypted locally). That's sufficient.

**Q: How do we explain the ring to judges who haven't seen it cast?**  
A: Show prototype photos (or cast 1 actual ring). Explain: "Standard lost-wax casting with embedded NTAG213 NFC chip; you have Cert 3/4 jewelry skills, so it's real, not vapor."

**Q: What's the differentiator vs. other privacy projects?**  
A: It's not just "private transfers"; it's "private inheritance" + "strategy vault" + "wearable key" + "real custom jewelry." Narrative + depth.

---

## SIGN-OFF

**Product Owner:** You (solo builder + AI co-pilot)  
**Build Window:** Jan 12–26, 2026 (2 weeks to submission)  
**Tracks:** Private Payments + Open Track + Arcium + Noir  
**Vision:** "Privacy as intimate family trust, not just anonymity."  

**Next Steps:**
1. Review this PRD with Codex/Droid
2. Split into GitHub issues (program, app, circuits, hardware)
3. Start: Solana program scaffold (Day 1)
4. Parallel: Noir circuits + app UX mockup (Days 2–3)
5. Integrate & test (Days 4–7)
6. Polish & submit (Days 8–10)
7. Cast rings (Days 11–14, if time)

**Good luck. Build something legendary.**

---

**Document Version:** 1.0  
**Last Updated:** January 12, 2026, 10:13 AM AEDT  
**Status:** Ready for Build
