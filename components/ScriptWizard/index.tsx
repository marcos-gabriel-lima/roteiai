"use client";

import { useReducer } from "react";
import {
  FormState,
  ProductDetails,
  Character,
  WizardState,
  WizardAction,
} from "@/lib/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { StepButtons } from "./StepButtons";
import { CharacterFields } from "./CharacterFields";
import { ProductFields } from "./ProductFields";
import { ScriptResult } from "./ScriptResult";
import { Sparkles } from "lucide-react";

const THEME_OPTIONS = [
  { value: "história", label: "História", emoji: "📖" },
  { value: "mistério", label: "Mistério", emoji: "🔍" },
  { value: "review de produto", label: "Review de produto", emoji: "⭐" },
  { value: "curiosidade", label: "Curiosidade", emoji: "💡" },
  { value: "ficção", label: "Ficção", emoji: "🚀" },
  { value: "motivacional", label: "Motivacional", emoji: "🔥" },
];

const INTENTION_OPTIONS = [
  { value: "informar", label: "Informar", emoji: "📢" },
  { value: "emocionar", label: "Emocionar", emoji: "❤️" },
  { value: "vender", label: "Vender", emoji: "💰" },
  { value: "entreter", label: "Entreter", emoji: "🎭" },
  { value: "gerar suspense", label: "Gerar suspense", emoji: "😮" },
];

const HAS_CHARACTER_OPTIONS = [
  { value: "sim", label: "Sim, terá personagem", emoji: "🧑" },
  { value: "não", label: "Não, sem personagem", emoji: "🎙️" },
];

const VISUAL_MOOD_OPTIONS = [
  { value: "suspense", label: "Suspense", emoji: "🌑" },
  { value: "leve", label: "Leve", emoji: "☀️" },
  { value: "épico", label: "Épico", emoji: "⚡" },
  { value: "dramático", label: "Dramático", emoji: "🎬" },
  { value: "engraçado", label: "Engraçado", emoji: "😄" },
  { value: "emocional", label: "Emocional", emoji: "🥺" },
];

const initialForm: FormState = {
  theme: null,
  intention: null,
  hasCharacter: null,
  character: null,
  visualMood: null,
  productDetails: null,
};

const initialState: WizardState = {
  step: "theme",
  form: initialForm,
  script: null,
  loading: false,
  error: null,
};

const PRODUCT_REVIEW_THEME = "review de produto";

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "SET_THEME":
      return {
        ...state,
        form: { ...state.form, theme: action.payload, productDetails: null },
        step: action.payload === PRODUCT_REVIEW_THEME ? "productDetails" : "intention",
      };
    case "SET_PRODUCT_DETAILS":
      return {
        ...state,
        form: { ...state.form, productDetails: action.payload },
        step: "intention",
      };
    case "SET_INTENTION":
      return {
        ...state,
        form: { ...state.form, intention: action.payload },
        step: "hasCharacter",
      };
    case "SET_HAS_CHARACTER":
      return {
        ...state,
        form: { ...state.form, hasCharacter: action.payload, character: null },
        step: action.payload ? "characterDetails" : "visualMood",
      };
    case "SET_CHARACTER":
      return {
        ...state,
        form: { ...state.form, character: action.payload },
        step: "visualMood",
      };
    case "SET_VISUAL_MOOD":
      return {
        ...state,
        form: { ...state.form, visualMood: action.payload },
      };
    case "SET_LOADING":
      return { ...state, loading: action.payload, error: null };
    case "SET_SCRIPT":
      return { ...state, script: action.payload, step: "result", loading: false };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

function getStepConfig(
  step: WizardState["step"],
  isProductReview: boolean
): { current: number; total: number; labels: string[] } {
  if (isProductReview) {
    const labels = ["Tema", "Produto", "Intenção", "Personagem", "Clima Visual"];
    const map: Record<WizardState["step"], number> = {
      theme: 1,
      productDetails: 2,
      intention: 3,
      hasCharacter: 4,
      characterDetails: 4,
      visualMood: 5,
      result: 5,
    };
    return { current: map[step], total: 5, labels };
  }
  const labels = ["Tema", "Intenção", "Personagem", "Clima Visual"];
  const map: Record<WizardState["step"], number> = {
    theme: 1,
    productDetails: 1,
    intention: 2,
    hasCharacter: 3,
    characterDetails: 3,
    visualMood: 4,
    result: 4,
  };
  return { current: map[step], total: 4, labels };
}

export function ScriptWizard() {
  const [state, dispatch] = useReducer(wizardReducer, initialState);
  const { step, form, script, loading, error } = state;

  const isProductReview = form.theme === PRODUCT_REVIEW_THEME;
  const stepConfig = getStepConfig(step, isProductReview);

  async function handleGenerate() {
    if (!form.visualMood) return;
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const res = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form }),
      });

      const data = await res.json();

      if (!res.ok) {
        dispatch({ type: "SET_ERROR", payload: data.error ?? "Erro desconhecido." });
        return;
      }

      dispatch({ type: "SET_SCRIPT", payload: data.script });
    } catch {
      dispatch({ type: "SET_ERROR", payload: "Falha de conexão. Tente novamente." });
    }
  }

  if (step === "result" && script) {
    return (
      <ScriptResult
        script={script}
        onReset={() => dispatch({ type: "RESET" })}
      />
    );
  }

  return (
    <div className="space-y-8">
      <ProgressBar
        currentStep={stepConfig.current}
        totalSteps={stepConfig.total}
        stepLabels={stepConfig.labels}
      />

      <div className="space-y-6">
        {step === "theme" && (
          <StepSection title="Qual é o tema do vídeo?" stepNumber={1}>
            <StepButtons
              options={THEME_OPTIONS}
              selected={form.theme}
              onSelect={(v) => dispatch({ type: "SET_THEME", payload: v })}
              allowCustom
              customPlaceholder="ex: comédia, true crime, esportes..."
            />
          </StepSection>
        )}

        {step === "productDetails" && (
          <StepSection title="Detalhes do produto" stepNumber={2}>
            <ProductFields
              onConfirm={(details: ProductDetails) =>
                dispatch({ type: "SET_PRODUCT_DETAILS", payload: details })
              }
            />
          </StepSection>
        )}

        {step === "intention" && (
          <StepSection
            title="Qual é a intenção do vídeo?"
            stepNumber={isProductReview ? 3 : 2}
          >
            <StepButtons
              options={INTENTION_OPTIONS}
              selected={form.intention}
              onSelect={(v) => dispatch({ type: "SET_INTENTION", payload: v })}
              allowCustom
              customPlaceholder="ex: educar, inspirar, provocar curiosidade..."
            />
          </StepSection>
        )}

        {step === "hasCharacter" && (
          <StepSection
            title="O vídeo terá personagem?"
            stepNumber={isProductReview ? 4 : 3}
          >
            <StepButtons
              options={HAS_CHARACTER_OPTIONS}
              selected={
                form.hasCharacter === null
                  ? null
                  : form.hasCharacter
                  ? "sim"
                  : "não"
              }
              onSelect={(v) =>
                dispatch({ type: "SET_HAS_CHARACTER", payload: v === "sim" })
              }
            />
          </StepSection>
        )}

        {step === "characterDetails" && (
          <StepSection
            title="Detalhes do personagem"
            stepNumber={isProductReview ? 4 : 3}
          >
            <CharacterFields
              onConfirm={(char: Character) =>
                dispatch({ type: "SET_CHARACTER", payload: char })
              }
            />
          </StepSection>
        )}

        {step === "visualMood" && (
          <StepSection
            title="Qual é o clima visual do vídeo?"
            stepNumber={isProductReview ? 5 : 4}
          >
            <StepButtons
              options={VISUAL_MOOD_OPTIONS}
              selected={form.visualMood}
              onSelect={(v) => dispatch({ type: "SET_VISUAL_MOOD", payload: v })}
              allowCustom
              customPlaceholder="ex: nostálgico, futurista, minimalista..."
            />

            {form.visualMood && (
              <div className="pt-2">
                {error && (
                  <p className="text-red-400 text-sm mb-4 rounded-lg bg-red-950/50 border border-red-900 px-4 py-3">
                    {error}
                  </p>
                )}
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full gap-2"
                >
                  <Sparkles size={16} />
                  {loading ? "Gerando roteiro..." : "Gerar Roteiro"}
                </Button>
              </div>
            )}
          </StepSection>
        )}
      </div>
    </div>
  );
}

function StepSection({
  title,
  stepNumber,
  children,
}: {
  title: string;
  stepNumber: number;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-600/20 border border-violet-500/40 text-violet-400 text-xs font-bold flex items-center justify-center">
          {stepNumber}
        </span>
        <h2 className="text-lg font-semibold text-zinc-100 leading-tight">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
