import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY || 'your-openai-api-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const transcribeAudio = async (audioBlob) => {
  try {
    const formData = new FormData()
    formData.append('file', audioBlob, 'audio.webm')
    formData.append('model', 'whisper-1')

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.VITE_OPENAI_API_KEY}`,
      },
      body: formData,
    })

    const data = await response.json()
    return data.text
  } catch (error) {
    console.error('Error transcribing audio:', error)
    throw error
  }
}

export const generateWorkflowFromText = async (text) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an AI assistant that converts natural language descriptions into structured workflow configurations. Return a JSON object with nodes and connections for a visual workflow editor.'
        },
        {
          role: 'user',
          content: `Convert this description into a workflow configuration: ${text}`
        }
      ],
      temperature: 0.7,
    })

    const content = response.choices[0].message.content
    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating workflow:', error)
    throw error
  }
}

export default openai