export const CONTACT = {
  email: 'abdulrazaqkhan6070@gmail.com',
  whatsapp: '923369808501',
  linkedin: 'https://www.linkedin.com/in/abdul-razaq-khan-570b6b3bb',
}

const contactLinks = [
  { label: 'Email', href: `mailto:${CONTACT.email}?subject=Project%20enquiry` },
  { label: 'WhatsApp', href: `https://wa.me/${CONTACT.whatsapp}` },
  { label: 'LinkedIn', href: CONTACT.linkedin },
]

export const welcome = {
  text:
    "Hi! I'm the demo assistant for Abdul | AI Solutions.\n\nThis is a predefined-response demo, not a live AI model. Ask me about services, projects, pricing, or how to hire Abdul.",
  links: [],
}

export const suggestions = [
  'What services do you provide?',
  'Can you build an AI chatbot for my business?',
  'Can you automate my business workflow?',
  'How much does an AI chatbot cost?',
  'Show me your previous projects.',
  'How can I hire you?',
  'How can I contact you?',
]

export const fallback = {
  text:
    "I don't have an answer for that in this demo. Abdul can answer it directly, so please get in touch:",
  links: contactLinks,
}

// Order matters: if two topics match equally, the earlier one wins.
export const topics = [
  {
    id: 'greeting',
    keywords: ['hello', 'hey', 'salam', 'assalam', 'good morning', 'good evening'],
    text: 'Hello! You can ask about my services, projects, pricing, or how to hire me.',
    links: [],
  },
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'shukria'],
    text: "You're welcome! If you'd like to discuss a project, you can contact Abdul below.",
    links: contactLinks,
  },
  {
    id: 'services',
    keywords: ['service', 'provide', 'offer', 'what do you do', 'help with'],
    text:
      'Abdul offers six services:\n\n1. AI chatbot development\n2. RAG-based chatbots (answers from your documents)\n3. AI agent development\n4. Workflow automation with n8n\n5. Computer vision solutions\n6. Custom AI applications\n\nEach one starts with a conversation about your problem.',
    links: [{ label: 'See services', href: '#services' }],
  },
  {
    id: 'chatbot',
    keywords: ['chatbot', 'chat bot', 'assistant', 'faq'],
    text:
      "Yes. A basic FAQ chatbot answers a set list of questions, such as timings or fees. A RAG chatbot answers from your own documents and says so when it doesn't know.\n\nExample: the University Course Advisor project answers course and policy questions. Tell Abdul about your business to discuss what fits.",
    links: [{ label: 'See projects', href: '#projects' }, ...contactLinks.slice(0, 2)],
  },
  {
    id: 'automation',
    keywords: ['automat', 'workflow', 'n8n', 'repetitive'],
    text:
      "Yes, workflow automation is one of Abdul's services. He builds n8n workflows that connect tools like email and spreadsheets, with a human approval step where needed.\n\nExample: the AI Job Application Agent matches a CV to jobs, asks for approval by email, and saves the results to a Google Sheet.",
    links: [{ label: 'See projects', href: '#projects' }],
  },
  {
    id: 'pricing',
    keywords: ['price', 'pricing', 'cost', 'how much', 'charge', 'fees', 'rates', 'budget', 'quote', 'cheap'],
    text:
      "I can't give an exact price in this demo. Projects are a one-time development fee, with optional monthly maintenance.\n\nThe final price depends on your requirements, complexity, integrations, hosting, AI API usage and maintenance needs. Abdul quotes after discussing what you need.",
    links: [{ label: 'See pricing', href: '#pricing' }, ...contactLinks.slice(0, 2)],
  },
  {
    id: 'hire',
    keywords: ['hire', 'hiring', 'freelance', 'available', 'get started', 'work with', 'order'],
    text:
      "To hire Abdul, send a short message describing what you want to build or automate. He will reply with questions and a quote.\n\nYou can reach him here:",
    links: contactLinks,
  },
  {
    id: 'projects',
    keywords: ['project', 'previous', 'portfolio', 'guardx', 'guard x', 'advisor', 'job application', 'demo', 'example', 'built'],
    text:
      'Three featured projects:\n\n1. GuardX: detects people in camera video and raises an alert when someone enters a restricted zone.\n2. University Course Advisor: a chatbot that answers course and policy questions.\n3. AI Job Application Agent: an n8n workflow that matches a CV to jobs and prepares applications for approval.\n\nEach has a demo video and code link in the Projects section.',
    links: [{ label: 'Open Projects', href: '#projects' }],
  },
  {
    id: 'contact',
    keywords: ['contact', 'reach', 'whatsapp', 'email', 'phone', 'call', 'number', 'linkedin'],
    text: 'You can contact Abdul here:',
    links: contactLinks,
  },
  {
    id: 'background',
    keywords: ['who are you', 'about you', 'background', 'experience', 'study', 'student', 'bootcamp', 'education', 'skills', 'yourself'],
    text:
      "Abdul Razaq Khan is a fifth-semester Computer Science student in Islamabad who completed a six-month AI Engineering Bootcamp. He is an emerging AI developer with hands-on project experience in chatbots, RAG, agents, automation and computer vision.",
    links: [{ label: 'About', href: '#about' }],
  },
  {
    id: 'technologies',
    keywords: ['technolog', 'tech', 'stack', 'python', 'fastapi', 'react', 'tools', 'languages', 'framework'],
    text:
      'Abdul works with Python, FastAPI, LangChain and LangGraph, RAG with ChromaDB, n8n, Docker, YOLO and OpenCV for computer vision, PyTorch and TensorFlow, and React for web interfaces. Models are used through Gemini, Groq, OpenRouter and Ollama.',
    links: [],
  },
]