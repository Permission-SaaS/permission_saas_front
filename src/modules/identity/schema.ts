import { z } from "zod";

// As regras do formulário de login, com as mensagens na voz da marca.
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe o e-mail.")
    .pipe(z.email("Informe um e-mail válido.")),
  password: z.string().min(1, "Informe a senha."),
});

export type LoginValues = z.infer<typeof loginSchema>;
