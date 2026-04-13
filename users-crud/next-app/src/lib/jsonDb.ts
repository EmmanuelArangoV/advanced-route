import fs from 'fs/promises';
import path from 'path';
import { Database } from "@/src/models/types";

const filePath = path.join(process.cwd(), 'src/data/db.json');

export async function readDb(): Promise<Database> {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as Database;
}

export async function writeDb(data: Database): Promise<void> {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}