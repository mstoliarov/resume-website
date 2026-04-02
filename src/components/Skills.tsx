export default function Skills() {
  const categories = [
    {
      title: 'Core Competencies',
      skills: ['Product Support & Escalations', 'Executive Communication', 'Process Improvement', 'Fraud Prevention', 'AML / KYC', 'Risk Mitigation']
    },
    {
      title: 'Technical Foundations & DevOps',
      skills: ['HTML/CSS/JS', 'VPS Deployment', 'Docker', 'Database Structures', 'REST APIs', 'Git Workflows', 'Authentication (SSO, SAML)']
    },
    {
      title: 'AI Tools & Systems',
      skills: ['Claude', 'Gemini', 'OpenAI CLI', 'LLM Prompting', 'CRM (CESAR 2)', 'CDMS', 'Knowledgebases']
    },
    {
      title: 'Languages',
      skills: ['English (Fluent)', 'Russian (Native)']
    }
  ];

  return (
    <section className="skills-grid">
      {categories.map((cat, i) => (
        <div className="skill-category" key={i}>
          <h3>{cat.title}</h3>
          <div className="skill-badges">
            {cat.skills.map((skill, j) => (
              <span className="badge" key={j}>{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}