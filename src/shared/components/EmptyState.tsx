import type { ReactNode } from "react";

type Tone = "primary" | "muted" | "destructive";

interface Props {
  icon: ReactNode;
  tone?: Tone;
  title: string;
  description: string;
  children?: ReactNode;
}

// O fundo do quadrado do ícone, por tom: dourado para convidar (lista vazia), cinza para o que não existe
// (404), vermelho-claro para o erro.
const TONE_CLASSES: Record<Tone, string> = {
  primary: "bg-secondary",
  muted: "bg-muted",
  destructive: "bg-destructive-subtle text-destructive",
};

// A tela "sem conteúdo" do mockup: o ícone num quadrado, o título, o texto e as ações embaixo.
export function EmptyState({
  icon,
  tone = "primary",
  title,
  description,
  children,
}: Props) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-12 text-center">
      <div
        className={`flex size-20 items-center justify-center rounded-xs [&_svg]:size-10 ${TONE_CLASSES[tone]}`}
      >
        {icon}
      </div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
      {children && <div className="flex w-full flex-col gap-2">{children}</div>}
    </div>
  );
}
