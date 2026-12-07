import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  FIELD_ERROR_CLASSES,
  FIELD_LABEL_CLASSES,
  fieldClasses,
  LinkButton,
} from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  projectSchema,
  type ProjectFormInput,
  type ProjectFormValues,
} from "../schema";

interface Props {
  title: string;
  initialValues: ProjectFormInput;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ProjectFormValues) => void;
  cancelTo: string;
  schema: typeof projectSchema;
}

export function ProjectForm({
  title,
  initialValues,
  submitLabel,
  isSubmitting,
  onSubmit,
  cancelTo,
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
    <Card>
      <CardHeader>
        <h3>{title}</h3>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardBody>
          <div className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className={FIELD_LABEL_CLASSES} htmlFor="projectName">
                Nome do Projeto:
              </label>
              <input
                id="projectName"
                className={fieldClasses(!!errors.name)}
                {...register("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <span className={FIELD_ERROR_CLASSES}>
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label
                className={FIELD_LABEL_CLASSES}
                htmlFor="projectDescription"
              >
                Descrição:
              </label>
              <textarea
                className={`${fieldClasses(!!errors.description)} resize-y`}
                id="projectDescription"
                {...register("description")}
                rows={4}
                aria-invalid={!!errors.description}
              />
              {errors.description && (
                <span className={FIELD_ERROR_CLASSES}>
                  {errors.description.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className={FIELD_LABEL_CLASSES} htmlFor="projectMaxRoles">
                Máximo de cargos:
              </label>
              <input
                className={`${fieldClasses(!!errors.maxRoles)} max-w-40`}
                id="projectMaxRoles"
                type="number"
                {...register("maxRoles")}
                aria-invalid={!!errors.maxRoles}
              />
              {errors.maxRoles && (
                <span className={FIELD_ERROR_CLASSES}>
                  {errors.maxRoles.message}
                </span>
              )}
            </div>
          </div>
        </CardBody>

        <CardFooter>
          <LinkButton to={cancelTo}>Cancelar</LinkButton>
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {submitLabel}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
