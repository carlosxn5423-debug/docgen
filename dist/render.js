import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
/**
 * Preenche um template .docx (com tags `{variavel}`) e devolve o documento gerado.
 * Preserva 100% da formatação do template (cabeçalho, rodapé, fontes, timbre).
 * Tags sem valor viram string vazia (não quebram a geração).
 */
export function render(templateBuffer, data) {
    const zip = new PizZip(templateBuffer);
    const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
        nullGetter: () => "",
    });
    doc.render(data);
    return doc.getZip().generate({ type: "nodebuffer", compression: "DEFLATE" });
}
