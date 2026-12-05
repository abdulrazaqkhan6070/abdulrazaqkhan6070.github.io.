// Prices are introductory. Update the 'price' values as your rates change.
// If a price is empty, the card shows "Quote on request".
const plans = [
  {
    name: 'Basic FAQ Chatbot',
    bestFor: 'Businesses with common questions about timings, fees, products or services.',
    includes: 'Predefined question-and-answer chatbot, website embed, up to 2 rounds of revisions.',
    price: '$75',
  },
  {
    name: 'RAG-Based Chatbot',
    bestFor: 'Businesses with documents, policies or catalogues that customers ask about.',
    includes: 'Chatbot that answers from your documents, with a fallback when it does not know.',
    price: '$150',
  },
  {
    name: 'AI Automation',
    bestFor: 'Teams doing repetitive work across email, spreadsheets and other tools.',
    includes: 'An n8n workflow connecting your tools, with a human approval step where needed.',
    price: '$100',
  },
  {
    name: 'Custom AI Application',
    bestFor: 'Ideas that need a custom web app with AI features.',
    includes: 'Planning, a working web application, and handover after testing.',
    price: '$300',
  },
  {
    name: 'Computer Vision Solution',
    bestFor: 'Detecting people or objects from camera images or video.',
    includes: 'A detection system built around your cameras and rules, with alerts.',
    price: '$300',
  },
]

const factors = [
  'Project requirements',
  'Complexity',
  'Integrations with your tools',
  'Hosting',
  'AI API usage costs',
  'Ongoing maintenance',
]

function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <h2>Pricing</h2>
        <p className="section-intro">
          Projects are a one-time development fee, with optional monthly
          maintenance if you want ongoing updates and support. Every project
          is quoted after we discuss what you need. Prices shown are
          introductory rates for my first clients, and lower rates are
          available for clients in Pakistan.
        </p>
        <div className="service-grid">
          {plans.map((p) => (
            <article className="card" key={p.name}>
              <h3>{p.name}</h3>
              <p className="price">
                {p.price ? `Starting from ${p.price}` : 'Quote on request'}
              </p>
              <p className="detail"><strong>Best for:</strong> {p.bestFor}</p>
              <p className="detail"><strong>Typically includes:</strong> {p.includes}</p>
              <a className="btn" href="#contact">Request a Quote</a>
            </article>
          ))}
        </div>
        <div className="factors">
          <h3>What affects the final price</h3>
          <ul>
            {factors.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Pricing