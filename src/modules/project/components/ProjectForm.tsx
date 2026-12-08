import { Button, Input, Label, Textarea } from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  projectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";

interface Props {
  initialValues: ProjectFormInput;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ProjectFormValues) => void;
  onCancel: () => void;
  schema: typeof projectSchema;
}

// Só os campos: o título fica no sheet que embrulha o formulário (ProjectCreatePage e ProjectEditPage).
export function ProjectForm({
  initialValues,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
  schema,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormInput, unknown, ProjectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialValues,
  });

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="space-y-2">
        <Label htmlFor="projectName">Nome do projeto</Label>
        <Input
          id="projectName"
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="projectDescription">
          Descrição
          <span className="font-normal text-muted-foreground">(opcional)</span>
        </Label>
        <Textarea
          id="projectDescription"
          rows={4}
          aria-invalid={!!errors.description}
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="projectMaxRoles">Limite de cargos</Label>
        <Input
          id="projectMaxRoles"
          type="number"
          inputMode="numeric"
          className="max-w-40"
          aria-invalid={!!errors.maxRoles}
          {...register("maxRoles")}
        />
        {errors.maxRoles && (
          <p className="text-sm text-destructive">{errors.maxRoles.message}</p>
        )}
      </div>

      <div className="space-y-2 pt-2">
        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="lg"
          className="w-full"
          onClick={onCancel}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
