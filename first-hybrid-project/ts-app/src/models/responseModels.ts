interface Character {
    name: string;
    image: string;
    score: number;
}

export interface MatchResponse {
    mentor: Character;
    rival: Character;
    house: string;
}