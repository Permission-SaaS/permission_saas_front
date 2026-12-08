import { Button, FieldError, Input, Label, Textarea } from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { XCircleIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import {
  projectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";

// O limite de cargos é um inteiro de pelo menos 1: o campo não aceita sinal, expoente nem casa decimal.
const BLOCKED_NUMBER_KEYS = new Set(["-", "+", "e", "E", ".", ","]);

const handleMaxRolesKeyDown = (
  event: React.KeyboardEvent<HTMLInputElement>,
) => {
  if (BLOCKED_NUMBER_KEYS.has(event.key)) {
    event.preventDefault();
  }
};

interface Props {
  initialValues: ProjectFormInput;
  schema: typeof projectSchema;
  // O texto do aviso de cima quando algum campo tem erro: "Não foi possível criar o projeto."
  errorTitle: string;
  // A dica embaixo do limite, só na edição: "4 cargos em uso."
  maxRolesHint?: string;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ProjectFormValues) => void;
  onCancel: () => void;
}

// Só os campos e os botões: o título fica no sheet que embrulha o formulário (ProjectCreatePage e
// ProjectEditPage). No celular, os botões empilham; a partir do md, ficam no rodapé, à direita.
export function ProjectForm({
  initialValues,
  schema,
  errorTitle,
  maxRolesHint,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<ProjectFormInput, unknown, ProjectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialValues,
  });

  const hasErrors = isSubmitted && Object.keys(errors).length > 0;

  return (
    <form
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* O -mx-1 px-1 (e o py-1) dá folga para o anel de foco dos campos: um bloco com rolagem corta o que
          passa das bordas dele, e o anel fica 3 px para fora. */}
      <div className="-mx-1 flex-1 space-y-5 overflow-y-auto px-1 py-1">
        {hasErrors && (
          <div
            className="flex gap-3 rounded-xs bg-destructive-subtle p-4"
            role="alert"
          >
            <XCircleIcon
              className="mt-0.5 size-6 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-destructive">{errorTitle}</p>
              <p>Corrija os campos marcados e tente de novo.</p>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="projectName">Nome do projeto</Label>
          <Input
            id="projectName"
            placeholder="Ex.: Loja virtual"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectDescription">
            Descrição
            <span className="font-normal text-muted-foreground">
              (opcional)
            </span>
          </Label>
          <Textarea
            id="projectDescription"
            rows={4}
            aria-invalid={!!errors.description}
            {...register("description")}
          />
          <FieldError message={errors.description?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="projectMaxRoles">Limite de cargos</Label>
          <Input
            id="projectMaxRoles"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            onKeyDown={handleMaxRolesKeyDown}
            aria-invalid={!!errors.maxRoles}
            {...register("maxRoles")}
          />
          <FieldError message={errors.maxRoles?.message} />
          {maxRolesHint && !errors.maxRoles && (
            <p className="text-sm text-muted-foreground">{maxRolesHint}</p>
          )}
        </div>
      </div>

      <div className="-mx-4 mt-6 flex flex-col gap-2 px-4 md:flex-row-reverse md:border-t md:pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
