import PizZip from "pizzip";

const DOC_PARTS = /word\/(document|header\d*|footer\d*)\.xml/;

/**
 * Lista as tags `{variavel}` presentes no template (corpo + cabeçalho + rodapé).
 * Útil para derivar o schema de campos e checar se todo campo do formulário tem destino.
 * Detecta tags mesmo que o Word as tenha fragmentado em runs (lê o texto concatenado).
 */
export function parseTags(templateBuffer: Buffer | Uint8Array): string[] {
  const zip = new PizZip(templateBuffer);
  let text = "";
  zip.file(DOC_PARTS).forEach((f) => {
    text += f.asText().replace(/<[^>]+>/g, "");
  });
  const tags = new Set<string>();
  for (const m of text.matchAll(/\{([a-zA-Z0-9_]+)\}/g)) tags.add(m[1]);
  return [...tags];
}
