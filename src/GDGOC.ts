import { GoogleGenAI } from '@google/genai';
import path from 'node:path';
const usersPath = path.join(import.meta.dir, "../database/users.json");
const usersJson = await Bun.file(usersPath).text();

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: 'gemini-3.5-flash-lite',
  system_instruction: 'anda adalah asisten ai untuk membantu pekerjaan database saya',
  input: `Berikut isi file users.json:\n\`\`\`json\n${usersJson}\n\`\`\`\nRingkas datanya dan ubah data nya budi menjadi rei umur 19, andi menjadi kei umur18`,
  generation_config:{
    max_output_tokens: 200,
    thinking_level: 'low'
  }
});

console.log(interaction.output_text);
