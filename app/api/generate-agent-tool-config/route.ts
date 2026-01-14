import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Ensure key exists
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("❌ GEMINI_API_KEY missing in .env.local");
}

const genAI = new GoogleGenerativeAI(apiKey);

// Main Prompt (NO backticks, NO invalid JSON)
const PROMPT = `
You are an expert AI workflow engine.

You will receive a JSON object representing a workflow with:
- startNode (the starting node ID)
- flow[] (an array of all workflow nodes)

Each node includes:
- id
- type
- label
- settings {}
- next (id or an object)

Your job:
1. Read all nodes and infer what the AI agent should do.
2. Extract tools from nodes such as:
   - API steps
   - Agent steps
   - User approval steps
   - Conditional steps (if/else)
3. Produce a final JSON ONLY:

{
  "tools": [],
  "agent_instruction": ""
}

Rules:
- Output only clean JSON.
- No markdown formatting.
- No \`\`\`json blocks.
- No explanations.
- No extra text.
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { jsonConfig } = body;

    if (!jsonConfig) {
      return NextResponse.json(
        { error: "jsonConfig missing" },
        { status: 400 }
      );
    }

    console.log("🟦 Received jsonConfig:", jsonConfig);

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest",
    });

    // Build actual prompt
    const finalPrompt = `${JSON.stringify(jsonConfig, null, 2)}\n${PROMPT}`;

    console.log("🟨 Sending prompt to Gemini");

    const result = await model.generateContent([finalPrompt]);
    const raw = result.response.text();

    console.log("🟩 Gemini Raw Output:", raw);

    // Cleanup unwanted formatting (very important)
    const cleaned = raw
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .replace(/\n/g, "")
      .trim();

    let parsedJSON;

    try {
      parsedJSON = JSON.parse(cleaned);
    } catch (jsonErr) {
      console.log("❌ JSON PARSE FAILED:", jsonErr);

      return NextResponse.json(
        {
          error: "Gemini returned invalid JSON",
          cleaned,
          raw,
        },
        { status: 500 }
      );
    }

    console.log("✅ Final Parsed Output:", parsedJSON);

    return NextResponse.json({ output: parsedJSON });
  } catch (err: any) {
    console.log("🔥 API SERVER ERROR:", err);

    return NextResponse.json(
      {
        error: err?.message || "Unknown server error",
        details: err,
      },
      { status: 500 }
    );
  }
}
