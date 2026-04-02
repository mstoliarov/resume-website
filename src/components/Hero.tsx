export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-img-container">
        <img src="/profile.jpg" alt="Maxim Stoliarov" className="hero-img" />
      </div>
      <div className="hero-content">
        <h1>Maxim Stoliarov</h1>
        <p>
          Results-driven Technical Support Specialist with over a decade of
          experience in complex escalations, risk mitigation and
          cross-functional team leadership.
        </p>
        <div className="contact-links">
          <a href="mailto:mstoliarov@gmail.com">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            mstoliarov@gmail.com
          </a>
          <a href="tel:+353868740778">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
            +353 86 874 0778
          </a>
          {/* <a href="#" target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
            LinkedIn
          </a> */}
        </div>
      </div>
    </section>
  );
}
