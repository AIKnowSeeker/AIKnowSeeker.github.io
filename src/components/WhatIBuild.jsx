import Reveal from './Reveal'

const BUILDS = [
  {
    title: 'AI Agents',
    summary: 'Multi-agent systems that reason, plan, and execute.',
    tags: ['LangGraph', 'LangChain', 'Pydantic AI'],
  },
  {
    title: 'RAG Systems',
    summary: 'Knowledge pipelines that ground LLMs in real data.',
    tags: ['pgvector', 'FastAPI', 'PostgreSQL'],
  },
  {
    title: 'Data Pipelines',
    summary: 'Reliable ingestion and transformation at scale.',
    tags: ['Kafka', 'dbt', 'Airflow', 'BigQuery', 'Snowflake'],
  },
  {
    title: 'Data Science',
    summary: 'Analytics and statistical models that turn raw data into predictions.',
    tags: ['Data Analytics', 'Statistical Modeling', 'Predictive Analytics'],
  },
  {
    title: 'ML Systems',
    summary: 'Production models for classification, detection, and forecasting.',
    tags: ['Supervised Learning', 'Unsupervised Learning', 'Anomaly Detection'],
  },
  {
    title: 'Workflow Automation',
    summary: 'AI-connected workflows across tools and teams.',
    tags: ['n8n', 'Make', 'Zapier'],
  },
  {
    title: 'Full-Stack Apps',
    summary: 'Polished products from API to interface.',
    tags: ['Next.js', 'React', 'Node.js', 'TypeScript'],
  },
  {
    title: 'Cloud & DevOps',
    summary: 'Infrastructure built for deployability and uptime.',
    tags: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes'],
  },
]

export default function WhatIBuild() {
  return (
    <Reveal className="build-section" delay={0.05} as="section">
      <div className="section-head">
        <h2>What I Build</h2>
        <p>End-to-end systems across AI, data science, and product.</p>
      </div>

      <div className="build-flow">
        {BUILDS.map((item, index) => (
          <Reveal
            key={item.title}
            className="build-item"
            delay={0.08 + index * 0.06}
            as="article"
          >
            <div className="build-rail" aria-hidden="true">
              <span className="build-dot" />
              {index < BUILDS.length - 1 && <span className="build-line" />}
            </div>

            <div className="build-content">
              <h3>{item.title}</h3>
              <p className="build-summary">{item.summary}</p>
              <ul className="build-tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Reveal>
  )
}
