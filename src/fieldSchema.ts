import { z } from "zod";

/** Tipos de campo suportados no formulário dinâmico. */
export const fieldType = z.enum([
  "text",
  "textarea",
  "cpf",
  "cnpj",
  "cep",
  "date",
  "currency",
  "uf",
  "number",
  "select",
]);

/** Escopo do campo (livre — ex.: "comum" ou variantes do documento). */
export const fieldScope = z.string();

export const fieldDef = z.object({
  name: z.string().min(1), // = tag {name} no template
  label: z.string().min(1),
  type: fieldType,
  required: z.boolean().default(false),
  scope: fieldScope.default("comum"),
  help: z.string().optional(),
  options: z.array(z.string()).optional(), // para type=select
});

export const templateFieldSchema = z.object({
  fields: z.array(fieldDef).min(1),
});

export type FieldType = z.infer<typeof fieldType>;
export type FieldDef = z.infer<typeof fieldDef>;
export type TemplateFieldSchema = z.infer<typeof templateFieldSchema>;
