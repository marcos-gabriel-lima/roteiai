import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildScriptPrompt } from "@/lib/prompt-builder";
import { FormState } from "@/lib/types";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const MODEL = process.env.OPENROUTER_MODEL ?? "openai/gpt-4o";

export async function POST(request: NextRequest) {
  try {
    const body: { form: FormState } = await request.json();
    const { form } = body;

    if (!form.theme || !form.intention || !form.visualMood) {
      return NextResponse.json(
        { error: "Dados incompletos. Preencha todas as etapas." },
        { status: 400 }
      );
    }

    const prompt = buildScriptPrompt(form);

    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1200,
      temperature: 0.85,
    });

    const script = completion.choices[0]?.message?.content?.trim() ?? "";

    return NextResponse.json({ script });
  } catch (err) {
    console.error("[generate-script] error:", err);
    return NextResponse.json(
      { error: "Erro ao gerar o roteiro. Tente novamente." },
      { status: 500 }
    );
  }
}
