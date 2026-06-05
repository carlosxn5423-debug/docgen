/**
 * Preenche um template .docx (com tags `{variavel}`) e devolve o documento gerado.
 * Preserva 100% da formatação do template (cabeçalho, rodapé, fontes, timbre).
 * Tags sem valor viram string vazia (não quebram a geração).
 */
export declare function render(templateBuffer: Buffer | Uint8Array, data: Record<string, unknown>): Buffer;
