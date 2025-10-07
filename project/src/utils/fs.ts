import { promises as fs } from 'fs';
import { dirname } from 'path';
import createCsvWriter from 'csv-writer';

export async function ensureDir(dir: string): Promise<void> {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (error) {
    // Directory might already exist, ignore error
  }
}

export async function writeJSON(path: string, obj: any): Promise<void> {
  await ensureDir(dirname(path));
  await fs.writeFile(path, JSON.stringify(obj, null, 2));
}

export async function appendCSV(
  path: string, 
  headers: string[], 
  row: Record<string, any>
): Promise<void> {
  await ensureDir(dirname(path));
  
  // Check if file exists to determine if we need to write headers
  let fileExists = false;
  try {
    await fs.access(path);
    fileExists = true;
  } catch {
    // File doesn't exist
  }
  
  const csvWriter = createCsvWriter.createObjectCsvWriter({
    path,
    header: headers.map(h => ({ id: h, title: h })),
    append: fileExists
  });
  
  await csvWriter.writeRecords([row]);
}