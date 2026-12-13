// Publication state of each success case. "proposal": draft kept in the code
// (copy in ./i18n, data in ./catalog) but not published — no page, no listing,
// no sitemap/llms.txt entry — until the client confirms the details.
// Pending information: docs/pending/casos-propuestas.md
export const caseStatus: Record<string, "published" | "proposal"> = {
  ireauto: "proposal",
  "ctr-mecanica": "proposal",
  braut: "proposal",
  "etiquetas-canarias": "proposal",
  "el-capricho": "published",
  "bombay-babu": "published",
  "el-puertito": "published",
};

export const isPublishedCase = (id: string) => caseStatus[id] === "published";
