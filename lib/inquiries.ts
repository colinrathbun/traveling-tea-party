import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type InquiryKind = "party" | "hospitality" | "contact" | "shop";

export type Inquiry = {
  id: string;
  kind: InquiryKind;
  createdAt: string;
  fields: Record<string, string>;
  items?: {
    slug: string;
    name: string;
    size: string;
    quantity: number;
    price: number;
  }[];
};

const dataFile = path.join(process.cwd(), "data", "inquiries.json");
const tmpFile = "/tmp/traveling-tea-party-inquiries.json";

function isWritableError(error: unknown) {
  if (!error || typeof error !== "object" || !("code" in error)) return false;
  const code = String((error as { code?: string }).code);
  return code === "EROFS" || code === "EACCES" || code === "EPERM";
}

async function readList(file: string): Promise<Inquiry[]> {
  try {
    const raw = await readFile(file, "utf8");
    const parsed = JSON.parse(raw) as Inquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function appendInquiry(inquiry: Inquiry) {
  const tryWrite = async (file: string) => {
    await mkdir(path.dirname(file), { recursive: true });
    const current = await readList(file);
    current.push(inquiry);
    await writeFile(file, JSON.stringify(current, null, 2) + "\n", "utf8");
  };

  try {
    await tryWrite(dataFile);
    return dataFile;
  } catch (error) {
    if (!isWritableError(error)) throw error;
    await tryWrite(tmpFile);
    return tmpFile;
  }
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function requireFields(
  fields: Record<string, string>,
  keys: string[],
): string | null {
  for (const key of keys) {
    if (!fields[key]?.trim()) {
      return `Please include ${key.replace(/([A-Z])/g, " $1").toLowerCase()}.`;
    }
  }
  if (fields.email && !emailPattern.test(fields.email.trim())) {
    return "Please use a valid email address.";
  }
  return null;
}
