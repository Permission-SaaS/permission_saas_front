import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  FieldError,
  Input,
  Label,
} from "@/shared";
import { TrashIcon } from "@phosphor-icons/react";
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

// No celular, os botões empilham, com o de excluir em cima; a partir do sm, ficam lado a lado à direita,
// com o Cancelar à esquerda (mockups 17 e 34).
const ACTIONS = "flex flex-col gap-2 sm:flex-row-reverse";

// Cada parte com artigo, como no mockup: "Os 4 cargos", "a rota", "as 18 concessões".
const countOf = (count: number, singular: string, plural: string) =>
  count === 1 ? singular : plural.replace("#", String(count));

// "Os 4 cargos, as 8 rotas e as 18 concessões dele também são excluídos." Some quando o projeto está
// vazio. O particípio concorda com o que é excluído: "excluídos" se há cargo (masculino), "excluídas" se
// só há rotas e concessões; no singular, "excluído" ou "excluída".
const describeContents = (project: Project) => {
  const grants = project.roles.reduce(
    (total, role) =>
      total + role.permissions.filter((permission) => permission.active).length,
    0,
  );

  const parts = [
    project.roles.length > 0 && {
      text: countOf(project.roles.length, "o cargo", "os # cargos"),
      masculine: true,
      count: project.roles.length,
    },
    project.routes.length > 0 && {
      text: countOf(project.routes.length, "a rota", "as # rotas"),
      masculine: false,
      count: project.routes.length,
    },
    grants > 0 && {
      text: countOf(grants, "a concessão", "as # concessões"),
      masculine: false,
      count: grants,
    },
  ].filter((part) => part !== false);

  if (parts.length === 0) {
    return "";
  }

  const texts = parts.map((part) => part.text);
  const list =
    texts.length === 1
      ? texts[0]
      : `${texts.slice(0, -1).join(", ")} e ${texts.at(-1)}`;

  const isSingular = parts.length === 1 && parts[0].count === 1;
  const isMasculine = parts.some((part) => part.masculine);
  const participle = `excluíd${isMasculine ? "o" : "a"}${isSingular ? "" : "s"}`;
  const verb = isSingular ? "é" : "são";

  return `${list.charAt(0).toUpperCase()}${list.slice(1)} dele também ${verb} ${participle}. `;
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
      <DialogContent>
        {step === "warning" ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl wrap-anywhere">
                Excluir o projeto {project.name}?
              </DialogTitle>
              <DialogDescription className="text-base wrap-anywhere">
                {describeContents(project)}Isso não pode ser desfeito.
              </DialogDescription>
            </DialogHeader>
            <div className={ACTIONS}>
              <Button variant="danger" onClick={() => setStep("confirmName")}>
                <TrashIcon aria-hidden="true" />
                Excluir projeto
              </Button>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancelar
              </Button>
            </div>
          </>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <DialogHeader>
              <DialogTitle className="text-xl wrap-anywhere">
                Confirme a exclusão
              </DialogTitle>
              <DialogDescription className="text-base wrap-anywhere">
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
                <FieldError
                  message={`O nome não confere. Digite ${project.name}, exatamente como aparece acima.`}
                />
              )}
            </div>

            <div className={ACTIONS}>
              <Button
                type="submit"
                variant="danger"
                disabled={!isNameConfirmed || isDeleting}
              >
                <TrashIcon aria-hidden="true" />
                {isDeleting ? "Excluindo..." : "Excluir projeto"}
              </Button>
              <Button
                type="button"
                variant="outline"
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
