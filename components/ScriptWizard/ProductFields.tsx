"use client";

import { useState, useRef, useEffect } from "react";
import { ProductDetails } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { StepButtons } from "./StepButtons";
import { ShoppingBag } from "lucide-react";

interface ProductFieldsProps {
  onConfirm: (details: ProductDetails) => void;
}

const CATEGORY_OPTIONS = [
  { value: "suplemento / saúde", label: "Suplemento / Saúde", emoji: "💊" },
  { value: "beleza / skincare", label: "Beleza / Skincare", emoji: "✨" },
  { value: "tecnologia / gadget", label: "Tecnologia / Gadget", emoji: "📱" },
  { value: "moda / acessório", label: "Moda / Acessório", emoji: "👗" },
  { value: "casa / decoração", label: "Casa / Decoração", emoji: "🏠" },
  { value: "curso / infoproduto", label: "Curso / Infoproduto", emoji: "🎓" },
];

const BENEFIT_OPTIONS = [
  { value: "emagrece e define o corpo", label: "Emagrece e define", emoji: "🔥" },
  { value: "aumenta energia e disposição", label: "Aumenta energia", emoji: "⚡" },
  { value: "melhora a pele rapidamente", label: "Melhora a pele", emoji: "🌸" },
  { value: "economiza tempo e dinheiro", label: "Economiza tempo", emoji: "💰" },
  { value: "resolve uma dor específica", label: "Resolve uma dor", emoji: "🎯" },
  { value: "transforma o estilo de vida", label: "Transforma o estilo", emoji: "🌟" },
];

const AUDIENCE_OPTIONS = [
  { value: "mulheres de 25 a 40 anos", label: "Mulheres 25-40", emoji: "👩" },
  { value: "homens ativos", label: "Homens ativos", emoji: "💪" },
  { value: "mães e donas de casa", label: "Mães", emoji: "👶" },
  { value: "jovens de 18 a 30 anos", label: "Jovens 18-30", emoji: "🧑" },
  { value: "empreendedores", label: "Empreendedores", emoji: "💼" },
  { value: "pessoas acima de 40 anos", label: "Acima de 40", emoji: "🧑‍🦳" },
];

const SOCIAL_PROOF_OPTIONS = [
  { value: "resultados visíveis em poucos dias", label: "Resultados rápidos", emoji: "📈" },
  { value: "aprovado por especialistas", label: "Aprovado por especialistas", emoji: "🔬" },
  { value: "mais de mil clientes satisfeitos", label: "+1.000 clientes", emoji: "🏆" },
  { value: "produto importado e exclusivo", label: "Importado / Exclusivo", emoji: "🌍" },
  { value: "garantia de satisfação ou devolução", label: "Garantia total", emoji: "🛡️" },
  { value: "viral nas redes sociais", label: "Viral nas redes", emoji: "📣" },
];

const CTA_OPTIONS = [
  { value: "desconto por tempo limitado", label: "Desconto limitado", emoji: "⏰" },
  { value: "últimas unidades disponíveis", label: "Últimas unidades", emoji: "🚨" },
  { value: "frete grátis hoje", label: "Frete grátis", emoji: "📦" },
  { value: "link na bio para comprar", label: "Link na bio", emoji: "🔗" },
  { value: "acesse agora pelo site", label: "Acesse o site", emoji: "🌐" },
  { value: "peça agora e receba em casa", label: "Peça e receba", emoji: "🏠" },
];

interface FieldSectionProps {
  label: string;
  stepDot: string;
  children: React.ReactNode;
  isComplete: boolean;
}

function FieldSection({ label, stepDot, children, isComplete }: FieldSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span
          className={`flex-shrink-0 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center transition-colors ${
            isComplete
              ? "bg-violet-600 text-white"
              : "bg-zinc-800 border border-zinc-700 text-zinc-500"
          }`}
        >
          {stepDot}
        </span>
        <label className="text-sm font-medium text-zinc-300">{label}</label>
      </div>
      {children}
    </div>
  );
}

export function ProductFields({ onConfirm }: ProductFieldsProps) {
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [mainBenefit, setMainBenefit] = useState<string | null>(null);
  const [targetAudience, setTargetAudience] = useState<string | null>(null);
  const [socialProof, setSocialProof] = useState<string | null>(null);
  const [cta, setCta] = useState<string | null>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const filledCount = [name.trim(), category, mainBenefit, targetAudience, socialProof, cta].filter(Boolean).length;
  const isValid = filledCount === 6;

  function handleConfirm() {
    if (!isValid || !category || !mainBenefit || !targetAudience || !socialProof || !cta) return;
    onConfirm({
      name: name.trim(),
      category,
      mainBenefit,
      targetAudience,
      socialProof,
      cta,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 p-3 rounded-xl bg-violet-950/30 border border-violet-500/20">
        <ShoppingBag size={14} className="text-violet-400 flex-shrink-0" />
        <p className="text-xs text-violet-300">
          Preencha os detalhes do produto para gerar um roteiro mais persuasivo e direcionado.
        </p>
      </div>

      {/* Nome do produto */}
      <FieldSection label="Nome do produto" stepDot="A" isComplete={!!name.trim()}>
        <input
          ref={nameRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ex: Colágeno Verisol, iPhone 16, Curso de Tráfego Pago..."
          className="w-full rounded-xl bg-zinc-900 border border-zinc-700 px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition"
        />
      </FieldSection>

      {/* Categoria */}
      <FieldSection label="Categoria do produto" stepDot="B" isComplete={!!category}>
        <StepButtons
          options={CATEGORY_OPTIONS}
          selected={category}
          onSelect={setCategory}
          allowCustom
          customPlaceholder="ex: pet shop, alimentação, finanças..."
        />
      </FieldSection>

      {/* Benefício principal */}
      <FieldSection label="Principal benefício" stepDot="C" isComplete={!!mainBenefit}>
        <StepButtons
          options={BENEFIT_OPTIONS}
          selected={mainBenefit}
          onSelect={setMainBenefit}
          allowCustom
          customPlaceholder="ex: elimina rugas, aumenta cabelo, clareia a pele..."
        />
      </FieldSection>

      {/* Público-alvo */}
      <FieldSection label="Para quem é?" stepDot="D" isComplete={!!targetAudience}>
        <StepButtons
          options={AUDIENCE_OPTIONS}
          selected={targetAudience}
          onSelect={setTargetAudience}
          allowCustom
          customPlaceholder="ex: atletas, grávidas, pet lovers..."
        />
      </FieldSection>

      {/* Diferencial / Prova social */}
      <FieldSection label="Diferencial / Prova social" stepDot="E" isComplete={!!socialProof}>
        <StepButtons
          options={SOCIAL_PROOF_OPTIONS}
          selected={socialProof}
          onSelect={setSocialProof}
          allowCustom
          customPlaceholder="ex: usado por celebridades, premiado internacionalmente..."
        />
      </FieldSection>

      {/* CTA */}
      <FieldSection label="Call to action (o que o espectador deve fazer)" stepDot="F" isComplete={!!cta}>
        <StepButtons
          options={CTA_OPTIONS}
          selected={cta}
          onSelect={setCta}
          allowCustom
          customPlaceholder="ex: baixe o app, chame no WhatsApp..."
        />
      </FieldSection>

      {/* Progress indicator */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`h-1 w-6 rounded-full transition-colors ${
                i < filledCount ? "bg-violet-500" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-zinc-500">{filledCount}/6 preenchidos</span>
      </div>

      <Button
        variant="primary"
        size="lg"
        disabled={!isValid}
        onClick={handleConfirm}
        className="w-full"
      >
        Continuar para o roteiro
      </Button>
    </div>
  );
}
