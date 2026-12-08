import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared";
import { SignOutIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../store/authSlice";
import { LogoutDialog } from "./LogoutDialog";
import { UserAvatar } from "./UserAvatar";

// O menu da conta no desktop (mockup 30): as iniciais abrem o nome, o e-mail e o Sair.
export function AccountMenu() {
  const currentUser = useSelector(selectCurrentUser);

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="rounded-full focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          aria-label={`Conta de ${currentUser?.name ?? ""}`}
        >
          <UserAvatar name={currentUser?.name} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-72">
          <DropdownMenuLabel className="space-y-0.5 px-3 py-2 font-normal">
            <p className="text-base text-foreground">{currentUser?.name}</p>
            <p className="text-sm text-muted-foreground">
              {currentUser?.email}
            </p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="destructive"
            className="px-3 py-2 text-base"
            onSelect={() => setIsLogoutOpen(true)}
          >
            <SignOutIcon aria-hidden="true" />
            Sair
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <LogoutDialog open={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
    </>
  );
}
