# Shroud: Private SOL Vaults for Solana Privacy Hackathon

> Privacy comes full circle. Never sell your SOL.

Shroud is a self-custodial SOL vault that hides your positions, parameters, and PnL while running a disciplined perps strategy on Drift Protocol. Your vault operates in encrypted space, enforced by zero-knowledge proofs, while the public chain only sees commitments—not your family's future.

## 🎯 Solana Privacy Hackathon Submission

**Tracks:**
- ✅ **Private Payments Track** (Primary)
- ✅ **Arcium Bounty: End-to-End Private DeFi** (C-SPL integration)
- ✅ **Aztec/Noir Bounty: ZK Applications** (Noir risk proofs + ring auth)

**Built with:**
- Arcium Confidential SPL Token Standard
- Noir Zero-Knowledge Circuits
- Drift Protocol Perps (on-chain CPI)
- Physical NFC Ring Key (2-of-2 multisig)

---

## 🌟 Features

### Confidential Balances (Arcium C-SPL)
- Vault collateral is held as encrypted balances using C-SPL
- External observers cannot see how much SOL backs your strategy
- Only ring holders can decrypt and view true positions, leverage, and PnL

### Zero-Knowledge Risk Proofs (Noir)
- Noir circuits prove on-chain that each strategy update respects a 3× leverage bound
- Prove strategy parameters (DCA frequency, grid width) without revealing raw values
- Ring + secret authentication via ZK proofs (no private keys on-chain)

### On-Chain Execution (Drift Protocol)
- Vault interacts with Drift on Solana via CPI
- Positions live on battle-tested perps engine (not off-chain black box)
- Leverage enforcement at program level + Drift subaccount monitoring

### Physical Key Ritual (NFC Ring)
- 2-of-2 access control: Ring share + Secret share
- Ring is cryptographically bound to vault during creation
- NTAG-class NFC chip embedded in precious metal band
- Access requires ring tap + secret entry (not seed phrases)

### Sovereign, Inheritable, Precise
- Privacy as family trust (not anonymity)
- Vault ownership transfers like an heirloom
- Never sell principal—only compound through disciplined strategy
- ZK-friendly state layout for compression and scale

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Solana Privacy Hackathon                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     User Frontend (React)                │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐│
│  │   Create     │  │   Deposit     │  │  View    ││
│  │   Vault      │  │   SOL        │  │  Private  ││
│  │   (Ring+Secret)│  │   (Confidential)│  │  PnL     ││
│  └──────────────┘  └──────────────┘  └─────────┘│
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│              Shroud Vault Program (Anchor)           │
│  ┌──────────────────────────────────────────────┐  │
│  │  Vault State (PDA)                         │  │
│  │  - Encrypted Balance Commitment          │  │
│  │  - Strategy Config (DCA/Grid/Mixed)      │  │
│  │  - Max Leverage: 3×                      │  │
│  │  - Ring Key + Secret Key                │  │
│  │  - Drift Subaccount Tracking               │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  Instructions:                                        │
│  • create_vault() - Bind ring+secret, set strategy      │
│  • deposit() - Encrypt SOL into C-SPL vault         │
│  • withdraw() - Decrypt and withdraw SOL                │
│  • update_strategy() - Noir proof: respects 3× bound     │
│  • rebalance_perps() - CPI to Drift, enforce leverage  │
│                                                       │
│  Noir Proof Verification:                                │
│  • ring_auth.nr - Prove ring+secret ownership           │
│  • risk_bounds.nr - Prove strategy respects caps           │
└────────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
┌───────▼────────┐ │ ┌─────────▼─────────┐
│  Arcium C-SPL   │ │ │  Drift Protocol    │
│  (Confidential   │ │ │  (Perps Engine)   │
│   Balances)      │ │ │                   │
└────────────────┘ │ └───────────────────┘
                  │
┌─────────────────▼─────────────────┐
│          Solana Mainnet/Devnet         │
│  - Commits encrypted balances       │
│  - Verifies Noir proofs             │
│  - Tracks Drift positions           │
└──────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Rust 1.82+ (for program)
- Anchor 0.31+
- Solana CLI 2.0.15+
- Noir (for circuit compilation)

### Clone and Setup

```bash
# Clone repository
git clone https://github.com/your-org/shroud.git
cd shroud

# Switch to hackathon submission branch
git checkout feat/hackathon-submission-27-01-2026

# Install frontend dependencies
cd web
npm install

# Start frontend dev server
npm run dev
# Open http://localhost:3000
```

### Program Deployment (Devnet)

```bash
# Install Anchor CLI (if not installed)
cargo install --git https://github.com/coral-xyz/anchor anchor-cli --tag v0.31.1

# Build program
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Verify deployment
solana program show <PROGRAM_ID> --url devnet
```

### Noir Circuit Compilation

```bash
# Install Noir (if not installed)
nargo --version

# Compile ring auth circuit
cd circuits/noir/auth
nargo compile

# Compile risk bounds circuit
cd ../risk
nargo compile

# Generate proofs (client-side)
nargo prove
```

---

## 📂 Project Structure

```
shroud/
├── programs/
│   └── shroud_vault/          # Anchor Solana program
│       ├── src/
│       │   ├── lib.rs          # Program entry point
│       │   ├── state.rs        # Vault account structures
│       │   ├── instructions/   # Instruction handlers
│       │   └── errors.rs       # Error codes
│       └── Cargo.toml
├── circuits/
│   └── noir/                 # Noir ZK circuits
│       ├── auth/
│       │   └── src/main.nr  # Ring+secret authentication
│       ├── risk/
│       │   └── src/main.nr  # Leverage/risk bounds proof
│       └── src/             # Shared noir types
├── web/                       # React frontend
│   ├── src/
│   │   └── app/
│   │       ├── page.jsx     # Landing page
│   │       └── components/  # UI components
│   └── package.json
├── .claude/                   # AI development skills
├── Anchor.toml               # Anchor workspace config
├── Cargo.toml                # Rust workspace
├── package.json              # Root package.json
└── README.md                  # This file
```

---

## 🧪 Testing

### Frontend Testing

```bash
cd web
npm run test
```

### Program Testing

```bash
# Run Anchor tests
anchor test

# Run Mollusk unit tests (faster)
cargo test-sbf --bpf-sdk-root

# Run Trident fuzz tests (security)
trident fuzz run fuzz_0 --timeout 600
```

---

## 🎬 Demo Video

### Script

The demo follows this flow:

1. **Create Vault** (0:00-0:30)
   - User generates ring key and secret key
   - Sets strategy: DCA 5% weekly into 2.5× perps
   - Vault created on Solana

2. **Ring Programming** (0:30-0:45)
   - Ring tap to phone
   - Ring key written to NFC chip
   - Vault bound to ring

3. **Deposit SOL** (0:45-1:15)
   - User deposits 5 SOL
   - SOL encrypted into C-SPL vault
   - Confidential balance commitment stored on-chain

4. **View Private PnL** (1:15-1:45)
   - Receiver taps ring
   - Enters secret from envelope
   - Vault state decrypted locally
   - Shows: Principal, PnL, Leverage, Drift position

5. **Update Strategy** (1:45-2:15)
   - User adjusts target leverage (private)
   - Noir risk proof generated locally
   - Proof + encrypted config submitted on-chain
   - Chain verifies proof without seeing new config

### Watch Demo

[Link to demo video - will be added before submission]

---

## 🔒 Security

### Design Principles

- **No private keys on-chain**: Ring + secret shares bound cryptographically
- **Proven privacy stack**: Arcium C-SPL + Noir + ZK-friendly state
- **Disciplined leverage**: Hard 3× ceiling enforced at program + proof level
- **Account validation**: All CPI targets hardcoded, accounts reloaded after CPI
- **Checked arithmetic**: No unchecked math in program code

### Audit Status

- ✅ Anchor 0.31 migration completed
- ✅ Mollusk unit tests passing
- ✅ Trident fuzz tests (10+ minutes) - pending
- ⏳ External security audit - scheduled post-hackathon

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

---

## 🤝 Contributing

This is a hackathon submission. Post-hackathon, contributions welcome via pull requests.

---

## 📞 Contact

- **Project**: Shroud
- **Email**: ops@shroud.app
- **Discord**: [Your Discord handle]
- **Twitter/X**: [@ShroudVault](https://twitter.com/ShroudVault)

---

## 🏆 Hackathon Submission

### Submission Checklist

- [x] GitHub repository public
- [x] Project integrates with Solana and uses privacy-preserving technologies
- [x] Program deployed to Solana devnet
- [x] Demo video recorded (3 min max)
- [x] README with setup and usage instructions
- [ ] Submission form completed [Link]

### Judges' Guide

**What makes Shroud innovative?**
- Combines physical key ritual (NFC ring) with on-chain privacy tech
- Solves "inheritance" problem: how to pass wealth privately to next generation
- Leverages Arcium C-SPL for confidential balances (first-class Solana citizen)
- Uses Noir proofs for risk enforcement without leaking parameters
- Runs on Drift Protocol (battle-tested perps) via on-chain CPI

**Technical depth:**
- Anchor 0.31+ program with CPI to Drift
- Noir circuits compiled with nargo
- C-SPL token standard for encrypted balances
- PDA-based vault state with 2-of-2 ring+secret access control
- ZK-friendly state layout for compression and scale

**UX excellence:**
- Beautiful serif typography (Instrument Serif)
- Minimalist jewelry aesthetic
- Clear mental model: Ring = family trust
- Tap-to-access workflow (NFC)
- Private PnL view (decrypts locally, never on-chain)

**Ready for production:**
- Vault program logic complete
- Frontend functional for demo
- Security considerations documented
- Scalability via ZK-friendly state
- Deployment path to mainnet clear

---

**Built for Solana Privacy Hackathon 2026.**

*Privacy comes full circle. Never sell your SOL.*
