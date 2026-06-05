const onlyDigits = (s) => s.replace(/\D/g, "");
/**
 * Valida os dados do formulário contra o fieldSchema (puro, sem I/O).
 * Mensagens genéricas — não ecoam o valor (sem PII em erro).
 */
export function validate(schema, raw) {
    const errors = {};
    const data = {};
    for (const f of schema.fields) {
        const value = (raw[f.name] ?? "").toString().trim();
        if (f.required && !value) {
            errors[f.name] = "Campo obrigatório.";
        }
        else if (value) {
            if (f.type === "cpf" && onlyDigits(value).length !== 11)
                errors[f.name] = "CPF inválido.";
            if (f.type === "cnpj" && onlyDigits(value).length !== 14)
                errors[f.name] = "CNPJ inválido.";
            if (f.type === "cep" && onlyDigits(value).length !== 8)
                errors[f.name] = "CEP inválido.";
        }
        data[f.name] = value;
    }
    return { ok: Object.keys(errors).length === 0, errors, data };
}
