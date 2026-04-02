export default function Experience() {
  const experiences = [
    {
      company: "The Stars Group / Flutter International",
      role: "Senior Fraud and Security Investigator / Escalation Specialist",
      date: "Feb 2016 – Present",
      location: "Dublin, Ireland",
      // Вставьте ссылку на логотип Flutter ниже:
      logo: "https://upload.wikimedia.org/wikipedia/en/8/85/Flutter_Entertainment_logo.svg",
      points: [
        "Acted as the escalation point for complex, high-urgency user issues, diagnosing account anomalies.",
        "Assisted in the development and implementation of internal operational tools (CRM - CESAR 2, CDMS, ACES, TSS rules).",
        "Conducted deep-dive investigations into real-money transactions and user activity logs.",
        "Created scalable internal documentation and trained global support teams across Ireland, Malta, Bulgaria, and India.",
      ],
    },
    {
      company: "gsmExchange Ltd.",
      role: "Business Development Executive",
      date: "June 2015 – Nov 2015",
      location: "Dublin, Ireland",
      // Вставьте ссылку на логотип gsmExchange ниже:
      logo: "https://images.gsmexchange.com/v6/66DF43FD/images/logo-navbar@2x.png",
      points: [
        "Spearheaded lead generation and new business development initiatives for premium accounts.",
        "Collaborated directly with C-level executives and key stakeholders.",
        'Handled complex B2B dispute resolutions, delivering "crisp but kind" communication.',
      ],
    },
    {
      company: "Lycamobile Ltd.",
      role: "Account Manager / AML Officer",
      date: "Feb 2010 – June 2015",
      location: "Dublin, Ireland",
      // Вставьте ссылку на логотип Lycamobile ниже:
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Lycamobile.svg",
      points: [
        "Managed key enterprise accounts across multiple European countries, driving €20M monthly turnover.",
        "Developed strategic partnerships with distributors, negotiating agreements.",
        "Investigated compliance (KYC/AML) cases by querying databases and analyzing user data.",
      ],
    },
  ];

  return (
    <section className="timeline">
      <h2>Experience</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {experiences.map((exp, idx) => (
          <div className="timeline-item" key={idx}>
            <div className="timeline-logo">
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "4px",
                }}
              />
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3>{exp.role}</h3>
                <span className="timeline-date">{exp.date}</span>
              </div>
              <div className="timeline-company">
                {exp.company} • {exp.location}
              </div>
              <ul style={{ marginTop: "0.75rem" }}>
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
