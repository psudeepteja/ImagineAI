# Relay — a Claude/ChatGPT-style chat app (Next.js + Tailwind)

A working, self-hosted AI chat interface: streaming responses, markdown
rendering, conversation history in the sidebar (saved to `localStorage`),
stop/regenerate, all built with Next.js 14 (App Router) + Tailwind CSS.

The backend calls a free LLM API so you don't need to pay for anything
to get this running today.

## 1. Install

```bash
cd ai-chat-app
npm install
```

## 2. Get a free API key

This starter defaults to **Groq**, which has a genuinely free tier (no card
required) and is very fast:

1. Go to https://console.groq.com/keys
2. Sign up, click "Create API Key"
3. Copy the key

Other free/cheap options if you want to swap providers later — all of them
speak the same OpenAI-style `/chat/completions` format, so you'd only need
to change `API_URL` and `MODEL` in `app/api/chat/route.ts`:

| Provider | Free tier | Endpoint |
|---|---|---|
| **Groq** | Yes, generous, fast | `https://api.groq.com/openai/v1/chat/completions` |
| **OpenRouter** | Several free models (e.g. `meta-llama/llama-3.1-8b-instruct:free`) | `https://openrouter.ai/api/v1/chat/completions` |
| **Google AI Studio (Gemini)** | Free tier for Gemini Flash | different request format — see Google's docs |
| **Together AI** | Free trial credits | `https://api.together.xyz/v1/chat/completions` |
| **Ollama (local)** | 100% free, runs on your machine, no key needed | `http://localhost:11434/v1/chat/completions` |

Note: **Anthropic's Claude API and OpenAI's API are not free** — they're
pay-as-you-go with a small trial credit. If you specifically want *Claude*
responses, get a key at https://console.anthropic.com and swap the fetch
call in the API route for Anthropic's `/v1/messages` format instead.

## 3. Add your key

```bash
# cp .env.local.example .env.local
# then paste your key into .env.local
```

## 4. Run it

```bash
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  api/chat/route.ts   # streaming backend — calls the model, re-streams tokens
  page.tsx             # main chat UI, state, localStorage persistence
  layout.tsx           # fonts + global shell
  globals.css
components/
  Sidebar.tsx          # conversation list
  Message.tsx           # renders one chat bubble (markdown for assistant)
  Composer.tsx          # the input box
  ThinkingDots.tsx       # "generating…" indicator
```

## Things you'll likely want to add next

- **Auth** — right now anyone who can reach the app can use your API key.
  Add NextAuth or a simple password gate before deploying publicly.
- **Server-side conversation storage** — currently chats live in the
  browser's `localStorage`, so they don't sync across devices. Swap in a
  database (Postgres via Supabase/Neon are free to start) plus a couple of
  API routes for `GET/POST /api/conversations`.
- **Rate limiting** — protect `/api/chat` from abuse if you deploy it
  publicly (e.g. `@upstash/ratelimit` on Vercel's free tier).
- **File/image upload** — most providers above support vision models if
  you want to attach images.

## Deploying for free

Vercel's free (Hobby) tier works well for this app — connect the repo,
deploy.
