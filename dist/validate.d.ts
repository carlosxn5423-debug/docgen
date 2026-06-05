import type { TemplateFieldSchema } from "./fieldSchema.js";
export interface ValidationResult {
    ok: boolean;
    errors: Record<string, string>;
    data: Record<string, string>;
}
/**
 * Valida os dados do formulário contra o fieldSchema (puro, sem I/O).
 * Mensagens genéricas — não ecoam o valor (sem PII em erro).
 */
export declare function validate(schema: TemplateFieldSchema, raw: Record<string, string>): ValidationResult;
