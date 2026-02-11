export default function App() {
  const features = [
    {
      title: 'Native Performance',
      text: 'Built in Swift for low memory usage and instant response on macOS.',
    },
    {
      title: 'Quick History',
      text: 'Press Cmd+Shift+V to open clipboard history and pick any previous copy item.',
    },
    {
      title: 'Session Focused',
      text: 'Clipboard data stays in memory for the current session and can be cleared anytime.',
    },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04070f] text-white">
      <div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-16 pt-24">
        <header className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="Clipboard Manager Native logo"
            className="h-12 w-12 rounded-xl shadow-[0_10px_30px_rgba(16,185,255,0.25)]"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-300">Clipboard Manager Native</p>
            <p className="text-sm text-slate-300">Native clipboard history for macOS</p>
          </div>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
              Your macOS clipboard, organized and ready instantly.
            </h1>
            <p className="mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
              Open the floating history panel with a shortcut, choose any copied item, and paste where you work.
              Fast, lightweight, and designed to feel native.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-cyan-300/35 bg-cyan-400/10 px-4 py-2 text-cyan-200">
                Cmd+Shift+V to open
              </span>
              <span className="rounded-full border border-slate-500/35 bg-slate-700/25 px-4 py-2 text-slate-200">
                Select item
              </span>
              <span className="rounded-full border border-slate-500/35 bg-slate-700/25 px-4 py-2 text-slate-200">
                Cmd+V to paste
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/Clipboard_Manager_Native.zip"
                download
                className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Download DMG
              </a>
              <a
                href="#how"
                className="rounded-xl border border-slate-600 bg-slate-900/55 px-5 py-3 font-semibold text-slate-100 transition hover:border-cyan-300/50"
              >
                How It Works
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="rounded-2xl border border-white/10 bg-[#091426]/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-cyan-200">Clipboard History</p>
                <span className="rounded-md bg-white/10 px-2 py-1 text-xs text-slate-200">7 items</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-50">
                  Product roadmap notes and launch checklist
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200">
                  API token: sk-live-xxxx...
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-slate-200">
                  Meeting summary from design sync
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="how" className="mt-16 grid gap-4 md:grid-cols-3">
          {features.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.text}</p>
            </article>
          ))}
        </section>

        <footer className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
          <p>Built by Nasir Mustafayev</p>
          <p className="mt-1">nasir.mustafayev@gmail.com</p>
          <p className="mt-2 flex items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/nasirmustafayev/"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 transition hover:text-cyan-200"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/NasirMustafayev"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 transition hover:text-cyan-200"
            >
              GitHub
            </a>
          </p>
        </footer>
      </section>
    </main>
  )
}
