export default function ShroudLanding() {
  return (
    <div className="min-h-screen bg-white text-black">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          font-family: 'Instrument Serif', serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-in-delay-1 {
          animation: fadeInUp 0.8s ease-out 0.15s forwards;
          opacity: 0;
        }

        .animate-in-delay-2 {
          animation: fadeInUp 0.8s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-in-delay-3 {
          animation: fadeInUp 0.8s ease-out 0.45s forwards;
          opacity: 0;
        }

        .slide-in {
          animation: slideInRight 0.8s ease-out forwards;
        }
      `}</style>

      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 md:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="text-2xl font-light tracking-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Shroud
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-12">
            <a
              href="#how"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              How it works
            </a>
            <a
              href="#features"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              Features
            </a>
            <a
              href="#privacy"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              Privacy
            </a>
          </nav>
          <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-black text-white text-sm sm:text-base hover:opacity-80 transition-opacity font-light rounded-none">
            Request access
          </button>
        </div>
      </header>

      <section className="pt-28 md:pt-32 pb-0 px-6 md:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 md:mb-16 animate-in -mt-32 md:-mt-40">
            <img
              src="/ring.png"
              alt="Shroud ring"
              className="w-full h-auto object-cover rounded-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start mb-20 md:mb-32">
            <div className="animate-in-delay-1">
              <div className="mb-8">
                <h1
                  className="text-4xl sm:text-5xl md:text-7xl font-light leading-tight mb-6"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Cold, hard <em>Privacy</em>
                </h1>
                <p className="text-xl sm:text-2xl text-black/70 leading-relaxed max-w-lg font-light">
                  Lock SOL inside a confidential vault, enforce a disciplined
                  DCA + grid strategy, and hand the keys to the next generation.
                  Shroud keeps wealth private without losing control.
                </p>
              </div>

              <div className="flex flex-col gap-4 items-start">
                <a
                  href="#cta"
                  className="px-8 py-4 bg-black text-white text-base sm:text-lg hover:opacity-80 transition-opacity font-light rounded-none w-full sm:w-fit inline-block text-center"
                >
                  Join the vault list
                </a>
                <p className="text-sm text-black/50 font-light">
                  Hackathon demo invites are limited. Early access is curated.
                </p>
              </div>
            </div>

            <div className="animate-in-delay-2 pt-6 md:pt-8">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    Confidential custody
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    Arcium C-SPL keeps balances and strategy state encrypted
                    while you stay self-custodial.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    Disciplined strategy
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    A rules-based DCA + infinite grid executes on Pacifica
                    perps with a hard 3x leverage ceiling.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    Inheritance ritual
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    Ring share + secret share unlock the vault. Ownership travels
                    like an heirloom, not a seed phrase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="py-20 md:py-32 px-6 md:px-8 bg-black text-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 md:mb-24">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Privacy and legacy, composed step by step.
            </h2>
          </div>

          <div className="space-y-16 md:space-y-20">
            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div>
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Step 01
                </div>
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-light mb-6"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Create a vault
                </h3>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  Generate ring and secret shares, bind them to the vault, and
                  set the strategy bounds before a single SOL is deposited.
                </p>
              </div>
              <div className="bg-white/5 aspect-video rounded-none flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-white/30"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M12 6V4m0 2c2.761 0 5 2.239 5 5v3a3 3 0 01-3 3H10a3 3 0 01-3-3v-3c0-2.761 2.239-5 5-5z"
                  />
                </svg>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div className="md:order-2">
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Step 02
                </div>
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-light mb-6"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Deposit confidentially
                </h3>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  SOL is wrapped into confidential wSOL, then sealed on Arcium
                  testnet. Balances and PnL stay encrypted at all times.
                </p>
              </div>
              <div className="md:order-1 bg-white/5 aspect-video rounded-none p-8 flex items-center justify-center">
                <div className="space-y-4 w-full">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-light text-white/60">
                      Confidential vault
                    </span>
                    <span className="text-sm font-light text-white/40">
                      sealed
                    </span>
                  </div>
                  <div className="h-px bg-white/20 w-3/4"></div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-sm font-light text-white/60">
                      Risk bound
                    </span>
                    <span className="text-sm font-light text-white/40">
                      3x cap
                    </span>
                  </div>
                  <div className="h-px bg-white/20 w-2/3"></div>
                  <div className="flex justify-between items-center pt-4">
                    <span className="text-sm font-light text-white/60">
                      Proofs
                    </span>
                    <span className="text-sm font-light text-white/40">
                      Noir
                    </span>
                  </div>
                  <div className="h-px bg-white/20 w-4/5"></div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div>
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Step 03
                </div>
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-light mb-6"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Strategy executes
                </h3>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  Pacifica perps orders run on mainnet, earning builder fees
                  while the vault maintains its leverage ceiling and cadence.
                </p>
              </div>
              <div className="bg-white/5 aspect-video rounded-none flex items-center justify-center">
                <div className="space-y-3 w-full max-w-xs px-6">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-none border border-white/10">
                    <span className="text-sm font-light">Rebalance 01</span>
                    <span className="text-sm font-light text-white/40">
                      Active
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-none border border-white/10">
                    <span className="text-sm font-light">Rebalance 02</span>
                    <span className="text-sm font-light text-white/40">
                      Scheduled
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-none border border-white/10">
                    <span className="text-sm font-light">Rebalance 03</span>
                    <span className="text-sm font-light text-white/40">
                      Queued
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 md:py-32 px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-light mb-16 md:mb-24 leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Private vault infrastructure built for legacy
          </h2>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-24">
            <div className="animate-in-delay-1">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Confidential balances
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                Vault balances, PnL, and strategy parameters remain encrypted
                under Arcium C-SPL while still self-custodial.
              </p>
            </div>
            <div className="animate-in-delay-2">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Noir risk proofs
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                Strategy updates are proven to respect leverage caps, grid width,
                and cadence constraints without exposing private inputs.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-24">
            <div className="animate-in-delay-2">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Pacifica execution
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                Mainnet perps orders include Shroud builder codes, earning fees
                while the vault enforces a 3x notional ceiling.
              </p>
            </div>
            <div className="animate-in-delay-3">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Ring-based access
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                A ring share plus a secret share must co-sign every vault action,
                keeping inheritance intentional and secure.
              </p>
            </div>
          </div>

          <div className="border-t border-black/10 pt-12 md:pt-16">
            <p className="text-base text-black/50 font-light leading-relaxed max-w-2xl">
              Built for the Solana Privacy Hack with Arcium, Noir, and Pacifica.
              The vault layer is running on Arcium testnet today, with mainnet
              deployment planned as soon as confidential programs are live.
            </p>
          </div>
        </div>
      </section>

      <section id="privacy" className="py-20 md:py-32 px-6 md:px-8 bg-black text-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight mb-6"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              The Vault Brief: Example Shroud
            </h2>
            <p className="text-lg sm:text-xl text-white/60 font-light leading-relaxed">
              A Shroud vault is a private, rules-based strategy with a physical
              key ritual. Here is a sample brief with the exact cadence and risk
              envelope encoded on-chain.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-6 sm:p-8 md:p-12 rounded-none">
            <div className="mb-8 md:mb-12">
              <h3
                className="text-2xl sm:text-3xl font-light text-white mb-2"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Vault #001
              </h3>
              <p className="text-white/50 font-light tracking-widest uppercase text-sm">
                "The Heirloom Strategy"
              </p>
            </div>

            <div className="space-y-10 md:space-y-12">
              <div>
                <h4 className="text-lg sm:text-xl font-light text-white mb-4">1. Risk Envelope</h4>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-white/40 text-sm tracking-widest uppercase mb-2">Vault Data</p>
                    <p className="text-white/80 font-light leading-relaxed">
                      Max leverage 3x. Grid width 400 bps. DCA cadence every 900 slots.
                    </p>
                  </div>
                  <div>
                    <p className="text-white/40 text-sm tracking-widest uppercase mb-2">Policy</p>
                    <p className="text-white/80 font-light leading-relaxed">
                      Proofs enforce caps without leaking parameters. Every rebalance
                      preserves the family-defined risk envelope.
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-white/10"></div>

              <div>
                <h4 className="text-lg sm:text-xl font-light text-white mb-4">2. Strategy Cadence</h4>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-white/40 text-sm tracking-widest uppercase mb-2">Execution</p>
                    <p className="text-white/80 font-light leading-relaxed">
                      Pacifica mainnet bot executes limit and market orders while
                      collecting builder fees for the vault.
                    </p>
                  </div>
                  <div>
                    <p className="text-white/40 text-sm tracking-widest uppercase mb-2">Privacy</p>
                    <p className="text-white/80 font-light leading-relaxed">
                      All balances and PnL stay encrypted on Arcium testnet. Only ring
                      holders can decrypt and withdraw.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 p-6 sm:p-8 border-l-2 border-white/20">
                <p className="text-white/90 font-light text-lg sm:text-xl leading-relaxed italic">
                  "Shroud vaults are designed to compound without drama. The ring is the
                  ritual. The rules are the protection. The privacy is permanent."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="py-20 md:py-32 px-6 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-light mb-8 leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Ready to open a Shroud vault?
          </h2>
          <p className="text-lg sm:text-2xl text-black/70 font-light mb-10 md:mb-12 leading-relaxed">
            Join the vault list. Get access to the private demo and the first
            ring prototypes.
          </p>

          <div className="max-w-sm mx-auto space-y-4 mb-8">
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-5 sm:px-6 py-3 sm:py-4 bg-white border border-black text-black text-base sm:text-lg placeholder-black/50 font-light focus:outline-none rounded-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-5 sm:px-6 py-3 sm:py-4 bg-white border border-black text-black text-base sm:text-lg placeholder-black/50 font-light focus:outline-none rounded-none"
            />
            <button className="w-full px-8 py-4 bg-black text-white text-base sm:text-lg font-light hover:opacity-80 transition-opacity rounded-none">
              Request vault access
            </button>
          </div>

          <p className="text-sm text-black/50 font-light">
            Built for the Solana Privacy Hack. Limited mainnet demo slots.
          </p>
        </div>
      </section>

      <footer className="py-12 md:py-16 px-6 md:px-8 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-10 md:mb-12">
            <div>
              <p className="text-base font-light text-black/70 mb-4">
                Shroud keeps wealth private, disciplined, and inheritable.
              </p>
            </div>
            <div>
              <p className="text-base font-light text-black/50 tracking-widest uppercase mb-4">
                Product
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#how"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    How it works
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#privacy"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-base font-light text-black/50 tracking-widest uppercase mb-4">
                Contact
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#cta"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Request access
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ops@shroud.app"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    ops@shroud.app
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-black/5 pt-6 md:pt-8">
            <p className="text-sm font-light text-black/50">
              © 2026 Shroud. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
