import { describe, it, expect } from "vitest";
import PizZip from "pizzip";
import {
  render,
  parseTags,
  prepareTemplate,
  stripHighlights,
  listHighlights,
  validate,
  templateFieldSchema,
} from "../src/index.js";

const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';

function par(text: string, highlight = false): string {
  const rpr = highlight ? '<w:rPr><w:highlight w:val="yellow"/></w:rPr>' : "";
  return `<w:p><w:r>${rpr}<w:t xml:space="preserve">${text}</w:t></w:r></w:p>`;
}

function makeDocx(body: string, header?: string): Buffer {
  const zip = new PizZip();
  const ct = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>${header ? '<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>' : ""}</Types>`;
  zip.file("[Content_Types].xml", ct);
  zip
    .folder("_rels")!
    .file(
      ".rels",
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
    );
  const w = zip.folder("word")!;
  w.file("document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${body}</w:body></w:document>`);
  if (header) w.file("header1.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:hdr ${NS}>${header}</w:hdr>`);
  return zip.generate({ type: "nodebuffer" }) as Buffer;
}

const textOf = (buf: Buffer) =>
  new PizZip(buf).file("word/document.xml")!.asText().replace(/<[^>]+>/g, "");

describe("render", () => {
  it("preenche tags e remove placeholders", () => {
    const out = render(makeDocx(par("Olá {nome}, CPF {cpf}.")), { nome: "MUNDO", cpf: "000" });
    const t = textOf(out);
    expect(t).toContain("MUNDO");
    expect(t).not.toContain("{nome}");
  });
  it("tag sem valor vira vazio", () => {
    const out = render(makeDocx(par("X{ausente}Y")), {});
    expect(textOf(out)).toContain("XY");
  });
});

describe("parseTags", () => {
  it("lista tags do corpo e do cabeçalho", () => {
    const tags = parseTags(makeDocx(par("{a} {b}"), par("{cab}")));
    expect(tags.sort()).toEqual(["a", "b", "cab"]);
  });
});

describe("prepareTemplate / highlights", () => {
  it("stripHighlights remove o realce", () => {
    const buf = makeDocx(par("Art. 86", true));
    expect(new PizZip(buf).file("word/document.xml")!.asText()).toContain("<w:highlight");
    const clean = stripHighlights(buf);
    expect(new PizZip(clean).file("word/document.xml")!.asText()).not.toContain("<w:highlight");
  });
  it("listHighlights devolve o texto realçado", () => {
    expect(listHighlights(makeDocx(par("destacado", true)))).toContain("destacado");
  });
  it("replace converte literal em tag e renderiza", () => {
    const tpl = prepareTemplate(makeDocx(par("Nome: XXXXX")), { replace: { XXXXX: "{nome}" } });
    expect(parseTags(tpl)).toContain("nome");
    expect(textOf(render(tpl, { nome: "João" }))).toContain("João");
  });
});

describe("validate", () => {
  const schema = templateFieldSchema.parse({
    fields: [
      { name: "nome", label: "Nome", type: "text", required: true },
      { name: "cpf", label: "CPF", type: "cpf", required: true },
    ],
  });
  it("falha em obrigatório vazio e cpf inválido", () => {
    expect(validate(schema, { nome: "", cpf: "123" }).ok).toBe(false);
  });
  it("passa com dados válidos e faz trim", () => {
    const r = validate(schema, { nome: "  Ana  ", cpf: "123.456.789-01" });
    expect(r.ok).toBe(true);
    expect(r.data.nome).toBe("Ana");
  });
});
