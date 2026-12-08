import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared";
import { SignOutIcon } from "@phosphor-icons/react";
import { useDispatch } from "react-redux";
import { loggedOut } from "../store/authSlice";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// A confirmação antes de sair (mockup 23). No bloco 4, sair também revoga a sessão na API.
export function LogoutDialog({ open, onOpenChange }: Props) {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(loggedOut());
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl">Sair da sua conta?</DialogTitle>
          <DialogDescription className="text-base">
            Você vai precisar entrar de novo para ver seus projetos.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 sm:flex-row-reverse">
          <Button variant="danger" onClick={handleLogout}>
            <SignOutIcon aria-hidden="true" />
            Sair
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
