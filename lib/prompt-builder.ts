import { FormState } from "./types";

function buildProductBlock(form: FormState): string {
  const p = form.productDetails;
  if (!p) return "";

  return `
PRODUTO (REVIEW / VENDA):
- Nome: ${p.name}
- Categoria: ${p.category}
- Principal benefício: ${p.mainBenefit}
- Público-alvo: ${p.targetAudience}
- Diferencial / Prova social: ${p.socialProof}
- Call to action: ${p.cta}`;
}

function buildProductRules(): string {
  return `
REGRAS EXTRAS PARA REVIEW DE PRODUTO (obrigatórias):
- O roteiro deve ser persuasivo e focado em VENDA.
- Comece gerando identificação: mostre o problema que o público-alvo sente.
- Apresente o produto como a solução direta para esse problema.
- Destaque o principal benefício de forma emocional e específica.
- Use a prova social para gerar confiança (número de clientes, resultados, especialistas).
- Termine com o call to action de forma clara e urgente.
- NUNCA liste características técnicas — fale sempre em transformações e resultados.
- Use linguagem que o público-alvo usa no dia a dia.`;
}

function buildCharacterBlock(form: FormState): string {
  if (form.hasCharacter && form.character) {
    const { who, personality, voice } = form.character;
    return `
PERSONAGEM:
- Quem é: ${who} — descreva esta pessoa visualmente no PROMPT LTX (aparência física, roupa, expressão facial). É OBRIGATÓRIO que ela apareça como personagem humano real e visível no vídeo.
- Personalidade e tom: ${personality}
- Voz: ${voice} — adapte o vocabulário, ritmo e linguagem das falas para soar naturalmente ${voice === "masculina" ? "masculino" : "feminino"}`;
  }
  return `
SEM PERSONAGEM DEFINIDO: Inclua obrigatoriamente um narrador humano visível no vídeo. Descreva no PROMPT LTX uma pessoa real e específica (aparência, roupa, expressão) que conduz o vídeo como apresentador. Use narração em off coerente com o tema.`;
}

export function buildScriptPrompt(form: FormState): string {
  const { theme, intention, visualMood } = form;
  const isProductReview = !!form.productDetails;

  const productBlock = buildProductBlock(form);
  const productRules = isProductReview ? buildProductRules() : "";
  const characterBlock = buildCharacterBlock(form);

  return `Você é um roteirista especializado em anúncios curtos para vídeo (reels, shorts, tiktok-style).${isProductReview ? " Você tem expertise em copywriting persuasivo e vendas." : ""}

Gere o roteiro de anúncio com base nos dados abaixo.

DADOS DO VÍDEO:
- Tema: ${theme}
- Intenção: ${intention}
- Clima visual: ${visualMood}
${productBlock}
${characterBlock}

REGRAS OBRIGATÓRIAS — siga rigorosamente:
1. Vídeo de até 19 segundos. Ritmo rápido e direto.
2. Frases curtíssimas. Máximo 8 palavras por fala.
3. Linguagem simples, direta e acessível.
4. NUNCA use travessão (—) em nenhuma parte do output.
5. NUNCA inclua legendas, textos na tela, captions, overlays ou qualquer letra visível nas imagens.
6. Clima visual coerente com "${visualMood}" em todo o vídeo.
7. Varie os planos de câmera ao longo do vídeo: alterne entre close-up, plano médio e plano aberto para criar dinamismo visual.
8. Varie também os ângulos: frontal, lateral, over-the-shoulder, câmera baixa ou alta.
9. Mostre APENAS UMA pessoa por vez. Nunca grupos ou multidões.
10. NUNCA descreva placas, embalagens com texto, cartazes, telas digitais, livros abertos ou qualquer superfície com letras visíveis.
11. NUNCA inclua legendas, captions, overlays ou qualquer texto sobreposto na imagem.
${productRules}

FORMATO DE SAÍDA — dois blocos exatos, sem mais nada:

PROMPT LTX:
[Um único parágrafo contínuo em inglês para geração de vídeo por IA. Descreva: (1) a pessoa que aparece — aparência física específica, roupa, expressão; (2) as ações que ela realiza; (3) variação de planos de câmera ao longo do vídeo (close-up, plano médio, ângulos diferentes); (4) iluminação, cores, texturas e atmosfera coerente com o clima "${visualMood}". Seja cinematográfico e extremamente detalhado. Use até 4600 caracteres. Absolutamente nenhum texto, letra, legenda ou escrita deve aparecer em nenhuma parte da imagem.]

NARRAÇÃO:
[As falas em português do Brasil, uma por linha, na ordem em que aparecem. Se não houver fala, escreva: sem narração.]

Gere agora sem nenhum texto extra antes ou depois dos dois blocos.`;
}
