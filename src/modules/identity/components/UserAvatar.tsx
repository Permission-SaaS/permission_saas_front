interface Props {
  name?: string;
  size?: "md" | "lg";
}

const SIZE_CLASSES = {
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
};

// "Usuário Demo" vira "UD".
const initialsOf = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

// O círculo dourado com as iniciais (mockups 22 e 30).
export function UserAvatar({ name, size = "md" }: Props) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-secondary font-semibold ${SIZE_CLASSES[size]}`}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );
}
