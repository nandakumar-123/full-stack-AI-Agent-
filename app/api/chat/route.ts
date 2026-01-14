import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
    let debugLog = "";

    try {
        const { prompt, systemInstruction, modelName } = await req.json();

        // 1. Try process.env
        let apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        debugLog += `ProcEnv: ${apiKey ? "Yes" : "No"}`;

        // 2. Hotfix: Try reading .env.local if missing
        if (!apiKey) {
            try {
                const cwd = process.cwd();
                debugLog += ` | CWD: ${cwd}`;

                const envPath = path.resolve(cwd, '.env.local');
                debugLog += ` | Path: ${envPath}`;

                if (fs.existsSync(envPath)) {
                    debugLog += " | File: Found";
                    const envContent = fs.readFileSync(envPath, 'utf8');

                    // Regex for both key variations
                    const match = envContent.match(/NEXT_PUBLIC_GEMINI_API_KEY\s*=\s*(.*)/) ||
                        envContent.match(/GEMINI_API_KEY\s*=\s*(.*)/);

                    if (match && match[1]) {
                        apiKey = match[1].trim().replace(/^["']|["']$/g, ''); // Remove quotes
                        debugLog += ` | Key: Found (len ${apiKey.length})`;
                    } else {
                        debugLog += " | Key: NoMatch";
                    }
                } else {
                    debugLog += " | File: NotFound";
                    // Fallback to .env
                    const envPath2 = path.resolve(cwd, '.env');
                    if (fs.existsSync(envPath2)) {
                        const envContent2 = fs.readFileSync(envPath2, 'utf8');
                        const match2 = envContent2.match(/GEMINI_API_KEY\s*=\s*(.*)/);
                        if (match2 && match2[1]) {
                            apiKey = match2[1].trim().replace(/^["']|["']$/g, '');
                            debugLog += " | .env Key: Found";
                        }
                    }
                }
            } catch (readError: any) {
                console.error("Hot-load failed:", readError);
                debugLog += ` | ReadErr: ${readError.message}`;
            }
        }

        console.log("Debug Log:", debugLog);

        if (!apiKey) {
            return NextResponse.json({
                error: `Gemini API Key Missing. Debug: ${debugLog}. Restart Server.`
            }, { status: 500 });
        }

        // 3. Call Gemini
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: modelName || "gemini-1.5-flash",
            systemInstruction: systemInstruction
        });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ result: text });

    } catch (error: any) {
        console.error("Chat Route Error:", error);
        return NextResponse.json({
            error: error.message || "Internal Server Error"
        }, { status: 500 });
    }
}
