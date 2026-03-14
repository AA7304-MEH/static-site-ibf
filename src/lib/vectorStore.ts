/**
 * Lightweight in-memory Vector Store using TF-IDF cosine similarity
 * No external dependencies needed — pure TypeScript
 */

interface Document {
  id: string;
  text: string;
  metadata: Record<string, unknown>;
  vector: Map<string, number>;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function buildTFVector(tokens: string[]): Map<string, number> {
  const freq = new Map<string, number>();
  for (const t of tokens) {
    freq.set(t, (freq.get(t) ?? 0) + 1);
  }
  // Normalize
  const total = tokens.length;
  const vector = new Map<string, number>();
  Array.from(freq.entries()).forEach(([term, count]) => {
    vector.set(term, count / total);
  });
  return vector;
}

function cosineSimilarity(
  a: Map<string, number>,
  b: Map<string, number>
): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  Array.from(a.entries()).forEach(([term, valA]) => {
    dot += valA * (b.get(term) ?? 0);
    normA += valA * valA;
  });
  Array.from(b.values()).forEach((valB) => {
    normB += valB * valB;
  });

  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export class VectorStore {
  private docs: Document[] = [];

  addDocument(
    text: string,
    metadata: Record<string, unknown> = {},
    id?: string
  ): void {
    const tokens = tokenize(text);
    const vector = buildTFVector(tokens);
    this.docs.push({
      id: id ?? `doc_${this.docs.length}`,
      text,
      metadata,
      vector,
    });
  }

  search(
    query: string,
    topK = 3
  ): { text: string; metadata: Record<string, unknown>; score: number }[] {
    const queryVector = buildTFVector(tokenize(query));

    const scored = this.docs.map((doc) => ({
      text: doc.text,
      metadata: doc.metadata,
      score: cosineSimilarity(queryVector, doc.vector),
    }));

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .filter((r) => r.score > 0);
  }

  clear(): void {
    this.docs = [];
  }

  get size(): number {
    return this.docs.length;
  }
}

/** Build a VectorStore from a founder or student profile object */
export function buildProfileVectorStore(
  profile: Record<string, unknown>
): VectorStore {
  const store = new VectorStore();

  for (const [key, value] of Object.entries(profile)) {
    if (!value) continue;
    const text = Array.isArray(value)
      ? `${key}: ${value.join(", ")}`
      : `${key}: ${String(value)}`;
    store.addDocument(text, { field: key });
  }

  // Add a combined summary chunk
  const summary = Object.entries(profile)
    .filter(([, v]) => Boolean(v))
    .map(([k, v]) =>
      Array.isArray(v) ? `${k}: ${v.join(", ")}` : `${k}: ${String(v)}`
    )
    .join(". ");
  store.addDocument(summary, { field: "summary" });

  return store;
}
