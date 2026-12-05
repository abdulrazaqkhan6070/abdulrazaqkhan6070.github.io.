import { useEffect, useRef, useState } from 'react'
import { getReply } from '../chatbot/getReply'
import { welcome, suggestions } from '../chatbot/knowledge'

function Chatbot() {
  const [messages, setMessages] = useState([{ from: 'bot', ...welcome }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    if (box) box.scrollTop = box.scrollHeight
  }, [messages, busy])

  async function send(text) {
    const question = text.trim()
    if (!question || busy) return
    setMessages((m) => [...m, { from: 'user', text: question, links: [] }])
    setInput('')
    setBusy(true)
    const reply = await getReply(question)
    setMessages((m) => [...m, { from: 'bot', ...reply }])
    setBusy(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    send(input)
  }

  return (
    <section id="chatbot">
      <div className="wrap">
        <h2>Try the chatbot demo</h2>
        <p className="section-intro">
          This is a predefined-response demo, not a live AI model. It shows
          how a business chatbot can look and feel. A real AI version can be
          connected later.
        </p>

        <div className="chat">
          <div className="chat-messages" ref={boxRef} aria-live="polite">
            {messages.map((m, i) => (
              <div className={`msg ${m.from}`} key={i}>
                <p>{m.text}</p>
                {m.links && m.links.length > 0 && (
                  <div className="msg-links">
                    {m.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target={l.href.startsWith('#') ? undefined : '_blank'}
                        rel="noreferrer"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && <div className="msg bot"><p>Typing...</p></div>}
          </div>

          <div className="chips">
            {suggestions.map((q) => (
              <button type="button" key={q} onClick={() => send(q)} disabled={busy}>
                {q}
              </button>
            ))}
          </div>

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
            />
            <button type="submit" className="btn main" disabled={busy}>
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Chatbot