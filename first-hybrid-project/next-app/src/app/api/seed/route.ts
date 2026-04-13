import { NextResponse } from "next/dist/server/web/spec-extension/response";
import { HPCharacter } from "@/src/models/character";
import { getCharacterBio, generateEmbedding, saveToPinecone } from "@/src/services/mirrorService";
import axios from "axios";

export async function GET() {
    try {
        const { data: characters } = await axios.get<HPCharacter[]>('https://hp-api.onrender.com/api/characters');
        const filteredCharacters = characters.filter((c: HPCharacter )=> c.image).slice(0, 25);
        console.log(`Seeding ${filteredCharacters.length} characters...`);

        for (const char of filteredCharacters) {
            const bio = await getCharacterBio(char.name);
            const vector = await generateEmbedding(bio);
            await saveToPinecone(char, vector, bio);

            console.log(`Seeded: ${char.name} in the mirror.`);
        }
        return NextResponse.json({ message: `The mirror has been seeded successfully.` });
    } catch (error) {
        console.error("Error seeding the mirror:", error);
        return NextResponse.json({ message: "Failed to seed the mirror." }, { status: 500 });
    }
}