export interface StoredDocument { id: string; name: string; domain: string; sha256: string; }
const documents: StoredDocument[] = [
  { id: "doc_1", name: "Tana MRV plot list", domain: "carbon", sha256: "9c1e0a" },
  { id: "doc_2", name: "Garissa insurance schedule", domain: "finance", sha256: "a71b22" },
];
export class DocumentService { list() { return documents; } }
