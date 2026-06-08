const SKILLS = [
  'AI Agent Development',
  'Retrieval Augmented Generation',
  'Generative AI',
  'Large Language Models',
  'LangChain',
  'Machine Learning',
  'Data Science',
  'Predictive Analytics',
  'Statistical Modeling',
  'Data Analytics',
  'Data Engineering',
  'Artificial Intelligence',
  'AI Chatbot',
  'Python',
  'FastAPI',
  'Automation',
  'Full-Stack Development',
  'AWS',
  'ETL Pipelines',
]

function MarqueeRow({ items, direction = 'left' }) {
  const doubled = [...items, ...items]

  return (
    <div className="marquee-row" data-direction={direction}>
      <div className="marquee-track">
        {doubled.map((skill, index) => (
          <span key={`${skill}-${index}`} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function SkillsMarquee() {
  const half = Math.ceil(SKILLS.length / 2)
  const rowOne = SKILLS.slice(0, half)
  const rowTwo = SKILLS.slice(half)

  return (
    <div className="skills-marquee" aria-label="Skills">
      <MarqueeRow items={rowOne} direction="left" />
      <MarqueeRow items={rowTwo} direction="right" />
    </div>
  )
}
