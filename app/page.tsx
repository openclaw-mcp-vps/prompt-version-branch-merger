export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-[#30363d] text-xs text-[#58a6ff] bg-[#161b22]">
          Git-like version control for AI prompts
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Branch. Merge. Ship{" "}
          <span className="text-[#58a6ff]">Better Prompts.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          PromptBranch gives AI product teams a full version control system for prompts — with branching, merging, diff views, and conflict resolution. No more lost iterations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Start for $25/mo
          </a>
          <a
            href="#faq"
            className="px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn more
          </a>
        </div>
        <div className="mt-16 rounded-xl border border-[#30363d] bg-[#161b22] p-6 text-left font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <p className="text-[#8b949e]">$ promptbranch checkout -b feature/tone-adjustment</p>
          <p className="text-[#58a6ff] mt-1">✓ Switched to branch &apos;feature/tone-adjustment&apos;</p>
          <p className="text-[#8b949e] mt-2">$ promptbranch merge main --strategy=ours</p>
          <p className="text-[#28c840] mt-1">✓ Merged. 2 conflicts resolved automatically.</p>
          <p className="text-[#8b949e] mt-2">$ promptbranch push origin feature/tone-adjustment</p>
          <p className="text-[#58a6ff] mt-1">✓ Branch pushed. PR ready for review.</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="max-w-sm mx-auto rounded-xl border border-[#58a6ff] bg-[#161b22] p-8">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">PRO TEAM</div>
          <div className="text-5xl font-bold text-white mb-1">$25<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Per workspace. Unlimited prompts.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited prompt branches",
              "Visual diff & merge tool",
              "Conflict resolution engine",
              "Team collaboration & comments",
              "Version history forever",
              "API access included"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#28c840] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How is this different from just saving prompt versions in a doc?</h3>
            <p className="text-[#8b949e] text-sm">PromptBranch gives you real branching so multiple team members can iterate in parallel, then merge changes with automatic conflict detection — something a doc can&apos;t do.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Which AI providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">PromptBranch is provider-agnostic. Store and version prompts for OpenAI, Anthropic, Gemini, or any custom model — we manage the text, you choose the model.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your dashboard with no penalties. Your prompt history remains exportable for 30 days after cancellation.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} PromptBranch. Built for AI teams.
      </footer>
    </main>
  );
}
