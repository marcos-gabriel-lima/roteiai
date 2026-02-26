import { ScriptWizard } from "@/components/ScriptWizard";
import { Clapperboard } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 relative overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-violet-700/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-fuchsia-700/8 blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 py-12">
        {/* Header */}
        <header className="flex flex-col items-center gap-3 mb-12 text-center">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-violet-600/15 border border-violet-500/25">
            <Clapperboard size={26} className="text-violet-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight">
            Gerador de Roteiro
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base max-w-md leading-relaxed">
            Responda algumas perguntas e a IA cria um roteiro profissional para
            o seu anúncio em vídeo.
          </p>
        </header>

        {/* Card */}
        <div className="w-full max-w-xl bg-zinc-900/60 backdrop-blur-sm border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50">
          <ScriptWizard />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-zinc-700 text-xs">
          Powered by OpenRouter · GPT-4o
        </footer>
      </div>
    </main>
  );
}
