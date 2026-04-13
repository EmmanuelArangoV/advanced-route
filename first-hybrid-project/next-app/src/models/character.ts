export interface HPCharacter {
    id: string;
    name: string;
    house: string;
    ancestry: string;
    wand: {
        wood: string;
        core: string;
        length: number | null;
    };
    patronus: string;
    image: string;
    bio?: string;
}

interface HPCharacterDTO {
    name: string;
    image: string;
    score: number;
}
export interface HPCharacterAnalysis {
    mentor: HPCharacterDTO
    rival: HPCharacterDTO
    house: string;
}

export interface MatchRequest {
    userText: string;
}