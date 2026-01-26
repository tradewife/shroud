# Shroud Pitch Deck Outline
# Solana Privacy Hackathon 2026

## Slide 1: Title

**Title:** Shroud
**Tagline:** Privacy comes full circle. Never sell your SOL.
**Visual:** Gold ring on black background, minimalist typography
**Hackathon:** Solana Privacy Hackathon 2026

---

## Slide 2: Problem

**Headline:** Public ledgers expose too much.

**Bullets:**
- Long-horizon holders don't want analysis firms watching their positions
- Inheritance requires sharing keys (security nightmare)
- Privacy apps exist, but they're not inheritable
- DeFi strategies are public (leverage, PnL, beneficiaries)

**Visual:** Solana explorer with transparent wallet balances, red arrows pointing to vulnerabilities

---

## Slide 3: Solution

**Headline:** Sovereign, private, inheritable vaults.

**Shroud:**
- Self-custodial SOL vault with confidential balances
- Physical key ritual (NFC ring) for access control
- Disciplined perps strategy on Drift Protocol (3× leverage cap)
- Zero-knowledge proofs for risk enforcement

**Visual:** Ring, Solana logo, Noir logo, Drift logo arranged in clean grid

---

## Slide 4: Privacy Tech Stack

**What Makes Shroud Private:**

1. **Arcium C-SPL:**
   - Confidential balances (encrypted SOL)
   - On-chain only sees commitments
   - First-class Solana privacy primitive

2. **Noir ZK Proofs:**
   - Ring + secret authentication (no private keys on-chain)
   - Risk bounds proof (leverage ≤ 3×) without revealing parameters
   - ZK-friendly state layout for compression

3. **Physical Key Ritual:**
   - 2-of-2 access: Ring + secret envelope
   - NFC chip embedded in precious metal
   - Inheritance = Heirloom, not seed phrase

**Visual:** Technical architecture diagram with encrypted data flow

---

## Slide 5: How It Works

**User Journey:**

1. **Create Vault**
   - Generate ring key + secret key
   - Choose strategy (DCA/grid/mixed)
   - Set leverage cap (≤ 3×)

2. **Program Ring**
   - Tap phone to NFC chip
   - Write ring key cryptographically
   - Ring is now physical vault key

3. **Deposit SOL**
   - Encrypt SOL via C-SPL
   - On-chain sees commitment, not amount
   - Strategy executes on Drift

4. **Inheritance Ritual**
   - Pass ring to next generation
   - They receive sealed secret envelope
   - Only ring + secret = vault access

**Visual:** Step-by-step flow with icons

---

## Slide 6: Drift Protocol Integration

**On-Chain, Not Off-Chain:**

- Vault program CPIs to Drift Protocol
- Drift subaccount tracks perps position
- Leverage enforced at vault + Drift level
- Real-time rebalancing (no keeper fees)

**Why Drift:**
- Battle-tested perps engine
- Deep liquidity on Solana
- On-chain enforcement (not black box)

**Visual:** Vault → Drift CPI diagram with position tracking

---

## Slide 7: Zero-Knowledge Proofs

**Noir Circuits:**

1. **ring_auth.nr:**
   - Proves ring key + secret key ownership
   - No private keys ever on-chain
   - Fast proof generation (2s client-side)

2. **risk_bounds.nr:**
   - Proves strategy respects 3× leverage cap
   - Proves grid width ≥ minimum
   - Proves DCA frequency within bounds
   - No raw parameters revealed to chain

**Why Noir:**
- Solana-native verification
- Type-safe circuits
- Easy on-chain verification

**Visual:** Noir code snippet + proof verification flow

---

## Slide 8: Vault State (ZK-Friendly Layout)

**Account Structure:**

```rust
pub struct ShroudVault {
    pub vault_id: [u8; 32],
    pub owner: Pubkey,
    pub ring_key: Pubkey,
    pub secret_key: Pubkey,
    pub encrypted_balance: [u8; 32],  // C-SPL commitment
    pub drift_subaccount: [u8; 32],   // Perps tracking
    pub strategy_config: StrategyConfig,
    pub max_leverage_bp: u16,       // 300 (3×)
    // ... more fields
}
```

**ZK-Friendly Features:**
- Field arithmetic (not packed bits)
- Pedersen commitment-friendly
- Easy to hash for root compression

**Visual:** Vault account structure diagram

---

## Slide 9: Demo Flow

**Watch Us:**

1. **Create Vault #001**
   - Ring + secret generation
   - DCA strategy: 2.5× leverage

2. **Program Ring**
   - NFC tap writes ring_key

3. **Deposit 5 SOL**
   - C-SPL encrypts → commitment

4. **View Private PnL**
   - Ring tap + secret entry
   - Decrypt vault locally (never on-chain)
   - Shows: Principal, PnL, Leverage, Drift position

5. **Update Strategy**
   - Noir risk proof: 2.5× → 2.8× (still ≤ 3×)
   - Chain verifies without seeing new config

**Visual:** Demo screenshots with annotations

---

## Slide 10: Competitive Advantage

**What Shroud Does Differently:**

| Feature | Shroud | Competitors |
|---------|---------|--------------|
| **Physical Key** | ✓ NFC ring ritual | ❌ Seed phrases only |
| **Inheritance** | ✓ Heirloom model | ❌ No clean solution |
| **Confidential Balances** | ✓ C-SPL native | ❌ Off-chain encryption |
| **On-Chain Execution** | ✓ Drift CPI | ❌ Off-chain black box |
| **ZK Proofs** | ✓ Noir risk enforcement | ❌ No proof system |
| **Privacy + Performance** | ✓ Both | ❌ Tradeoff |

**Visual:** Competitive comparison table

---

## Slide 11: Hackathon Fit

**Tracks & Bounties:**

✅ **Private Payments Track (Primary)**
- Confidential SOL deposits/withdrawals
- C-SPL integration
- Noir access control

✅ **Arcium Bounty: End-to-End Private DeFi ($10k)**
- C-SPL confidential balances
- Arcium testnet integration

✅ **Aztec/Noir Bounty: ZK Applications ($10k)**
- Noir ring auth circuit
- Noir risk bounds circuit
- On-chain verification

✅ **Open Track (Light Protocol) ($18k)**
- Full private vault stack
- Comprehensive documentation

**Visual:** Hackathon logo + bounty icons

---

## Slide 12: Technical Depth

**Production-Ready Code:**

- Anchor 0.31+ program (Solana 2.0.15)
- Mollusk unit tests (fast feedback)
- Trident fuzz tests (security validation)
- Devnet deployed and verified

**Architecture:**
- PDA-based vault state
- 2-of-2 ring+secret access control
- CPI to Drift Protocol
- On-chain Noir proof verification
- ZK-friendly state layout

**Visual:** Code architecture diagram with test coverage

---

## Slide 13: Security Considerations

**Defense in Depth:**

1. **Access Control:**
   - Ring key (physical factor)
   - Secret key (knowledge factor)
   - 2-of-2 = Vault ownership

2. **Privacy:**
   - C-SPL encrypted balances
   - Noir proofs (no parameter leakage)
   - Local decryption only (ring + secret)

3. **Risk Enforcement:**
   - Program-level 3× leverage cap
   - Drift subaccount monitoring
   - Noir risk proof verification

4. **CPI Safety:**
   - Hardcoded CPI targets (Drift program ID)
   - Account reloaded after CPI
   - No unchecked arithmetic

**Visual:** Security onion diagram (layers of defense)

---

## Slide 14: Roadmap

**Phase 1: Hackathon MVP (Jan 2026)**
- ✅ Vault program on devnet
- ✅ C-SPL confidential balances
- ✅ Noir circuits (ring auth + risk bounds)
- ✅ Frontend demo
- ✅ Drift Protocol CPI integration

**Phase 2: Mainnet Beta (Q2 2026)**
- 🔄 Deploy to Solana mainnet
- 🔄 Real ring manufacturing (NFC chip sourcing)
- 🔄 Mobile app (ring programming)
- 🔄 Noir proof optimization

**Phase 3: Scale (Q3 2026)**
- ⏳ Multiple vaults per family
- ⏳ Root compression (rollup many vaults)
- ⏳ Cross-chain vaults (Ethereum, Bitcoin)
- ⏳ Institutional vaults (family offices)

**Visual:** Timeline with milestones

---

## Slide 15: Market

**Who Needs Shroud?**

1. **Long-Horizon SOL Holders**
   - Don't want to announce positions
   - Want disciplined growth (no degen)
   - Care about privacy as trust

2. **Family Wealth Management**
   - Inheritance without key sharing nightmare
   - Generational vaults
   - Physical key ritual = Heirloom

3. **Privacy-Conscious Institutions**
   - Family offices
   - DAOs with private treasuries
   - Anonymous whales

**TAM:** $1B+ in SOL looking for private, disciplined custody

**Visual:** Target audience avatars

---

## Slide 16: Team

**Built by Solana Privacy Hackathon Team:**

- **Lead Developer:** [Your Name] - Anchor + Noir + ZK
- **Frontend Designer:** [Name] - React + UX
- **Circuit Engineer:** [Name] - Noir + cryptography
- **Strategy Researcher:** [Name] - Drift Protocol + perps

**Advisors:**
- Arcium Team (C-SPL guidance)
- Drift Team (perps integration)
- Noir Community (ZK proofs)

**Visual:** Team photos + advisor logos

---

## Slide 17: Ask

**What We Need:**

**For Hackathon:**
- 🗳 Vote for Private Payments Track
- 🗳 Vote for Arcium Bounty
- 🗳 Vote for Aztec/Noir Bounty
- 🗳 Vote for Open Track

**Post-Hackathon:**
- 💰 Grant funding for ring manufacturing
- 💰 Grant funding for mobile app development
- 💰 Institutional pilot partnerships

**Contact:**
- Email: ops@shroud.app
- Discord: [Your Discord]
- Twitter: [@ShroudVault](https://twitter.com/ShroudVault)

**Visual:** Call-to-action with QR code

---

## Slide 18: Thank You

**Shroud**
Sovereign. Private. Precise.

Privacy comes full circle.
Never sell your SOL.

**Solana Privacy Hackathon 2026**

[End of deck]
