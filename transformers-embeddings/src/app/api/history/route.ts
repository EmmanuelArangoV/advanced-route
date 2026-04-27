import { NextResponse } from "next/server";
import { Pinecone} from "@pinecone-database/pinecone";

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY as string,
});

export async function GET() {
  try {
    const indexName = process.env.PINECONE_INDEX_NAME as string;

    const indexInfo = await pinecone.describeIndex(indexName);
    const dim = indexInfo.dimension || 256;
    const index = pinecone.Index(indexName);

    // Dummy query since we just want to retrieve metadata from records
    // Create zero vector of matching dimension dynamically
    const zeroVector = new Array(dim).fill(0);
    const queryResponse = await index.query({
      vector: zeroVector,
      topK: 20,
      includeMetadata: true,
    });

    const history = queryResponse.matches.map(match => ({
      id: match.id,
      text: match.metadata?.text,
      fullBytes: match.metadata?.fullBytes,
      optBytes: match.metadata?.optBytes,
      savings: match.metadata?.savings,
      createdAt: match.metadata?.createdAt
    }));

    return NextResponse.json(history);
  } catch (error: any) {
    return NextResponse.json({ error: "No se pudo recuperar el historial" }, { status: 500 });
  }
}

