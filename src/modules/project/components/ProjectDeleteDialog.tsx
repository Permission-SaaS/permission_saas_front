import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
} from "@/shared";
import { Trash, XCircle } from "@phosphor-icons/react";
import { useState } from "react";
import type { Project } from "../types";

interface Props {
  project: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

type Step = "warning" | "confirmName";

// No celular, o diálogo encosta embaixo, como no mockup; a partir do sm, fica no centro.
const BOTTOM_ON_PHONE =
  "max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-w-full max-sm:translate-x-0 max-sm:translate-y-0";

const DANGER_BUTTON =
  "w-full bg-destructive text-destructive-foreground hover:bg-destructive/90";

const plural = (count: number, singular: string, pluralForm: string) =>
  `${count} ${count === 1 ? singular : pluralForm}`;

// "Também são excluídos: 4 cargos, 8 rotas e 18 concessões." Some quando o projeto está vazio.
const describeContents = (project: Project) => {
  const grants = project.roles.reduce(
    (total, role) =>
      total + role.permissions.filter((permission) => permission.active).length,
    0,
  );

  const parts = [
    project.roles.length > 0 && plural(project.roles.length, "cargo", "cargos"),
    project.routes.length > 0 && plural(project.routes.length, "rota", "rotas"),
    grants > 0 && plural(grants, "concessão", "concessões"),
  ].filter((part): part is string => Boolean(part));

  if (parts.length === 0) {
    return "";
  }

  const list =
    parts.length === 1
      ? parts[0]
      : `${parts.slice(0, -1).join(", ")} e ${parts.at(-1)}`;

  return `Também são excluídos: ${list}. `;
};

// A exclusão em dois passos (decidida em 17/11): o aviso do que é excluído e, depois, digitar o nome.
export function ProjectDeleteDialog({
  project,
  open,
  onOpenChange,
  onConfirm,
  isDeleting,
}: Props) {
  const [step, setStep] = useState<Step>("warning");
  const [typedName, setTypedName] = useState("");

  const isNameConfirmed = typedName === project.name;

  // O erro só aparece quando o texto deixa de bater com o começo do nome: "Loja vir" não acusa nada,
  // e "Loja V" acusa. O botão continua dependendo do nome exato.
  const hasNameError = typedName !== "" && !project.name.startsWith(typedName);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setStep("warning");
      setTypedName("");
    }

    onOpenChange(nextOpen);
  };

  const handleTypedNameChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setTypedName(event.target.value);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isNameConfirmed) {
      onConfirm();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className={BOTTOM_ON_PHONE}>
        {step === "warning" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl">
                Excluir o projeto {project.name}?
              </DialogTitle>
              <DialogDescription className="text-base">
                {describeContents(project)}Isso não pode ser desfeito.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Button
                size="lg"
                className={DANGER_BUTTON}
                onClick={() => setStep("confirmName")}
              >
                <Trash aria-hidden="true" />
                Excluir projeto
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full"
                onClick={() => handleOpenChange(false)}
              >
                Cancelar
              </Button>
            </div>
          </>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <DialogHeader>
              <DialogTitle className="text-xl">Confirme a exclusão</DialogTitle>
              <DialogDescription className="text-base">
                Para excluir, digite o nome do projeto:{" "}
                <strong className="text-foreground">{project.name}</strong>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-2">
              <Label htmlFor="confirmProjectName">Nome do projeto</Label>
              <Input
                id="confirmProjectName"
                value={typedName}
                onChange={handleTypedNameChange}
                autoComplete="off"
                aria-invalid={hasNameError}
              />
              {hasNameError && (
                <p className="flex gap-1.5 text-sm text-destructive">
                  <XCircle className="mt-0.5 shrink-0" aria-hidden="true" />O
                  nome não confere. Digite {project.name}, exatamente como
                  aparece acima.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Button
                type="submit"
                size="lg"
                className={DANGER_BUTTON}
                disabled={!isNameConfirmed || isDeleting}
              >
                <Trash aria-hidden="true" />
                {isDeleting ? "Excluindo..." : "Excluir projeto"}
              </Button>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="w-full"
                onClick={() => handleOpenChange(false)}
                disabled={isDeleting}
              >
                Cancelar
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
