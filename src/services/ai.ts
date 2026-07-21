import { OpenAI } from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateUpdatedDocs(codeDiff: string, currentDocs: string): Promise<string> {
  const prompt = `
You are an expert technical documentation assistant.
Analyze the following code changes (git diff) and update the provided Markdown documentation so that it accurately reflects the changes.

--- CODE DIFF ---
${codeDiff}

--- CURRENT DOCUMENTATION ---
${currentDocs}

Output ONLY the updated, complete Markdown content.
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.2,
  });

  return response.choices[0]?.message?.content || currentDocs;
}