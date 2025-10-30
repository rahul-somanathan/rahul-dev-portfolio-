export const BootConfig = {

  minDurationMs: 2300,

  steps: [
    { id: 'kernel',   label: 'kernel',   text: 'init sys/graph • services=12 queues=3 tenants=multi' },
    { id: 'cloud',    label: 'cloud',    text: 'Azure fabric online • AKS/Docker nodes healthy' },
    { id: 'auth',     label: 'auth',     text: 'OAuth2.0/JWT providers mounted • Key Vault unsealed' },
    { id: 'api',      label: 'api',      text: '.NET Core microservices wired • gRPC/REST contracts loaded' },
    { id: 'db',       label: 'db',       text: 'SQL Server + PostgreSQL pools ready • Mongo/Redis sidecars' },
    { id: 'queue',    label: 'queue',    text: 'RabbitMQ channels declared • retry/backoff strategies primed' },
    { id: 'cache',    label: 'cache',    text: 'Redis handshake <10ms • hot paths memoized' },
    { id: 'ai',       label: 'ai',       text: 'LangChain + FAISS embeddings warmed • semantic search live' },
    { id: 'orchestr', label: 'orchestr', text: 'Azure Functions bindings active • fan-out/fan-in enabled' },
    { id: 'cicd',     label: 'cicd',     text: 'Azure DevOps + GitHub Actions pipelines green' },
    { id: 'observe',  label: 'observe',  text: 'structured logging + KPIs streaming • App Insights/alerts' },
    { id: 'ui',       label: 'ui',       text: 'Next.js mission desktop hydrated • motion grammar loaded' },
    { id: 'status',   label: 'status',   text: 'uptime target 99.9%+ • scale: 1M+ filings/yr • handoff → /' },
  ],

  services: [
    { id: 'frontend',   name: 'Next.js Mission UI' },
    { id: 'apis',       name: '.NET Core APIs' },
    { id: 'authz',      name: 'OAuth2.0 / JWT' },
    { id: 'keyvault',   name: 'Azure Key Vault' },
    { id: 'sql',        name: 'SQL Server' },
    { id: 'pg',         name: 'PostgreSQL' },
    { id: 'mongo',      name: 'MongoDB' },
    { id: 'redis',      name: 'Redis Cache' },
    { id: 'mq',         name: 'RabbitMQ Queues' },
    { id: 'functions',  name: 'Azure Functions' },
    { id: 'ai',         name: 'LangChain + FAISS' },
    { id: 'observe',    name: 'Observability (App Insights)' },
    { id: 'cicd',       name: 'CI/CD (Azure DevOps • GitHub Actions)' },
    { id: 'containers', name: 'Kubernetes • Docker' },
  ],
} as const;