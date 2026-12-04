const WHATSAPP_NUMBER = '923369808501'

function Contact() {
  const email = 'abdulrazaqkhan6070@gmail.com'
  const subject = encodeURIComponent('Project enquiry from your website')

  return (
    <section id="contact">
      <div className="wrap contact">
        <h2>Let's talk about your project</h2>
        <p>
          Tell me what you want to automate or build, and I'll reply with
          questions and a quote. Final pricing depends on your requirements,
          the complexity, any integrations, hosting, and ongoing support.
        </p>
        <div className="cta">
          <a className="btn main" href={`mailto:${email}?subject=${subject}`}>
            Email me
          </a>
          {WHATSAPP_NUMBER && (
            <a
              className="btn"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          )}
          <a
            className="btn"
            href="https://www.linkedin.com/in/abdul-razaq-khan-570b6b3bb"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="btn"
            href="https://github.com/abdulrazaqkhan6070"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact