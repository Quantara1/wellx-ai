export default function WellXAI() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-900"></div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-widest">
          WellX AI
        </h1>

        <nav className="hidden md:flex gap-8 text-sm text-white/60">
          <a href="#">Home</a>
          <a href="#">Technology</a>
          <a href="#">Products</a>
          <a href="#">Solutions</a>
          <a href="#">Contact</a>
        </nav>

        <button className="px-5 py-2 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition">
          Get Started
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 grid md:grid-cols-2 items-center px-8 py-24 gap-16 max-w-7xl mx-auto">

        {/* Left */}
        <div>
          <p className="text-white/40 uppercase tracking-[0.3em] text-sm mb-6">
            Welcome To WellX AI
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Next Generation
            <br />
            AI Systems
          </h2>

          <p className="mt-8 text-white/60 text-lg leading-relaxed max-w-xl">
            WellX AI builds intelligent systems that understand,
            learn, and evolve for the future of humanity.
          </p>

          <div className="mt-10 flex gap-5 flex-wrap">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
              Explore Technology
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition">
              Our Solutions
            </button>
          </div>
        </div>

        {/* Right Globe */}
        <div className="relative flex justify-center items-center">
          <div className="w-[400px] h-[400px] rounded-full border border-white/20 shadow-[0_0_80px_rgba(255,255,255,0.1)] flex items-center justify-center">
            <div className="w-[300px] h-[300px] rounded-full border border-white/10 animate-spin"></div>
          </div>
        </div>
      </section>

      {/* Technology Cards */}
      <section className="relative z-10 px-8 py-20 max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

        {[
          {
            title: "Advanced AI Models",
            desc: "State-of-the-art intelligence systems designed for learning and adaptation."
          },
          {
            title: "Enterprise Security",
            desc: "Secure and scalable infrastructure for next-generation AI ecosystems."
          },
          {
            title: "Global Infrastructure",
            desc: "Distributed computing systems engineered for worldwide deployment."
          }
        ].map((item, index) => (
          <div
            key={index}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:scale-[1.03] transition"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/10 mb-6"></div>

            <h3 className="text-2xl font-bold mb-4">
              {item.title}
            </h3>

            <p className="text-white/50 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Vision Section */}
      <section className="relative z-10 px-8 py-24">
        <div className="max-w-6xl mx-auto rounded-[40px] border border-white/10 bg-white/[0.03] p-16 backdrop-blur-2xl">

          <h3 className="text-4xl md:text-6xl font-black text-center">
            Intelligence Without Limits
          </h3>

          <p className="text-center text-white/50 text-lg mt-8 max-w-3xl mx-auto leading-relaxed">
            WellX AI is engineered to power the future through
            advanced intelligence systems, scalable infrastructure,
            and visionary innovation.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-16">

            {[
              "AI Models",
              "Neural Systems",
              "Quantum Cloud",
              "Future Networks"
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 p-6 text-center bg-black/30"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-10 text-center text-white/40 text-sm">
        © 2026 WellX AI. Future Intelligence Systems.
      </footer>

    </div>
  )
}
