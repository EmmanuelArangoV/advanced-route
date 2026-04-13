import { openai } from "@/src/lib/openai";
import { hpIndex } from "@/src/lib/pinecone";
import { HPCharacter, HPCharacterAnalysis } from "@/src/models/character";
import { toStringSafe } from "@/src/utils/utils";

export async function getCharacterBio(name: string): Promise<string> {
    const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: "Eres el Espejo de Oesed. Describe la esencia mística y los deseos más profundos de este personaje en una frase corta y profunda (máximo 25 palabras)."
            },
            { role: "user", content: name }
        ]
    });
    return completion.choices[0].message.content || "Falta descripción";
}

export async function generateEmbedding(text: string): Promise<number[]> {
    const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text,
    });
    return response.data[0].embedding;
}

export async function saveToPinecone(char: HPCharacter, vector: number[], bio: string): Promise<void> {
    await hpIndex.upsert({
        records: [{
            id: char.id || char.name.replace(/\s+/g, "-").toLowerCase(),
            values: vector,
            metadata: {
                name: char.name,
                house: char.house || "Desconocida",
                image: char.image,
                bio
            }
        }]
    });
}

export async function findMagicAnalysis(userVector: number[]): Promise<HPCharacterAnalysis> {
    const queryResponse = await hpIndex.query({
        vector: userVector,
        topK: 20,
        includeMetadata: true,
    });

    const matches = queryResponse.matches || [];
    const mentor = matches[0]; // The most similar character in the sample
    const rival = matches[matches.length - 1]; // The least similar character in the sample

    const houseScores: Record<string, { total: number; count: number }> = {
        Gryffindor: { total: 0, count: 0 }, Slytherin: { total: 0, count: 0 },
        Hufflepuff: { total: 0, count: 0 }, Ravenclaw: { total: 0, count: 0 },
    };

    matches.forEach((match) => {
        const house = (match.metadata?.house as string) || "Desconocida";
        if (houseScores[house]) {
            houseScores[house].total += match.score || 0;
            houseScores[house].count += 1;
        }
    });

    let bestHouse = "Sombrero confundido";
    let maxAverage = -1;

    for (const house in houseScores) {
        const avg = houseScores[house].count > 0 ? houseScores[house].total / houseScores[house].count : 0;
        if (avg > maxAverage) {
            maxAverage = avg;
            bestHouse = house;
        }
    }

    return {
        mentor: {
            name: toStringSafe(mentor?.metadata?.name, "Desconocido"),
            image: toStringSafe(mentor?.metadata?.image, ""),
            score: mentor?.score || 0,
        },
        rival: {
            name: toStringSafe(rival?.metadata?.name, "Desconocido"),
            image: toStringSafe(rival?.metadata?.image, ""),
            score: rival?.score || 0,
        },
        house: bestHouse,
    };
}