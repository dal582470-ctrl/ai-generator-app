import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    console.log("Incoming prompt:", prompt);

    const apiKey = process.env.OPENAI_API_KEY;
    console.log("API key loaded:", !!apiKey); // true/false

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();
    console.log("OpenAI raw response:", data);

    const result = data.choices?.[0]?.message?.content || "No response";
    return NextResponse.json({ result });
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}


