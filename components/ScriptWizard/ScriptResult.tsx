"use client";

import { useState } from "react";
import { Copy, Check, Download, RotateCcw, Video, Mic } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ScriptResultProps {
  script: string;
  onReset: () => void;
}

function parseScript(raw: string): { visual: string; narration: string } {
  const visualMatch = raw.match(/PROMPT LTX:\s*([\s\S]*?)(?=NARRAÇÃO:|$)/i);
  const narrationMatch = raw.match(/NARRAÇÃO:\s*([\s\S]*?)$/i);

  return {
    visual: visualMatch?.[1]?.trim() ?? raw.trim(),
    narration: narrationMatch?.[1]?.trim() ?? "",
  };
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
    >
      {copied ? (
        <><Check size={12} className="text-green-400" /><span className="text-green-400">Copiado</span></>
      ) : (
        <><Copy size={12} /><span>Copiar</span></>
      )}
    </button>
  );
}

export function ScriptResult({ script, onReset }: ScriptResultProps) {
  const { visual, narration } = parseScript(script);
  const [allCopied, setAllCopied] = useState(false);

  const fullText = `PROMPT LTX:\n${visual}\n\nNARRAÇÃO:\n${narration}`;

  async function handleCopyAll() {
    await navigator.clipboard.writeText(fullText);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roteiro-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      {/* Header actions */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-lg font-semibold text-zinc-100">Roteiro gerado</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopyAll}>
            {allCopied ? (
              <><Check size={14} className="text-green-400" />Copiado</>
            ) : (
              <><Copy size={14} />Copiar tudo</>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download size={14} />.txt
          </Button>
        </div>
      </div>

      {/* Visual prompt block */}
      <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-center gap-2">
            <Video size={13} className="text-amber-400" />
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
              Prompt LTX
            </span>
            <span className="text-xs text-zinc-600">— cole diretamente no LTX-Video</span>
          </div>
          <CopyButton text={visual} />
        </div>
        <div className="px-5 py-4">
          <p className="text-zinc-100 text-sm leading-relaxed font-mono">{visual}</p>
        </div>
      </div>

      {/* Narration block */}
      <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-center gap-2">
            <Mic size={13} className="text-violet-400" />
            <span className="text-xs font-semibold text-violet-400 uppercase tracking-wider">
              Narração
            </span>
            <span className="text-xs text-zinc-600">— falas em português</span>
          </div>
          <CopyButton text={narration} />
        </div>
        <div className="px-5 py-4 space-y-2">
          {narration && narration.toLowerCase() !== "sem narração" ? (
            narration.split("\n").filter(Boolean).map((line, i) => (
              <p key={i} className="text-zinc-100 text-sm leading-relaxed">
                {line}
              </p>
            ))
          ) : (
            <p className="text-zinc-500 text-sm italic">Sem narração.</p>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="md"
        onClick={onReset}
        className="w-full gap-2"
      >
        <RotateCcw size={15} />
        Gerar novo roteiro
      </Button>
    </div>
  );
}
