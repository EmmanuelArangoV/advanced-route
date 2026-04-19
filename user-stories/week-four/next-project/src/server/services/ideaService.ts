import clientPromise from '@/lib/db/mongodb';
import { ObjectId } from 'mongodb';
import { Idea, CreateIdeaInput } from '@/types/idea';

export class IdeaService {
    private static async getCollection() {
        const client = await clientPromise;
        const db = client.db("dashboard_db");
        return db.collection("ideas");
    }

    static async getAll(): Promise<Idea[]> {
        const col = await this.getCollection();
        const ideas = await col.find({}).sort({ createdAt: -1 }).toArray();

        return ideas.map(i => ({
            ...i,
            id: i._id.toString(),
        })) as unknown as Idea[];
    }

    static async create(data: CreateIdeaInput) {
        const col = await this.getCollection();
        const toInsert = {
            ...data,
            difficulty: Number(data.difficulty),
            createdAt: new Date(),
        };

        const result = await col.insertOne(toInsert);
        const doc = await col.findOne({ _id: result.insertedId });
        if (!doc) return null;
        return {
            ...doc,
            id: doc._id.toString(),
        } as unknown as Idea;
    }

    static async delete(id: string) {
        const col = await this.getCollection();
        return await col.deleteOne({ _id: new ObjectId(id) });
    }

    static async update(id: string, data: Partial<Idea>) {
        const col = await this.getCollection();
        const { id: _, ...updateData } = data;

        // First perform the update
        await col.updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    ...updateData,
                    updatedAt: new Date(),
                },
            }
        );

        // Then fetch the updated document to return it reliably
        const doc = await col.findOne({ _id: new ObjectId(id) });
        if (!doc) return null;

        return {
            ...doc,
            id: doc._id.toString(),
        } as unknown as Idea;
    }
}