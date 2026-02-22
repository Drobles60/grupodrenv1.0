import fs from "fs";
import path from "path";
import type { ContactMessage, ContactFormData, ContactStatus } from "./contact-types";

const DATA_PATH = path.join(process.cwd(), "data", "contacts.json");

function ensureDataFile(): void {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, "[]", "utf-8");
  }
}

function readAll(): ContactMessage[] {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  try {
    return JSON.parse(raw) as ContactMessage[];
  } catch {
    return [];
  }
}

function writeAll(messages: ContactMessage[]): void {
  ensureDataFile();
  fs.writeFileSync(DATA_PATH, JSON.stringify(messages, null, 2), "utf-8");
}

export function getContacts(): ContactMessage[] {
  return readAll().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getContactById(id: string): ContactMessage | null {
  const contacts = readAll();
  return contacts.find((c) => c.id === id) ?? null;
}

export function createContact(data: ContactFormData): ContactMessage {
  const contacts = readAll();
  const newMessage: ContactMessage = {
    id: crypto.randomUUID(),
    ...data,
    estado: "nuevo",
    createdAt: new Date().toISOString(),
  };
  contacts.push(newMessage);
  writeAll(contacts);
  return newMessage;
}

export function updateContactStatus(
  id: string,
  estado: ContactStatus
): ContactMessage | null {
  const contacts = readAll();
  const index = contacts.findIndex((c) => c.id === id);
  if (index === -1) return null;
  contacts[index].estado = estado;
  writeAll(contacts);
  return contacts[index];
}

export function deleteContact(id: string): boolean {
  const contacts = readAll();
  const filtered = contacts.filter((c) => c.id !== id);
  if (filtered.length === contacts.length) return false;
  writeAll(filtered);
  return true;
}
