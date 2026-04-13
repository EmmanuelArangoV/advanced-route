import { NextResponse } from "next/server";
import { generateEmbedding, findMagicAnalysis } from "@/src/services/mirrorService";

export async function POST(req: Request) {
    try {
        const { userText } = await req.json();
        const userVector = await generateEmbedding(userText);

        const analysis = await findMagicAnalysis(userVector);

        return NextResponse.json(analysis);

    } catch (error) {
        return NextResponse.json({ error: "El espejo está empañado." }, { status: 500 });
    }
}

