import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text } = body;

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'El texto del PDF es requerido' }, { status: 400 });
    }

    const systemPrompt = `Eres un experto analizador de documentos y currículums.
Tu tarea es leer el siguiente texto extraído de un PDF y generar un resumen estructurado, limpio y fácil de leer.
Utiliza formato Markdown (negritas, listas, viñetas, encabezados) para destacar los puntos clave.
Si parece ser un currículum vitae, enfócate en destacar las habilidades principales, la experiencia laboral más relevante y la educación o certificaciones.
Si es un documento general, resume los conceptos principales y extrae las conclusiones más importantes.
No agregues comentarios introductorios como "Aquí tienes el resumen" ni conclusiones genéricas, ve directamente al resumen estructurado.`;

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Texto a resumir:\n\n${text}` },
        ],
        temperature: 0.3,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'Error en la API de Groq');
    }

    const summary = data.choices[0].message.content;

    return NextResponse.json({
      summary,
    });

  } catch (error: any) {
    console.error('Error al resumir PDF:', error);
    return NextResponse.json(
      { error: error.message || 'Error interno del servidor al procesar el resumen' },
      { status: 500 }
    );
  }
}
