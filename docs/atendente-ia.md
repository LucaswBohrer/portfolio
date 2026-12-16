# Protótipo de atendente IA

Widget de chat no portfólio (`components/AiAttendant.tsx`) + rota server
(`app/api/atendente/route.ts`). Responde sobre projetos, serviço de sites
e contato, empurrando para o WhatsApp quando faz sentido.

## Como ativar com chave real

A chave fica **somente** em variável de ambiente do servidor — nunca no
código, nunca commitada. Escolha uma das duas opções:

### Opção A — Vercel AI Gateway (recomendada)

1. Na Vercel, projeto do portfólio → **AI Gateway** → criar API key.
2. **Settings → Environment Variables**: adicionar `AI_GATEWAY_API_KEY`
   (Production + Preview).
3. Configurar teto de gasto (spend limit) no AI Gateway antes de divulgar.
4. Redeploy. Modelo usado: `meta/muse-spark-1.3` (tier Standard).

### Opção B — Meta Model API direta

1. Gerar chave no portal de desenvolvedores da Meta.
2. **Settings → Environment Variables**: adicionar `MODEL_API_KEY`.
3. Redeploy. Modelo usado: `muse-spark-1.3` (tier Standard — nunca a
   variante Contributor, que treina com o conteúdo enviado).

Localmente: criar `.env.local` (já ignorado pelo git) com uma das variáveis.

## Sem chave = modo demo

Sem nenhuma das variáveis, a rota responde com respostas canned locais,
marcadas com selo **demo** no widget. Serve para avaliar layout e fluxo
sem gastar nada — é o estado atual do protótipo.

## Guardrails implementados

- Teto de 350 tokens de saída por resposta; histórico limitado às
  últimas 12 mensagens; cada mensagem cortada em 800 caracteres.
- Limite de 15 mensagens por visitante: no cliente (sessionStorage) e
  no servidor (rate limit por IP, 15/hora, best effort por instância).
- System prompt curto e factual: só afirma o que está no kit
  (site R$ 1.497, manutenção R$ 97/mês, entrega em até 7 dias) e
  direciona orçamento detalhado para o WhatsApp.
- Timeout de 20s na chamada ao modelo; erro vira mensagem graciosa
  com link de WhatsApp, nunca tela quebrada.

## Custo estimado (Muse Spark 1.3 Standard, verificado 16/12/2026)

US$ 1,25 / 1M tokens de entrada, US$ 4,25 / 1M de saída.
Conversa leve (~2.000 entrada / 500 saída) ≈ **US$ 0,0046**;
1.000 conversas leves ≈ US$ 4,63. O teto de saída e o limite por
visitante mantêm o pior caso sob controle — o risco real é abuso,
não o preço por token.
