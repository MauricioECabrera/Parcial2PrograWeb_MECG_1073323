import { readFile, writeFile, access } from "node:fs/promises";
import { constants as FS } from "node:fs";
import { randomUUID } from "node:crypto";
import { validate as validateUUID } from "uuid";

const DB_PATH = new URL("../data/libros_1000.json", import.meta.url);

async function ensureFile() {
  try {
    await access(DB_PATH, FS.R_OK | FS.W_OK);
  } catch {
    await writeFile(DB_PATH, "[]", "utf8");
  }
}

async function load() {
  await ensureFile();
  let raw;
  try {
    raw = await readFile(DB_PATH, "utf8");
  } catch (e) {
    const err = new Error("No se pudo leer");
    err.statusCode = 500;
    throw err;
  }

  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) {
      throw new Error("El archivo no contiene un JSON");
    }
    return data;
  } catch (e) {
    const err = new Error("Error en el json");
    err.statusCode = 500;
    throw err;
  }
}

async function save(data) {
  try {
    await writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    const err = new Error("No se pudo escribir el archivo de datos");
    err.statusCode = 500;
    throw err;
  }
}

export function isUUID(id) {
  return validateUUID(id);
}

export async function listLibros() {
  return load();
}

export async function getLibro(id) {
  const data = await load();
  return data.find(l => l.id === id) || null;
}

export async function createLibro(payload) {
  const data = await load();

  // Duplicado por title + year
  const exists = data.some(l =>
    (l.title || "").toLowerCase() === (payload.title || "").toLowerCase() &&
    (l.year ?? null) === (payload.year ?? null)
  );
  if (exists) {
    const err = new Error("Libro duplicado");
    err.statusCode = 409;
    throw err;
  }

  const nuevo = { id: randomUUID(), ...payload };
  data.push(nuevo);
  await save(data);
  return nuevo;
}

export async function deleteLibro(id) {
  const data = await load();
  const idx = data.findIndex(l => l.id === id);
  if (idx === -1) return false;
  data.splice(idx, 1);
  await save(data);
  return true;
}
