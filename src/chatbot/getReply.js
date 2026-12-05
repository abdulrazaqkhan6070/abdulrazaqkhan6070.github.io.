import { topics, fallback } from './knowledge'

// This is the ONLY file to change when a real AI backend is added later.
// It takes the visitor's message and returns { text, links }.
export async function getReply(message) {
  const clean = ' ' + message.toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' '

  let best = null
  let bestScore = 0
  for (const topic of topics) {
    let score = 0
    for (const word of topic.keywords) {
      if (clean.includes(' ' + word)) score += 1
    }
    if (score > bestScore) {
      best = topic
      bestScore = score
    }
  }

  // Short pause so the reply feels natural
  await new Promise((resolve) => setTimeout(resolve, 450))

  return best ? { text: best.text, links: best.links } : fallback
}