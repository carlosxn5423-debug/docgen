/**
 * Lista as tags `{variavel}` presentes no template (corpo + cabeçalho + rodapé).
 * Útil para derivar o schema de campos e checar se todo campo do formulário tem destino.
 * Detecta tags mesmo que o Word as tenha fragmentado em runs (lê o texto concatenado).
 */
export declare function parseTags(templateBuffer: Buffer | Uint8Array): string[];
