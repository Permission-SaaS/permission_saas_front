import { useSyncExternalStore } from "react";

// Diz se a media query bate agora e redesenha quando ela muda (ex.: a janela passa do breakpoint).
// O useSyncExternalStore assina o evento "change" do matchMedia e lê o valor atual a cada mudança.
export const useMediaQuery = (query: string): boolean => {
  const subscribe = (onChange: () => void) => {
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener("change", onChange);

    return () => mediaQuery.removeEventListener("change", onChange);
  };

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
};
