export const BootConfig = {
  minDurationMs: 2200,
  steps: [
    { id: 'kernel',  label: 'kernel',  text: 'init sys/graph: topology(services=7, queues=3)' },
    { id: 'auth',    label: 'auth',    text: 'JWT/OAuth2 vault mounted' },
    { id: 'ai',      label: 'ai',      text: 'LangChain embeddings (FAISS) warmed' },
    { id: 'telemetry',label:'telemetry',text:'AppInsights route /ingest online' },
    { id: 'cache',   label: 'cache',   text: 'Redis cluster handshake <20ms' },
    { id: 'ui',      label: 'ui',      text: 'Next.js 16 + Edge bundle hydrated' },
  ],
  services: [
    { id: 'api',    name: '.NET Core Services' },
    { id: 'queue',  name: 'RabbitMQ / Workers' },
    { id: 'db',     name: 'Postgres + Mongo' },
    { id: 'search', name: 'Semantic Search' },
    { id: 'observ', name: 'Observability' },
  ]
} as const;