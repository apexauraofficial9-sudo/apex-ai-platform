export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          Apex AI
        </h1>

        <div className="hidden md:flex gap-8 text-slate-300">
          <a href="#">Features</a>
          <a href="#">Solutions</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg font-semibold">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Build AI Agents <br />
          <span className="text-cyan-400">
            Without Coding
          </span>
        </h1>

        <p className="mt-8 text-lg text-slate-400 max-w-2xl mx-auto">
          Create powerful AI assistants, connect them to
          Telegram, WhatsApp, Facebook, websites and more.
          Manage everything from one dashboard.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold">
            Start Free
          </button>

          <button className="border border-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-900">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4">
              AI Agents
            </h3>
            <p className="text-slate-400">
              Create and manage unlimited AI assistants
              for your business.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4">
              Knowledge Base
            </h3>
            <p className="text-slate-400">
              Upload documents and train your AI with
              custom knowledge.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
            <h3 className="text-xl font-bold mb-4">
              Integrations
            </h3>
            <p className="text-slate-400">
              Connect Telegram, WhatsApp, Facebook,
              Instagram and websites.
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">
          <h2 className="text-4xl font-bold text-center mb-8">
            All In One Dashboard
          </h2>

          <div className="bg-slate-950 rounded-2xl p-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-slate-800 rounded-xl p-5">
                AI Agents
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Projects
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Analytics
              </div>

              <div className="bg-slate-800 rounded-xl p-5">
                Integrations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-5xl font-bold">
          Ready To Build With AI?
        </h2>

        <p className="mt-6 text-slate-400">
          Launch your AI assistant in minutes.
        </p>

        <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 px-10 py-4 rounded-xl font-bold">
          Get Started Now
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 Apex AI. All rights reserved.
      </footer>
    </main>
  );
}
