// String types are kept loose to allow custom user input via "Outro" option
export type Theme = string;
export type Intention = string;
export type VisualMood = string;

export type VoiceGender = "masculina" | "feminina";

export interface Character {
  who: string;
  personality: string;
  voice: VoiceGender;
}

export interface ProductDetails {
  name: string;
  category: string;
  mainBenefit: string;
  targetAudience: string;
  socialProof: string;
  cta: string;
}

export interface FormState {
  theme: string | null;
  intention: string | null;
  hasCharacter: boolean | null;
  character: Character | null;
  visualMood: string | null;
  productDetails: ProductDetails | null;
}

export type WizardStep =
  | "theme"
  | "productDetails"
  | "intention"
  | "hasCharacter"
  | "characterDetails"
  | "visualMood"
  | "result";

export interface WizardState {
  step: WizardStep;
  form: FormState;
  script: string | null;
  loading: boolean;
  error: string | null;
}

export type WizardAction =
  | { type: "SET_THEME"; payload: string }
  | { type: "SET_PRODUCT_DETAILS"; payload: ProductDetails }
  | { type: "SET_INTENTION"; payload: string }
  | { type: "SET_HAS_CHARACTER"; payload: boolean }
  | { type: "SET_CHARACTER"; payload: Character }
  | { type: "SET_VISUAL_MOOD"; payload: string }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_SCRIPT"; payload: string }
  | { type: "SET_ERROR"; payload: string }
  | { type: "RESET" };
