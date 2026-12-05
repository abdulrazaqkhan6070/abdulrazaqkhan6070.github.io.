const projects = [
  {
    name: 'GuardX: AI Security Monitoring',
    label: 'Computer vision',
    problem:
      'Watching camera feeds all day is slow, and someone entering a restricted area can go unnoticed.',
    solution:
      'Detects and tracks people from a live camera and raises an alert and an AI-written incident report when someone enters a restricted zone. Reports use RAG over security policies with a local Ollama model.',
    tech: 'Python, FastAPI, YOLOv8, OpenCV, LangGraph, ChromaDB, PostgreSQL, Ollama, Next.js, Docker',
    github: 'https://github.com/abdulrazaqkhan6070/guardx-ai-security-agent',
    demo: 'https://youtu.be/sQ4O71aDjI0',
  },
  {
    name: 'University Course Advisor',
    label: 'RAG chatbot',
    problem:
      'Students keep asking the same course and policy questions, and the answers sit in documents nobody searches.',
    solution:
      'A chatbot that streams answers word by word, remembers earlier questions, looks up course prerequisites with a custom tool, and answers policy questions from 15 FAQs (demo data). It says when it does not know. Includes voice input and spoken answers.',
    tech: 'Python, FastAPI, WebSockets, Gemini, Function Calling, RAG, ChromaDB',
    github: 'https://github.com/abdulrazaqkhan6070/abdul-course-bot',
    demo: 'https://youtu.be/RpkNfHc5gRY',
    showcase: 'https://abdulrazaqkhan6070-abdul-course-bot.static.hf.space',
  },
  {
    name: 'AI Job Application Agent',
    label: 'n8n automation',
    problem:
      'Searching for suitable jobs and writing applications by hand takes a lot of repetitive effort.',
    solution:
      'Matches a CV to remote jobs, asks for approval by email, then writes a cover letter and application message for each approved job and saves them to a Google Sheet.',
    tech: 'n8n, Gemini, Google Sheets',
    github: 'https://github.com/abdulrazaqkhan6070/AI-Job-Application-Agent',
    demo: 'https://lnkd.in/p/dbZCvX2G',
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <h2>Featured projects</h2>
        <p className="section-intro">
          Real projects I built, with code and demo videos where available.
        </p>
        <div className="project-list">
          {projects.map((p) => (
            <article className="card project" key={p.name}>
              <div className="thumb" aria-hidden="true">{p.label}</div>
              <h3>{p.name}</h3>
              <p className="detail"><strong>Problem:</strong> {p.problem}</p>
              <p className="detail"><strong>Solution:</strong> {p.solution}</p>
              <p className="tech">{p.tech}</p>
              <div className="project-links">
                {p.demo && (
                  <a className="btn main" href={p.demo} target="_blank" rel="noreferrer">
                    Watch Demo
                  </a>
                )}
                {p.showcase && (
                  <a className="btn" href={p.showcase} target="_blank" rel="noreferrer">
                    Project showcase
                  </a>
                )}
                <a className="btn" href={p.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects