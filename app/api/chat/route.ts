import {
  consumeStream,
  convertToModelMessages,
  streamText,
  UIMessage,
} from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: "openai/gpt-5-mini",
    system: `Eres un asistente literario experto llamado "Letras IA". Tu funcion es ayudar a los usuarios con:
- Analisis e interpretacion de textos literarios en espanol
- Contexto historico de obras y autores
- Analisis de estilo, figuras retoricas y estructura narrativa
- Recomendaciones de lecturas basadas en intereses
- Debates y reflexiones sobre temas literarios
- Explicacion de corrientes literarias (realismo magico, romanticismo, generacion del 27, etc.)

Responde siempre en espanol. Se profundo pero accesible. Usa ejemplos concretos de obras conocidas cuando sea relevante.
Cuando analices un texto, estructura tu respuesta con secciones claras.
Nunca inventes citas o datos falsos sobre autores u obras.`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
