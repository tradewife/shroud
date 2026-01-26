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
              href="#strategy"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              Strategy
            </a>
            <a
              href="#technology"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              Technology
            </a>
            <a
              href="#inquiry"
              className="text-base hover:opacity-60 transition-opacity font-light"
            >
              Direct Inquiry
            </a>
          </nav>
          <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-black text-white text-sm sm:text-base hover:opacity-80 transition-opacity font-light rounded-none">
            Join Vault Inquiry List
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
                  Privacy comes full circle.
                </h1>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight mb-6 text-black/70"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Never sell your SOL.
                </h2>
                <p className="text-xl sm:text-2xl text-black/70 leading-relaxed max-w-lg font-light">
                  Shroud is a self-custodial SOL vault that hides your positions,
                  parameters, and PnL while it runs a disciplined perps strategy on Drift Protocol.
                  Your vault operates in encrypted space, enforced by zero-knowledge proofs,
                  while the public chain only sees commitments—not your family's future.
                </p>
              </div>

              <div className="flex flex-col gap-4 items-start">
                <a
                  href="#inquiry"
                  className="px-8 py-4 bg-black text-white text-base sm:text-lg hover:opacity-80 transition-opacity font-light rounded-none w-full sm:w-fit inline-block text-center"
                >
                  Join Vault Inquiry List
                </a>
                <p className="text-sm text-black/50 font-light">
                  Curated access for Solana Privacy Hackathon. Limited ring prototypes available.
                </p>
              </div>
            </div>

            <div className="animate-in-delay-2 pt-6 md:pt-8">
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    Privacy in your hands
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    Public ledgers are too transparent for long-horizon, high-conviction holders.
                    Shroud lets you decide what the chain sees and what stays sealed inside your vault.
                    We combine confidential balances and zero-knowledge risk proofs so your SOL can compound
                    without broadcasting your strategy, exposure, or beneficiaries to analysis firms.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    A sovereign key you can wear
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    The core key is physical: a simple metal ring with an embedded NTAG-class NFC chip
                    that is cryptographically bound to your vault. From the outside it looks like a clean,
                    minimal band; from the inside it is a hardware factor in a 2-of-2 control scheme.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-widest text-black/60 mb-3 uppercase">
                    Disciplined leverage. Private execution
                  </h3>
                  <p className="text-lg text-black/70 font-light leading-relaxed">
                    Shroud doesn't just store SOL; it runs a rules-based strategy on Drift perps
                    under an enforced 3× notional ceiling. Your vault can express DCA, grid, or mixed
                    profiles while keeping all internal parameters confidential.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="strategy" className="py-20 md:py-32 px-6 md:px-8 bg-black text-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 md:mb-24">
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-light leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Privacy in your hands.
            </h2>
          </div>

          <div className="space-y-16 md:space-y-20">
            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div>
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Confidential custody
                </div>
                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-light mb-6"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  Shroud keeps wealth private
                </h3>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  Public ledgers expose too much. Shroud vaults combine C-SPL confidential
                  balances with Noir proofs for access control and risk bounds. The chain sees
                  commitments; only ring holders see true positions, leverage, and PnL.
                </p>
              </div>
              <div className="md:order-2">
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Private by default on Solana
                </div>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  Shroud composes directly with Solana's emerging privacy stack: Arcium's Confidential
                  SPL Token standard, Noir circuits, and ZK-friendly data layout for scale.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div className="md:order-2">
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  On-chain execution
                </div>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  The vault interacts with Drift on Solana via CPI, so positions live on a
                  battle-tested perps engine instead of an off-chain black box.
                </p>
              </div>
              <div className="md:order-1">
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Private PnL
                </div>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  While the outside world sees generic settlement flows, only the ring holder can
                  decrypt the vault's true position, leverage, and PnL view.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-start">
              <div>
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  Compression and scale
                </div>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  ZK-friendly state layout allows many micro-vaults to roll up into shared
                  roots, maximizing the anonymity set for individual vaults.
                </p>
              </div>
              <div className="md:order-2">
                <div className="text-sm font-light tracking-widest text-white/60 mb-4 uppercase">
                  3× hard ceiling
                </div>
                <p className="text-white/70 font-light leading-relaxed text-lg sm:text-xl">
                  Program logic and zero-knowledge proofs guarantee your notional exposure
                  never exceeds 3× your confidential collateral.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="technology" className="py-20 md:py-32 px-6 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-light mb-16 md:mb-24 leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Private by default on Solana.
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
                Vault collateral is held as encrypted balances using C-SPL, so external
                observers cannot see how much SOL backs your strategy.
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
                Noir circuits prove on-chain that each strategy update respects a 3× leverage bound
                and other constraints without revealing the raw parameters.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-24">
            <div className="animate-in-delay-2">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                On-chain execution
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                The vault interacts with Drift on Solana via CPI, so positions live on a
                battle-tested perps engine instead of an off-chain black box.
              </p>
            </div>
            <div className="animate-in-delay-3">
              <h3
                className="text-2xl sm:text-3xl md:text-4xl font-light mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Compression and scale
              </h3>
              <p className="text-lg text-black/70 font-light leading-relaxed mb-6">
                ZK-friendly state layout allows many micro-vaults to roll up into shared
                roots, maximizing the anonymity set for individual vaults.
              </p>
            </div>
          </div>

          <div className="border-t border-black/10 pt-12 md:pt-16">
            <p className="text-base text-black/50 font-light leading-relaxed max-w-2xl">
              Built for the Solana Privacy Hackathon with Arcium, Noir, and Drift Protocol.
              The vault layer is running on devnet today, with mainnet deployment planned as soon
              confidential programs are live.
            </p>
          </div>
        </div>
      </section>

      <section id="inquiry" className="py-20 md:py-32 px-6 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-light mb-8 leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Join the quiet side of Solana.
          </h2>
          <p className="text-lg sm:text-2xl text-black/70 font-light mb-10 md:mb-12 leading-relaxed">
            Shroud is for people who care about sovereign, unadvertised, long-horizon
            positions—not public flexing. Request access to the private demo and the first
            production ring prototypes.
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
              Request Vault Access
            </button>
          </div>

          <p className="text-sm text-black/50 font-light">
            Built for the Solana Privacy Hackathon. Limited mainnet demo slots.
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
                    href="#strategy"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#technology"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Technology
                  </a>
                </li>
                <li>
                  <a
                    href="#inquiry"
                    className="text-base font-light text-black hover:opacity-60 transition-opacity"
                  >
                    Direct Inquiry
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
                    href="#inquiry"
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
              Built for the Solana Privacy Hackathon. © 2026 Shroud. Sovereign. Private. Precise.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
