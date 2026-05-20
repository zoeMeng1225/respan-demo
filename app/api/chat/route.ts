import { createOpenAI } from "@ai-sdk/openai";
import { streamText, convertToModelMessages } from "ai";

//Create a custom OpenAI instance using Respan's gateway and Key
const respanProvider = createOpenAI({
  apiKey: process.env.RESPAN_API_KEY,
  baseURL: "https://api.keywordsai.co/api/",
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: respanProvider("gpt-4o"),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
