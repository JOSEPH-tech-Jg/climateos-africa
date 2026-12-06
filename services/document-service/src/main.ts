import { serve } from "@climateos/server-kit";
import { DocumentService } from "./document.service";
import { VaultService } from "./vault.service";
const documents = new DocumentService();
const vault = new VaultService();
serve("document-service", Number(process.env.PORT ?? 8009), {
  "GET /documents": () => documents.list(),
  "POST /documents": ({ body }) => {
    const input = body as { name?: string; contents?: string };
    return vault.seal(input.name ?? "untitled", input.contents ?? "");
  },
});
