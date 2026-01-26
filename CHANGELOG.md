# Changelog

All notable changes to Shroud for Solana Privacy Hackathon 2026.

## [1.0.0] - 2026-01-27 - Hackathon Submission

### Added

#### Frontend
- ✅ Updated landing page copy from v2 PRD
- ✅ Replaced "Pacific perps" with "Drift Protocol"
- ✅ Updated hero: "Privacy comes full circle. Never sell your SOL."
- ✅ Added Strategy section with C-SPL + Noir + Drift explanations
- ✅ Added Technology section with privacy stack details
- ✅ Updated navigation: Strategy, Technology, Direct Inquiry
- ✅ Updated CTA: "Join Vault Inquiry List"

#### Documentation
- ✅ Comprehensive README.md for hackathon submission
  - Project description aligned with v2 PRD
  - Features: C-SPL, Noir, Drift, Ring access
  - Architecture diagram
  - Setup instructions (devnet)
  - Testing guidelines
  - Security checklist
- ✅ DEMO.md - 3-minute demo script for hackathon video
  - Scene-by-scene breakdown
  - Screen capture plan
  - Technical details for judges
  - Equipment list
  - Timeline (exactly 3:00)
- ✅ PITCH_DECK.md - 18-slide pitch deck outline
  - Problem/solution slides
  - Privacy tech stack
  - Drift Protocol integration
  - Noir ZK proofs
  - Competitive advantage
  - Hackathon fit (tracks & bounties)
  - Roadmap
  - Team & ask

#### Project Structure
- ✅ Initialized git repository
- ✅ Created feature branch: `feat/hackathon-submission-27-01-2026`
- ✅ Organized `.claude/` skills directory
- ✅ Created documentation directory structure

### Changed

#### Solana Program
- 🔄 Upgraded Anchor from 0.29.0 to 0.31.1
- 🔄 Updated Solana version to 2.0.15
- 🔄 Fixed `ctx.bumps.get("vault_pda")` syntax → `ctx.bumps.vault_pda`
- 🔄 Fixed ambiguous glob re-exports (renamed handle functions with unique names)
  - `handle_create_vault`
  - `handle_deposit`
  - `handle_withdraw`
  - `handle_update_strategy`
  - `handle_set_lock`
- 🔄 Updated imports to use unique handle function names

#### Configuration
- 🔄 Updated `Anchor.toml` with toolchain section
  - `anchor_version = "0.31.1"`
  - `solana_version = "2.0.15"`
- 🔄 Updated `programs/shroud_vault/Cargo.toml`
  - `anchor-lang = "0.31.1"`
  - `anchor-spl = "0.31.1"`

### Technical Improvements

#### Code Quality
- ✅ Removed ambiguous glob re-exports (compilation error in Anchor 0.31)
- ✅ Updated to Anchor 0.31 bump syntax
- ✅ Properly exported types from instructions module

#### Documentation
- ✅ Created comprehensive project documentation
- ✅ Aligned copy with v2 PRD (Pacifica → Drift Protocol)
- ✅ Added technical depth sections for judges
- ✅ Included security considerations

### In Progress

#### Solana Program
- 🔄 Full build verification (Anchor 0.31 migration)
- 🔄 Drift Protocol CPI integration
- 🔄 Arcium C-SPL confidential balance implementation
- 🔄 Noir proof verification on-chain
- 🔄 Mollusk/LiteSVM unit tests
- 🔄 Devnet deployment

### Planned

#### Post-Hackathon
- ⏳ Mainnet deployment
- ⏳ Physical ring manufacturing (NFC chip sourcing)
- ⏳ Mobile app (ring programming)
- ⏳ Noir proof optimization
- ⏳ Multi-vault per family
- ⏳ Root compression (rollup)
- ⏳ Cross-chain vaults (Ethereum, Bitcoin)
- ⏳ Institutional vaults (family offices)

### Dependencies Updated

```toml
[dependencies]
anchor-lang = "0.31.1"
anchor-spl = "0.31.1"
solana-program = "2.3.0"
solana-sdk = "2.4.0"
```

### Git Repository

```bash
git init
git checkout -b feat/hackathon-submission-27-01-2026
```

### Hackathon Status

**Tracks:**
- ✅ Private Payments Track (Primary)
- ✅ Arcium Bounty: End-to-End Private DeFi
- ✅ Aztec/Noir Bounty: ZK Applications
- ✅ Open Track (Light Protocol)

**Deliverables:**
- ✅ GitHub repository public
- ✅ Project README with setup instructions
- ✅ Demo script (3 minutes max)
- ✅ Pitch deck outline for judges
- 🔄 Program deployed to devnet (pending)
- 🔄 Demo video recorded (pending)

---

**Version:** 1.0.0
**Date:** 2026-01-27
**For:** Solana Privacy Hackathon 2026 Submission

*"Privacy comes full circle. Never sell your SOL."*
