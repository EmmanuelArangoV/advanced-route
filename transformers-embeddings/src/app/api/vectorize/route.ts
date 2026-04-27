import { NextResponse } from "next/server";
import { Pinecone } from "@pinecone-database/pinecone";
import { pipeline, env } from "@xenova/transformers";

// Desactiva la descarga local estricta para descargar desde HuggingFace y mantener cache en tmp
env.allowLocalModels = false;

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY as string,
});

let extractor: any = null;

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    if (!extractor) {
      // Inicia el modelo local gratuito de HuggingFace en Node
      extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
    }

    // Generar el Embeddings
    const output = await extractor(text, { pooling: "mean", normalize: true });
    // all-MiniLM-L6-v2 genera 384 dimensiones.
    // Usaremos esto como "Full" para nuestra demostración.
    const fullVector = Array.from(output.data) as number[];

    const indexName = process.env.PINECONE_INDEX_NAME as string;

    // Obtenemos la dimensión real de tu índice (por si lo creaste con 512 en vez de 256)
    const indexInfo = await pinecone.describeIndex(indexName);
    const targetDimension = indexInfo.dimension || 256;

    // Adaptamos el vector a las dimensiones exactas de tu índice
    // (Truncando si es mayor, o rellenando de ceros si es menor)
    let optVector = Array.from(output.data) as number[];
    if (optVector.length > targetDimension) {
      optVector = optVector.slice(0, targetDimension);
    } else if (optVector.length < targetDimension) {
      const padding = new Array(targetDimension - optVector.length).fill(0);
      optVector = optVector.concat(padding);
    }

    // Calcular ahorro (Full vs Optimizado con recortes/padding)
    const fullBytes = 384 * 4; // 4 bytes por Float32
    const optBytes = targetDimension * 4;
    const savings = ((fullBytes - optBytes) / fullBytes) * 100;

    // Save to Pinecone usando el nuevo formato en @pinecone-database/pinecone ^7
    const index = pinecone.Index(indexName);
    const id = `vec-${Date.now()}`;
    await index.upsert({
      records: [
        {
          id,
          values: optVector,
          metadata: {
            text,
            fullBytes,
            optBytes,
            savings,
            createdAt: new Date().toISOString()
          },
        }
      ]
    });

    return NextResponse.json({
      id,
      text,
      dimensions: {
        full: 384,
        optimized: targetDimension,
      },
      bytes: {
        full: fullBytes,
        optimized: optBytes,
      },
      savings,
    });
  } catch (error: any) {
    console.error("Vectorize Error:", error);
    return NextResponse.json({ error: error.message || "Ha ocurrido un error al procesar el servidor" }, { status: 500 });
  }
}
