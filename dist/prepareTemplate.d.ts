/** Remove TODOS os realces (`<w:highlight>`) do documento — ex.: o amarelo de marcação. */
export declare function stripHighlights(buffer: Buffer | Uint8Array): Buffer;
/** Lista os trechos REALÇADOS do documento — ajuda a saber o que virar tag. */
export declare function listHighlights(buffer: Buffer | Uint8Array): string[];
/** Substitui textos literais por tags (ex.: `{ "XXXXX": "{razao_social}" }`). */
export declare function replaceLiterals(buffer: Buffer | Uint8Array, map: Record<string, string>): Buffer;
export interface PrepareOptions {
    /** Mapa de literal → tag (ex.: marcações tipo `XXXXX` → `{tag}`). */
    replace?: Record<string, string>;
}
/**
 * Prepara um `.docx` "marcado no Word" para virar template limpo:
 * remove realces e (opcional) converte literais em tags `{...}`.
 */
export declare function prepareTemplate(buffer: Buffer | Uint8Array, options?: PrepareOptions): Buffer;
