# Shroud Demo Script for Hackathon Video (3 minutes max)

## Opening (0:00 - 0:10)

**Visual:**
- Shroud logo on black background
- "Privacy comes full circle" fades in
- "Never sell your SOL" appears below
- Quick montage: Gold ring, Solana logo, Noir logo, Drift logo

**Voiceover:**
"Shroud is a private SOL vault that lets you hide your positions, parameters, and PnL while running a disciplined perps strategy on Drift Protocol. Privacy comes full circle. Never sell your SOL."

---

## Act 1: Create Vault (0:10 - 0:45)

**Visual:**
- Frontend: Clean white page, "Create Vault" modal
- Input: Vault ID (auto-generated: 001)
- Input: Ring key (generating...)
- Input: Secret key (generating...)

**Voiceover:**
"Start by creating a vault. You define a unique vault ID, then generate two cryptographic keys: a ring key that will be bound to your physical ring, and a secret key that you'll save in a sealed envelope."

**Action:**
- User selects strategy type: "DCA" (Dollar Cost Average)
- Set parameters:
  - Target leverage: 2.5× (within 3× cap)
  - DCA frequency: 5% weekly
  - Grid width: 400 basis points

**Voiceover:**
"Choose your strategy—DCA, grid, or mixed—and set risk bounds. The vault enforces a hard 3× leverage ceiling, protecting your family's future."

**Visual:**
- Button: "Create Vault" clicked
- Spinner: "Creating vault on Solana..."
- Success: "Vault #001 created. Next: program your ring."

---

## Act 2: Program Ring (0:45 - 1:15)

**Visual:**
- Close-up: Gold ring with embedded NFC chip
- Frontend: "Ring Programming" screen
- Phone: NDEF Writer app shows: "Writing ring_key to NTAG213..."

**Action:**
- Phone taps to ring
- "Ring key written successfully"
- Frontend shows: "Ring #001 programmed ✓"

**Voiceover:**
"The ring is the physical key to your vault. Tap your phone to the embedded NFC chip, write the ring key, and your vault is now bound to this band. Only ring holders can access vault #001."

**Visual:**
- Ring being placed in elegant box
- Envelope with "DO NOT OPEN UNTIL [DATE 2046]" sealed

**Voiceover:**
"Place the ring in its case, and seal the secret key in an envelope with instructions for the next generation. Privacy is an inheritance ritual, not a seed phrase."

---

## Act 3: Deposit SOL (1:15 - 1:45)

**Visual:**
- Frontend: "Deposit" modal
- Input: Amount: 5 SOL
- Wallet: Phantom connected
- Button: "Deposit to Vault"

**Action:**
- Wallet approves: 5 SOL
- Frontend: "Encrypting balance via C-SPL..."
- Success: "5 SOL encrypted and deposited"

**Voiceover:**
"Deposit SOL into your vault. The balance is encrypted using Arcium's Confidential SPL Token standard. On-chain, observers only see a commitment, not your 5 SOL."

**Visual:**
- Solana explorer shows generic C-SPL transaction
- Frontend shows encrypted balance: ██████████ (encrypted)

**Voiceover:**
"Your vault operates in encrypted space. The chain sees commitments; only you see the real balance."

---

## Act 4: View Private PnL (1:45 - 2:30)

**Visual:**
- Frontend: "View Vault" (locked icon)
- Prompt: "Tap ring to access vault"
- Phone: Taps ring
- Frontend: "Enter secret key"

**Action:**
- User enters: secret_key (from envelope)
- Frontend: "Decrypting vault state..."
- Vault dashboard appears:
  - Principal: 5 SOL
  - Current Value: 7.2 SOL
  - PnL: +$1100
  - Leverage: 2.3× (within 3× cap)
  - Drift Position: SOL-PERP Long

**Voiceover:**
"To view your vault, tap the ring and enter the secret key. The vault state is decrypted locally—never on-chain. Only you see your true positions, leverage, and PnL."

**Visual:**
- Private PnL chart (confidential)
- Drift protocol interface (perps position visible)

**Voiceover:**
"While the outside world sees generic Drift protocol flows, only ring holders see your family's compound growth. Privacy that scales."

---

## Act 5: Update Strategy with Noir Proof (2:30 - 2:55)

**Visual:**
- Frontend: "Update Strategy"
- Change: Target leverage from 2.5× to 2.8× (still within 3× cap)
- Frontend: "Generating Noir risk proof..."

**Action:**
- Noir proof generation: 2 seconds
- Frontend: "Proof verified on-chain ✓"

**Voiceover:**
"Adjust your strategy parameters, and a Noir zero-knowledge proof verifies the update respects your 3× leverage cap—without revealing the new parameters to the chain."

**Visual:**
- Solana explorer shows proof verification transaction
- Frontend: "Strategy updated. New leverage: 2.8×"

**Voiceover:**
"Proven privacy. Your family's wealth is secured by ZK cryptography, not obscurity."

---

## Closing (2:55 - 3:00)

**Visual:**
- Shroud logo on black background
- Text: "Sovereign. Private. Precise."
- Call-to-action: "Join the quiet side of Solana"

**Voiceover:**
"Shroud keeps wealth private, disciplined, and inheritable. Privacy comes full circle. Never sell your SOL."

**Visual:**
- Solana Privacy Hackathon 2026 logo
- Built with: Arcium, Noir, Drift Protocol
- Shroud URL: shroud.app

---

## Screen Capture Plan

### Scene 1: Intro (10 sec)
- Static: Logo + tagline
- Music: Minimalist piano
- Text overlays: "Solana Privacy Hackathon"

### Scene 2: Create Vault (35 sec)
- Screen: Frontend browser
- Type: Full-screen recording
- Cursor: Visible, natural movement
- Text: High contrast, readable

### Scene 3: Ring Programming (30 sec)
- Close-up: Ring (photo/3D render)
- Phone: NFC Writer app
- Overlay: "Ring #001 programmed"

### Scene 4: Deposit (30 sec)
- Screen: Frontend + Phantom wallet
- Visual: C-SPL encryption animation (green lock icon)
- Overlay: "5 SOL encrypted"

### Scene 5: View PnL (45 sec)
- Screen: Ring tap (phone) + Frontend
- Visual: Vault dashboard (animated numbers)
- Drift: Perps position interface
- Overlay: "Private PnL: +$1100"

### Scene 6: Update Strategy (25 sec)
- Screen: Frontend
- Noir: Proof generation progress bar
- Overlay: "Proof verified on-chain"

### Scene 7: Outro (5 sec)
- Static: Logo + URL
- Music: Fade out
- Text: "Built for Solana Privacy Hackathon 2026"

---

## Technical Details for Judges

### On-Chain Verification
- **Vault Address:** [Will be filled after devnet deployment]
- **Program ID:** [Will be filled after deployment]
- **Transaction Signatures:** [Will be filled after demo run]

### Noir Proofs
- **ring_auth.nr:** Proves ring+secret ownership (256-bit field arithmetic)
- **risk_bounds.nr:** Proves leverage ≤ 3×, grid width ≥ minimum

### C-SPL Integration
- **Confidential Balance:** 5 SOL → Encrypted commitment
- **Decryption:** Client-side (ring + secret shares)
- **On-Chain:** Only commitment visible (Pedersen style)

### Drift Protocol
- **CPI:** vault → Drift clearing house
- **Subaccount:** Vault owns Drift subaccount #001
- **Leverage:** Tracked in vault state, enforced at CPI boundary

---

## Equipment List

- Ring prototype (gold, NTAG213 NFC chip)
- Phone with NFC capability (Android/iPhone XS+)
- Laptop with Chrome (frontend recording)
- Solana devnet access (Helius RPC)
- Phantom wallet (installed on phone/laptop)

---

## Timeline

| Segment | Duration | Visual Focus |
|----------|-----------|---------------|
| Intro | 10 sec | Branding |
| Create Vault | 35 sec | Frontend UX |
| Ring Programming | 30 sec | Physical key ritual |
| Deposit | 30 sec | C-SPL encryption |
| View PnL | 45 sec | Vault dashboard |
| Update Strategy | 25 sec | Noir proof |
| Outro | 5 sec | Call-to-action |
| **Total** | **3:00** | **Hackathon limit** |

---

**Script Version:** 1.0
**Date:** January 27, 2026
**For:** Solana Privacy Hackathon 2026 Submission

*"Privacy comes full circle. Never sell your SOL."*
