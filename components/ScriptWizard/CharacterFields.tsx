"use client";

import { useState } from "react";
import { Character, VoiceGender } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { StepButtons } from "./StepButtons";

interface CharacterFieldsProps {
  onConfirm: (character: Character) => void;
}

const WHO_OPTIONS = [
  { value: "narrador", label: "Narrador", emoji: "🎙️" },
  { value: "cliente", label: "Cliente", emoji: "🙋" },
  { value: "especialista", label: "Especialista", emoji: "👔" },
  { value: "personagem fictício", label: "Fictício", emoji: "🎭" },
];

const PERSONALITY_OPTIONS = [
  { value: "sério e confiante", label: "Sério e confiante", emoji: "💼" },
  { value: "animado e energético", label: "Animado e energético", emoji: "⚡" },
  { value: "carinhoso e empático", label: "Carinhoso e empático", emoji: "🤗" },
  { value: "misterioso e intenso", label: "Misterioso e intenso", emoji: "🌑" },
  { value: "engraçado e descontraído", label: "Engraçado", emoji: "😄" },
];

const VOICE_OPTIONS = [
  { value: "masculina", label: "Masculina", emoji: "🔵" },
  { value: "feminina", label: "Feminina", emoji: "🔴" },
];

export function CharacterFields({ onConfirm }: CharacterFieldsProps) {
  const [who, setWho] = useState<string | null>(null);
  const [personality, setPersonality] = useState<string | null>(null);
  const [voice, setVoice] = useState<VoiceGender | null>(null);

  const isValid = !!who && !!personality && voice !== null;

  function handleConfirm() {
    if (!isValid || !voice || !who || !personality) return;
    onConfirm({ who, personality, voice });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-400">
          3.1 Quem é o personagem?
        </label>
        <StepButtons
          options={WHO_OPTIONS}
          selected={who}
          onSelect={setWho}
          allowCustom
          customPlaceholder="Descreva o personagem livremente..."
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-400">
          3.2 Como é o personagem?
        </label>
        <StepButtons
          options={PERSONALITY_OPTIONS}
          selected={personality}
          onSelect={setPersonality}
          allowCustom
          customPlaceholder="ex: fala devagar, usa linguagem técnica..."
        />
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-400">
          3.3 Qual é a voz do personagem?
        </label>
        <StepButtons
          options={VOICE_OPTIONS}
          selected={voice}
          onSelect={(v) => setVoice(v as VoiceGender)}
        />
      </div>

      <Button
        variant="primary"
        size="lg"
        disabled={!isValid}
        onClick={handleConfirm}
        className="w-full"
      >
        Confirmar personagem
      </Button>
    </div>
  );
}
