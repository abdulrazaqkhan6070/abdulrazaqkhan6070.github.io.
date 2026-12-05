const services = [
  {
    title: 'AI Chatbot Development',
    what: 'A chatbot for your website that answers common customer questions at any hour.',
    problem: 'Your team keeps answering the same questions again and again.',
    benefit: 'Customers get quick replies and your staff saves time.',
    useCase: 'A school chatbot that answers questions about admissions, timings and fee structure.',
  },
  {
    title: 'RAG-Based Chatbots',
    what: 'A chatbot that answers from your own documents, such as policies, catalogues or handbooks, and says so when it does not know.',
    problem: 'Important information is buried in PDFs that nobody has time to search.',
    benefit: 'Answers stay consistent and are based on your real documents.',
    useCase: 'A university advisor that answers course and policy questions from official documents.',
  },
  {
    title: 'AI Agent Development',
    what: 'Software that completes multi-step tasks by itself, using tools and following rules you define.',
    problem: 'Some tasks need research, writing and checking across several steps.',
    benefit: 'Repetitive multi-step work gets done faster, with you approving the result.',
    useCase: 'An agent that researches a topic, drafts an article and edits it before you review it.',
  },
  {
    title: 'Workflow Automation (n8n)',
    what: 'Automated workflows that connect your apps, spreadsheets and email.',
    problem: 'Staff copy and paste data between tools by hand.',
    benefit: 'Fewer manual errors and more time for work that matters.',
    useCase: 'A job-search workflow that matches a CV to jobs, asks for approval by email, and logs results to a sheet.',
  },
  {
    title: 'Computer Vision Solutions',
    what: 'Systems that detect people or objects in camera images and video.',
    problem: 'Watching cameras all day by eye is slow and easy to miss things.',
    benefit: 'Automatic alerts when something important happens.',
    useCase: 'A security system that alerts you when a person enters a restricted area.',
  },
  {
    title: 'Custom AI Applications',
    what: 'A web application built around your idea, with AI features where they help.',
    problem: 'Ready-made tools do not fit the way your business works.',
    benefit: 'A tool shaped around your process instead of the other way around.',
    useCase: 'An internal tool that sorts incoming requests and drafts replies for your team to approve.',
  },
]

function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>AI services</h2>
        <p className="section-intro">
          Practical AI for small and medium businesses. Each service starts
          with a conversation about your problem.
        </p>
        <div className="service-grid">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.what}</p>
              <p className="detail"><strong>Problem solved:</strong> {s.problem}</p>
              <p className="detail"><strong>Benefit:</strong> {s.benefit}</p>
              <p className="detail"><strong>Example:</strong> {s.useCase}</p>
              <a className="btn" href="#contact">Request a Quote</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services