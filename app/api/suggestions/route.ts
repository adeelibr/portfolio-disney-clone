import { NextResponse } from "next/server";
import OpenAI from "openai";

const MAX_TERM_LENGTH = 100;
// gpt-3.5-turbo is the model the site launched with; set OPENAI_MODEL in
// Vercel to switch without a code change.
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

const SYSTEM_PROMPT = `You are a digital video assistant working for services such as Netflix, Disney Plus & Amazon Prime Video. Your job is to provide suggestions based on the videos the user specifies. Provide a quirky breakdown of what the user should watch next! It should only list the names of the films after the introduction. Keep the response short and sweet! Always list at least 3 films as suggestions. If the user mentions a genre, you should provide a suggestion based on that genre.`;

function json(
  body: { success: boolean; message: string },
  status: number,
  cacheSeconds = 0
) {
  return NextResponse.json(body, {
    status,
    headers: {
      // Successful answers are cached on Vercel's CDN per term, so repeat
      // visits to the same search or genre don't call OpenAI again.
      "Cache-Control": cacheSeconds
        ? `public, s-maxage=${cacheSeconds}, stale-while-revalidate=${cacheSeconds}`
        : "no-store",
    },
  });
}

export async function GET(request: Request) {
  const term = new URL(request.url).searchParams.get("term")?.trim() ?? "";

  if (!term || term.length > MAX_TERM_LENGTH) {
    return json({ success: false, message: "Invalid search term" }, 400);
  }

  if (!process.env.OPENAI_API_KEY) {
    return json({ success: false, message: "AI suggestions are off" }, 503);
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: MODEL,
      max_tokens: 250,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `I like: ${term}` },
      ],
    });

    const message = completion.choices[0]?.message.content?.trim();
    if (!message) {
      return json({ success: false, message: "No suggestion" }, 502);
    }

    return json({ success: true, message }, 200, 60 * 60 * 24 * 7);
  } catch (error) {
    console.error("Error getting suggestions:", error);
    return json({ success: false, message: "Internal server error" }, 500);
  }
}
