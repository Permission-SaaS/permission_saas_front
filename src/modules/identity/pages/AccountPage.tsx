import { Button, Card, CardContent } from "@/shared";
import { SignOutIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { LogoutDialog } from "../components/LogoutDialog";
import { UserAvatar } from "../components/UserAvatar";
import { selectCurrentUser } from "../store/authSlice";

// A conta no celular (mockup 22). O "Cliente desde" entra no bloco 4, quando o /auth/me trouxer a data.
export function AccountPage() {
  const currentUser = useSelector(selectCurrentUser);

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <div className="mx-auto max-w-2xl space-y-5 p-4 md:p-6">
      <h1 className="text-3xl font-semibold">Conta</h1>
      <Card>
        <CardContent className="flex items-center gap-4">
          <UserAvatar name={currentUser?.name} size="lg" />
          <div className="min-w-0">
            <p className="truncate text-lg">{currentUser?.name}</p>
            <p className="truncate text-muted-foreground">
              {currentUser?.email}
            </p>
          </div>
        </CardContent>
      </Card>
      <div className="space-y-2">
        <Button
          variant="danger-outline"
          className="w-full"
          onClick={() => setIsLogoutOpen(true)}
        >
          <SignOutIcon aria-hidden="true" />
          Sair
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Ao sair, a sessão deste aparelho é encerrada.
        </p>
      </div>
      <LogoutDialog open={isLogoutOpen} onOpenChange={setIsLogoutOpen} />
    </div>
  );
}
