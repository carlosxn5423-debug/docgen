# docgen

Motor de geração de documentos `.docx` a partir de templates com tags `{variavel}` (docxtemplater).
Puro e sem amarras: não conhece banco, storage, auth nem UI — só faz **template + dados → documento**.
Cada app cuida do resto.

## Instalar
```bash
npm i github:carlosxn5423-debug/docgen
```

## API
```ts
import { render, parseTags, validate, prepareTemplate, templateFieldSchema } from "docgen";

// preparar um .docx "marcado no Word" para virar template limpo
const template = prepareTemplate(docxBuffer, { replace: { XXXXX: "{razao_social}" } });

// descobrir os campos do template
const tags = parseTags(template); // ["razao_social", ...]

// validar os dados do formulário contra um schema
const schema = templateFieldSchema.parse({ fields: [{ name: "razao_social", label: "Razão social", type: "text", required: true }] });
const { ok, errors, data } = validate(schema, formData);

// gerar o documento
const docx = render(template, data); // Buffer .docx — o app salva/entrega
```

### Exportações
- `render(template, data)` → Buffer `.docx` preenchido (preserva timbre/formatação)
- `parseTags(template)` → `string[]` de tags
- `validate(schema, data)` → `{ ok, errors, data }`
- `prepareTemplate(docx, { replace? })` → remove realces + (opcional) literal→tag
- `stripHighlights` / `listHighlights` / `replaceLiterals`
- `templateFieldSchema`, `fieldDef`, `fieldType` (zod) + tipos

> Para PDF, assinatura, cifragem etc.: ficam no app que consome o motor.
