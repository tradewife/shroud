<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# can you put copy and prd in a .md please

Below is a single `.md` file you can paste directly into your repo or canvas.

```markdown
# SHROUD: Sovereign Privacy Vault for SOL  
## Website Copy + Product Requirements Document (PRD)  
**Version:** 2.0  
**Date:** January 27, 2026  

---

## 1. Website Copy (Production-Ready)

### [Header / Navigation]

- Strategy  
- The Ring  
- Technology  
- Direct Inquiry  

---

### [Hero]

**Privacy comes full circle.**  
**Never sell your SOL.**

Shroud is a self‑custodial SOL vault that hides your positions, parameters, and PnL while it runs a disciplined perps strategy on Drift Protocol. Your vault operates in encrypted space, enforced by zero‑knowledge proofs, while the public chain only sees commitments—not your family’s future.

- **[Join the Vault Inquiry List]**  
- *Curated access for the Solana Privacy Hackathon. Limited ring prototypes available.*

---

### [Value Proposition]

**Privacy in your hands.**

Public ledgers are too transparent for long‑horizon, high‑conviction holders. Shroud lets you decide what the chain sees and what stays sealed inside your vault. We combine confidential balances and zero‑knowledge risk proofs so your SOL can compound without broadcasting your strategy, exposure, or beneficiaries to analysis firms.

---

### [The Ring]

**A sovereign key you can wear.**

The core key is physical: a simple metal ring with an embedded NTAG‑class NFC chip that is cryptographically bound to your vault. From the outside it looks like a clean, minimal band; from the inside it is a hardware factor in a 2‑of‑2 control scheme.

- **Indistinguishable design:** Plain bands or signets in 14k gold, platinum, or titanium, with the chip completely invisible in the metal.  
- **Hardware‑gated access:** A compact NFC chip stores a vault binding and key share; tapping the ring plus a secret unlocks your private vault interface.  
- **2‑of‑2 security:** Access always requires both the ring and a separate secret, so possession alone is never enough to view or move assets.

---

### [The Strategy]

**Disciplined leverage. Private execution.**

Shroud doesn’t just store SOL; it runs a rules‑based strategy on Drift perps under an enforced 3× notional ceiling. Your vault can express DCA, grid, or mixed profiles while keeping all internal parameters confidential.

- **3× hard ceiling:** Program logic and zero‑knowledge proofs guarantee your notional exposure never exceeds 3× your confidential collateral.  
- **On‑chain execution:** The vault interacts with Drift on Solana via CPI, so positions live on a battle‑tested perps engine instead of an off‑chain black box.  
- **Private PnL:** While the outside world sees generic settlement flows, only the ring holder can decrypt the vault’s true position, leverage, and PnL view.

---

### [The Technology]

**Private by default on Solana.**

Shroud composes directly with Solana’s emerging privacy stack: Arcium’s Confidential SPL Token standard, Noir circuits, and ZK‑friendly data layout for scale.

- **Confidential balances (C‑SPL):** Vault collateral is held as encrypted balances using C‑SPL, so external observers cannot see how much SOL backs your strategy.  
- **Noir risk proofs:** Noir circuits prove on‑chain that each strategy update respects a 3× leverage bound and other constraints without revealing the raw parameters.  
- **Compression and scale:** ZK‑friendly state layout allows many micro‑vaults to roll up into shared roots, maximizing the anonymity set for individual vaults.

---

### [Call to Action]

**Join the quiet side of Solana.**

Shroud is for people who care about sovereign, unadvertised, long‑horizon positions—not public flexing. Request access to the private demo and the first production ring prototypes.

- **[Request Vault Access]**

---

### [Footer]

- Product  
- Strategy  
- Technology  
- Contact: ops@shroud.app  

*Built for the Solana Privacy Hackathon. © 2026 Shroud. Sovereign. Private. Precise.*

---

## 2. Product Requirements Document (PRD)

### 2.1 Executive Summary

Shroud is a self‑custodial, privacy‑preserving SOL vault that encodes a long‑term, leverage‑capped perps strategy inside a minimal NFC ring + secret pair.

- **For givers:** Set up a disciplined SOL vault (3×‑capped Drift perps strategy), bind it to a ring, and hand over a physical object that carries a private, programmable legacy.  
- **For receivers:** Tap the ring, provide the secret, and view or manage a private strategy without revealing position sizes, parameters, or PnL on‑chain.  
- **For the chain:** Provide a reusable vault primitive that combines C‑SPL confidential balances with Noir proofs for access control and risk bounds.

**Hackathon targets**

- Tracks: Private Payments, Open Track.  
- Bounties: Arcium (C‑SPL), Noir (ZK circuits), optionally Light Protocol / infra if time.

**Core differentiators**

- Privacy framed as **family wealth, inheritance, and discretion**, not only anonymous transfers.  
- Real composition with Solana’s privacy stack (C‑SPL + Noir) instead of ad‑hoc encryption.  
- Tangible hardware (NFC ring) as a simple mental model: ring + secret = private family vault.

---

### 2.2 High-Level Architecture

#### Components

1. **Shroud Vault Program (Solana / Anchor)**  
   - Owns a confidential collateral account.  
   - Tracks notional exposure via a Drift subaccount.  
   - Enforces leverage caps and strategy constraints.  
   - Verifies Noir proofs for auth and risk updates.

2. **Drift Perps Integration**  
   - Vault‑owned Drift subaccount or vault abstraction holds perps positions.  
   - CPI calls implement DCA and grid orders under the vault’s configured strategy.

3. **Noir Circuits**  
   - **Auth circuit:** Proves “ring share + secret share corresponds to this vault’s key” without revealing either.  
   - **Risk circuit:** Proves “proposed strategy parameters are within public risk bounds (≤ 3× leverage, etc.)” without revealing exact values.

4. **Arcium C‑SPL Integration**  
   - Represent vault collateral as confidential SPL balances.  
   - Allow programmatic interaction with encrypted balances without exposing them publicly.

5. **Frontend (React/TypeScript)**  
   - Flows for creating a vault, depositing, tapping the ring + secret to view private PnL, updating the strategy, and withdrawing.

6. **NFC Ring Hardware**  
   - NTAG‑class NFC chip storing ring ID, key share A, and vault binding.  
   - Precious‑metal band or signet with sealed internal cavity.

---

### 2.3 System Overview (Conceptual)

- User creates a Shroud vault → program derives a `vault_pda` and C‑SPL collateral account.  
- User configures a strategy (DCA/grid/mixed) and sets max leverage (3×).  
- App generates ring key share + secret key share, writes ring data to the NFC chip, and stores the secret separately.  
- Deposits into the vault create encrypted collateral in the C‑SPL account.  
- Vault executes strategy on Drift via CPI, respecting the leverage cap.  
- Ring + secret auth is proven via Noir to unlock privileged actions (view private state, update strategy, withdraw).

---

### 2.4 Shroud Vault Program (Solana)

#### Responsibilities

- Maintain core vault state and ownership bindings.  
- Hold confidential collateral via C‑SPL.  
- Track and limit perps exposure on Drift.  
- Enforce 3× max leverage at all times.  
- Accept Noir proofs for private config updates and auth.

#### Key State Fields (conceptual)

```text
ShroudVault {
  vault_id: [u8; 32],
  owner: Pubkey,                 // Logical “giver” or controller
  ring_key: Pubkey,              // Ring’s derived public key share
  secret_key: Pubkey,            // Secret’s public key share
  cspl_collateral_handle: ... ,  // Reference to the confidential balance
  total_perps_notional: u64,     // Current notional exposure
  max_leverage_bp: u16,          // 300 = 3×
  strategy_config: StrategyConfig,
  last_rebalance_slot: i64,
  accumulated_pnl: i128,
  vault_bump: u8,
  is_locked: bool
}

StrategyConfig {
  strategy_type: u8,             // 0 = DCA, 1 = Grid, 2 = Mixed
  dca_frequency_slots: u32,
  dca_amount_bps: u16,
  grid_width_bps: u16,
  target_leverage_bp: u16
}
```


#### Core Instructions (API sketch)

- `create_vault(vault_id, ring_key, secret_key, strategy_config)`
- `deposit_collateral(amount)`
- `ring_auth_with_secret(ring_proof, action)` – proof from Noir auth circuit.
- `rebalance_to_strategy()` – interacts with Drift perps via CPI.
- `update_strategy_private(risk_proof, encrypted_strategy_config)` – proof from Noir risk circuit.
- `withdraw_collateral(amount, ring_proof)`.


#### Risk Enforcement (Conceptual)

- The program derives maximum allowed notional from confidential collateral (via commitments / C‑SPL view) and `max_leverage_bp`.
- Any rebalance or position change that would exceed 3× leverage is rejected, or automatically truncated to the permitted maximum.
- All strategy updates must be accompanied by a Noir proof that the new configuration respects hard‑coded public constraints.

---

### 2.5 Drift Perps Integration

- Each vault owns a Drift subaccount or uses Drift’s vault abstraction.
- The Shroud program issues CPI calls to place or adjust perps orders according to the vault’s strategy.
- Strategy types:
    - **DCA:** Periodic buys or sells of SOL‑denominated perps.
    - **Grid:** Ladder of limit orders across defined price bands.
    - **Mixed:** Combination of DCA frequency and grid bands.
- PnL and exposure are ultimately reflected in the subaccount, while Shroud tracks notional and constraints.

---

### 2.6 Noir Circuits

#### Auth Circuit

- Inputs (private): ring key share, secret key share.
- Inputs (public): vault binding / expected owner key.
- Proves: combining the private shares yields the expected key for this vault.
- Used for: granting access to privileged actions (view private metrics, withdraw, update strategy).


#### Risk Bounds Circuit

- Inputs (private): new strategy parameters (e.g., target leverage, grid width, DCA frequency).
- Inputs (public): max leverage (3×), minimum grid width, maximum DCA frequency, and any other public constraints.
- Proves: new parameters are within the allowed bounds.
- Used for: updating strategy config without leaking the exact numbers.

---

### 2.7 Arcium C‑SPL Integration

- Use C‑SPL to represent vault collateral as encrypted balances that can be consumed by the Shroud program without revealing exact amounts on‑chain.
- Support program‑owned confidential balances (solving the EOA limitation of earlier confidential extensions).
- Optionally define an auditor or compliance pathway if a bounty or future integration requires selective disclosure.

---

### 2.8 Frontend / App

#### Main Flows

1. **Create Vault**
    - Input: initial SOL amount, strategy type (DCA, Grid, Mixed), basic risk preferences.
    - Output: vault address, ring key share, secret key share, NFC payload.
2. **Deposit**
    - User deposits SOL from a wallet.
    - App routes this into the C‑SPL collateral account controlled by the vault.
3. **Tap \& View**
    - User taps ring, enters secret.
    - App reconstructs keying material, fetches encrypted state, and decrypts a private view (PnL, leverage, parameters).
4. **Update Strategy (Private)**
    - User adjusts parameters in the UI.
    - App generates Noir risk proof and submits it with encrypted config.
5. **Withdraw**
    - User performs ring + secret auth.
    - App submits a withdrawal transaction from the vault back to a standard SOL account.

#### Tech Stack (suggested)

- React + TypeScript.
- Wallet adapters (e.g., Phantom / Solana wallet adapter).
- Noir JS tooling for local proof generation.
- C‑SPL / Arcium SDK bindings as available.

---

### 2.9 NFC Ring Hardware

- **Chip:** NTAG‑class NFC chip (e.g., NTAG213), ~144 bytes, ISO/IEC 14443 Type A.
- **Form factor:** Plain precious‑metal band or signet, 6–10 mm wide, with internal cavity for chip, fully sealed.
- **On‑chip data:**
    - Ring ID (unique 32 bytes).
    - Key share A.
    - Vault binding hash.
- **Role:** Physical factor in a 2‑of‑2 scheme; quantum‑resistant cryptography and risk proofs live in the Solana stack (Noir + C‑SPL), not in the chip.

---

### 2.10 Scope, Timeline, Success

#### Hackathon Scope

- Shroud Vault program deployed to Devnet with:
    - Vault creation, deposit, leverage enforcement, Drift CPI rebalance, confidential collateral integration (C‑SPL or commitment fallback).
- Noir circuits:
    - Auth circuit and risk bounds circuit compiled and producing valid proofs.
- Frontend:
    - E2E demo flow (mock NFC if needed): Create vault → deposit → tap ring + secret → view private PnL → update strategy → see updated behavior.


#### Success Metrics

- Technical: working Devnet demo with visible, verifiable constraints and private views.
- Narrative: judges clearly understand “private family vault on Drift, keyed by a ring, enforced by ZK + C‑SPL.”
- Extensibility: architecture that can evolve into production with upgraded chips or additional privacy layers if desired.

---

**End of Document v2.0**

```
```

