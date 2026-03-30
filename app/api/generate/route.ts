import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { concept, location, type, seats, menuItems } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Create a comprehensive restaurant business plan for: "${concept}" located in ${location || "a prime location"}. Restaurant type: ${type}. Seating capacity: ${seats} seats.${menuItems ? ` Menu items provided:\n${menuItems}` : ""}\n\nInclude:\n1. Executive Summary\n2. Market Analysis & Competition\n3. Menu Engineering Analysis (for provided items: food cost %, plate margin, stars vs dogs)\n4. Startup Cost Estimate\n5. Operating Cost Breakdown (labor, rent, COGS)\n6. Revenue Projections (3-year forecast)\n7. Pricing Strategy Recommendations\n8. Marketing & Launch Plan\n\nFormat with markdown headers and tables where appropriate.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No plan generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
