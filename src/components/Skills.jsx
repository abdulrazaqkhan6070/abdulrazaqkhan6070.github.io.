const skillGroups = [
  {
    title: 'LLMs and agents',
    items:
      'LangChain, LangGraph, RAG and advanced RAG, multi-agent systems, tool calling, LLM routing, prompt engineering, embeddings, vector, hybrid and graph retrieval',
  },
  {
    title: 'Backend and DevOps',
    items:
      'FastAPI, REST APIs, Docker, Git and GitHub, CI/CD basics, n8n, ChromaDB, Linux and WSL',
  },
  {
    title: 'Machine learning',
    items:
      'PyTorch, TensorFlow, CNNs, RNNs, LSTMs, YOLO, transfer learning, OpenCV, NumPy, Pandas, Matplotlib, Seaborn',
  },
  {
    title: 'Languages and platforms',
    items:
      'Python, C++, SQL, HTML, CSS, React. Models via Gemini, Groq, OpenRouter and Ollama',
  },
]

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.items}</p>
            </div>
          ))}
        </div>

        <h2 className="sub-heading">Training and education</h2>
        <div className="timeline">
          <div>
            <h3>AI Engineering Bootcamp, Hiraible (Zigron)</h3>
            <p className="when">April 2026 to September 2026, Islamabad. Completed.</p>
            <p>
              Six months of applied work in machine learning, deep learning,
              computer vision, generative AI, LLM applications, LangChain, AI
              agents, RAG, backend development, CI/CD and Docker.
            </p>
          </div>
          <div>
            <h3>BSc Computer Science</h3>
            <p className="when">Currently in 5th semester, CGPA 3.70</p>
            <p>
              Data Structures and Algorithms, Database Systems, Computer
              Organization and Architecture, Linear Algebra, Statistics and
              Probability.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills