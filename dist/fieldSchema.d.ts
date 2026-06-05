import { z } from "zod";
/** Tipos de campo suportados no formulário dinâmico. */
export declare const fieldType: z.ZodEnum<{
    number: "number";
    text: "text";
    textarea: "textarea";
    cpf: "cpf";
    cnpj: "cnpj";
    cep: "cep";
    date: "date";
    currency: "currency";
    uf: "uf";
    select: "select";
}>;
/** Escopo do campo (livre — ex.: "comum" ou variantes do documento). */
export declare const fieldScope: z.ZodString;
export declare const fieldDef: z.ZodObject<{
    name: z.ZodString;
    label: z.ZodString;
    type: z.ZodEnum<{
        number: "number";
        text: "text";
        textarea: "textarea";
        cpf: "cpf";
        cnpj: "cnpj";
        cep: "cep";
        date: "date";
        currency: "currency";
        uf: "uf";
        select: "select";
    }>;
    required: z.ZodDefault<z.ZodBoolean>;
    scope: z.ZodDefault<z.ZodString>;
    help: z.ZodOptional<z.ZodString>;
    options: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const templateFieldSchema: z.ZodObject<{
    fields: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        label: z.ZodString;
        type: z.ZodEnum<{
            number: "number";
            text: "text";
            textarea: "textarea";
            cpf: "cpf";
            cnpj: "cnpj";
            cep: "cep";
            date: "date";
            currency: "currency";
            uf: "uf";
            select: "select";
        }>;
        required: z.ZodDefault<z.ZodBoolean>;
        scope: z.ZodDefault<z.ZodString>;
        help: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type FieldType = z.infer<typeof fieldType>;
export type FieldDef = z.infer<typeof fieldDef>;
export type TemplateFieldSchema = z.infer<typeof templateFieldSchema>;
