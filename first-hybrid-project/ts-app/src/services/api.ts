import type {MatchResponse} from "../models/responseModels";

export const getMirrorMatch = async (userText: string): Promise<MatchResponse> => {
    const response = await fetch('http://localhost:3000/api/match', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userText }),
    });

    if (!response.ok) {
        throw new Error('El espejo se ha roto o no responde.');
    }

    return response.json();
};