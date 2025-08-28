import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error('Falta GEMINI_API_KEY en el .env');
}

const genAI = new GoogleGenerativeAI(apiKey);

async function main() {
  // Podés usar "gemini-2.0-flash-001" si tu versión del SDK lo soporta;
  // si no, probá con "gemini-1.5-flash".
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-001' });

  const result = await model.generateContent('¡Hola mundo desde Gemini!');
  console.log(result.response.text());
}

main().catch(console.error);
