import { NextResponse } from "next/server";
// Assuming aj import is correct, using a common relative path for config
import { aj } from "@/config/Arcjet"; 

export async function GET(req: Request) {
  const userId = "user123"; // Replace with your authenticated user ID
  
  // Deduct 5 tokens from the bucket with custom userId characteristic
  const decision = await aj.protect(req, { userId, requested: 5 }); 
  console.log("Arcjet decision", decision);

  if (decision.isDenied()) {
    return NextResponse.json(
      { error: "Too Many Requests", reason: decision.reason },
      { status: 429 },
    );
  }

  return NextResponse.json({ message: "Hello world" });
}