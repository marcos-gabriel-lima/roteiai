"use client";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  stepLabels?: string[];
}

export function ProgressBar({
  currentStep,
  totalSteps,
  stepLabels = [],
}: ProgressBarProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center text-xs text-zinc-500">
        <span>
          Etapa {currentStep} de {totalSteps}
        </span>
        {stepLabels[currentStep - 1] && (
          <span className="text-violet-400 font-medium">
            {stepLabels[currentStep - 1]}
          </span>
        )}
        <span>{percentage}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
