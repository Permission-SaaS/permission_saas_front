import { z } from "zod";

const NAME_MAX_LENGTH = 120;

const DESCRIPTION_MAX_LENGTH = 500;

const MIN_ROLES = 1;

// As mesmas regras da API (CreateProjectRequest e UpdateProjectRequest), com as mensagens na voz da marca.
export const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Informe o nome do projeto.")
    .max(NAME_MAX_LENGTH, `O nome pode ter até ${NAME_MAX_LENGTH} caracteres.`),
  // A descrição vazia vira undefined: a request não manda o campo.
  description: z
    .string()
    .trim()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `A descrição pode ter até ${DESCRIPTION_MAX_LENGTH} caracteres.`,
    )
    .transform((description) => (description === "" ? undefined : description)),
  // O campo entrega texto. O vazio é conferido antes da conversão: o z.coerce.number() sozinho
  // transformaria "" em 0 e mostraria a mensagem do mínimo no lugar de "Informe...".
  maxRoles: z
    .string()
    .trim()
    .min(1, "Informe o máximo de cargos.")
    .pipe(
      z.coerce
        .number<string>("O máximo de cargos precisa ser um número.")
        .int("O máximo de cargos precisa ser um número inteiro.")
        .min(
          MIN_ROLES,
          `O máximo de cargos precisa ser pelo menos ${MIN_ROLES}.`,
        ),
    ),
});

// O que os campos guardam (texto) e o que o envio recebe (já convertido).
export type ProjectFormInput = z.input<typeof projectSchema>;
export type ProjectFormValues = z.output<typeof projectSchema>;

// Na edição, a descrição que já existia não pode ser apagada: o PUT da API ignora o campo vazio e
// manteria o texto antigo sem avisar. Como a regra depende do projeto carregado, o schema da edição
// é montado a partir dele.
export const editProjectSchema = (hadDescription: boolean) =>
  projectSchema.refine(
    (values) => !hadDescription || values.description !== undefined,
    {
      error: "A descrição não pode ser apagada. Escreva um novo texto.",
      path: ["description"],
    },
  );
