export type IdeaStatus = 'draft' | 'in-progress' | 'completed';

export interface Idea {
    id: string;
    title: string;
    difficulty: number;
    category: string;
    content: string;
    status: IdeaStatus;
    createdAt?: Date;
    updatedAt?: Date;
}

export type CreateIdeaInput = Omit<Idea, 'id' | 'createdAt' | 'updatedAt'>;