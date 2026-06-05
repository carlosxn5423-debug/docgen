import PizZip from "pizzip";

const DOC_PARTS = /word\/(document|header\d*|footer\d*)\.xml/;
const ALL_XML = /word\/.*\.xml/;

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unescapeXml = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** Remove TODOS os realces (`<w:highlight>`) do documento — ex.: o amarelo de marcação. */
export function stripHighlights(buffer: Buffer | Uint8Array): Buffer {
  const zip = new PizZip(buffer);
  zip.file(ALL_XML).forEach((f) => {
    let xml = f.asText();
    xml = xml
      .replace(/<w:highlight\b[^>]*\/>/g, "")
      .replace(/<w:highlight\b[^>]*>[\s\S]*?<\/w:highlight>/g, "");
    zip.file(f.name, xml);
  });
  return zip.generate({ type: "nodebuffer" }) as Buffer;
}

/** Lista os trechos REALÇADOS do documento — ajuda a saber o que virar tag. */
export function listHighlights(buffer: Buffer | Uint8Array): string[] {
  const zip = new PizZip(buffer);
  const out: string[] = [];
  zip.file(DOC_PARTS).forEach((f) => {
    const xml = f.asText();
    for (const rm of xml.matchAll(/<w:r\b[^>]*>[\s\S]*?<\/w:r>/g)) {
      const run = rm[0];
      if (/<w:highlight\b[^>]*w:val="(?!none")/.test(run)) {
        const t = [...run.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((m) => m[1]).join("");
        if (t.trim()) out.push(unescapeXml(t.trim()));
      }
    }
  });
  return out;
}

/** Substitui textos literais por tags (ex.: `{ "XXXXX": "{razao_social}" }`). */
export function replaceLiterals(
  buffer: Buffer | Uint8Array,
  map: Record<string, string>,
): Buffer {
  const zip = new PizZip(buffer);
  zip.file(DOC_PARTS).forEach((f) => {
    let xml = f.asText();
    for (const [from, to] of Object.entries(map)) {
      xml = xml.split(escapeXml(from)).join(escapeXml(to));
    }
    zip.file(f.name, xml);
  });
  return zip.generate({ type: "nodebuffer" }) as Buffer;
}

export interface PrepareOptions {
  /** Mapa de literal → tag (ex.: marcações tipo `XXXXX` → `{tag}`). */
  replace?: Record<string, string>;
}

/**
 * Prepara um `.docx` "marcado no Word" para virar template limpo:
 * remove realces e (opcional) converte literais em tags `{...}`.
 */
export function prepareTemplate(
  buffer: Buffer | Uint8Array,
  options: PrepareOptions = {},
): Buffer {
  let out = stripHighlights(buffer);
  if (options.replace) out = replaceLiterals(out, options.replace);
  return out;
}
