import { demoBooks } from "./demoBooks";

const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
const storageKey = "folio.catalog.v1";

async function request(path, { method = "GET", data, signal } = {}) {
  const timeout = AbortSignal.timeout(10000);
  let response;
  try {
    response = await fetch(baseUrl + path, {
      method,
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      headers: data ? { "Content-Type": "application/json" } : undefined,
      body: data ? JSON.stringify(data) : undefined,
    });
  } catch {
    throw new Error("Could not reach the catalog. Try again.");
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload) {
    throw new Error(payload?.message || "The catalog returned an unexpected response.");
  }
  return payload;
}

function readBooks() {
  const stored = localStorage.getItem(storageKey);
  return stored ? JSON.parse(stored) : demoBooks;
}

function writeBooks(books) {
  localStorage.setItem(storageKey, JSON.stringify(books));
}

function findBook(books, id) {
  const book = books.find((item) => item._id === id);
  if (!book) throw new Error("Book not found.");
  return book;
}

function bookPath(id) {
  return `/books/${encodeURIComponent(id)}`;
}

export const isDemo = !baseUrl;

export const catalog = {
  async list(signal) {
    return isDemo ? readBooks() : (await request("/books", { signal })).data;
  },
  async get(id, signal) {
    return isDemo ? findBook(readBooks(), id) : (await request(bookPath(id), { signal })).book;
  },
  async create(fields) {
    if (!isDemo) return request("/books", { method: "POST", data: fields });
    const book = { ...fields, _id: globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) };
    writeBooks([book, ...readBooks()]);
    return book;
  },
  async update(id, fields) {
    if (!isDemo) return request(bookPath(id), { method: "PUT", data: fields });
    const books = readBooks();
    const book = findBook(books, id);
    writeBooks(books.map((item) => item === book ? { ...book, ...fields } : item));
  },
  async remove(id) {
    if (!isDemo) return request(bookPath(id), { method: "DELETE" });
    const books = readBooks();
    findBook(books, id);
    writeBooks(books.filter((book) => book._id !== id));
  },
};

export function errorMessage(error) {
  return error?.message || "Something went wrong. Try again.";
}
