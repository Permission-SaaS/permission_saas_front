import type { HttpMethod } from "../types";

interface Props {
  method: HttpMethod;
}

// As cores de cada método vêm do branding (tokens method-*): o Tailwind só gera as classes que aparecem
// escritas por inteiro, por isso a tabela, e não uma classe montada com o nome do método.
const METHOD_CLASSES: Record<HttpMethod, string> = {
  GET: "bg-method-get-subtle text-method-get",
  POST: "bg-method-post-subtle text-method-post",
  PUT: "bg-method-put-subtle text-method-put",
  PATCH: "bg-method-patch-subtle text-method-patch",
  DELETE: "bg-method-delete-subtle text-method-delete",
};

export function HttpMethodBadge({ method }: Props) {
  return (
    <span
      className={`inline-flex w-16 shrink-0 justify-center rounded-xs py-0.5 font-mono text-xs font-semibold ${METHOD_CLASSES[method]}`}
    >
      {method}
    </span>
  );
}
