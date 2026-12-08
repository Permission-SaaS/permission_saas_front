import { Button, Card, CardContent } from "@/shared";
import { SignOut } from "@phosphor-icons/react";
import { useDispatch, useSelector } from "react-redux";
import { loggedOut, selectCurrentUser } from "../store/authSlice";

export function AccountPage() {
  const currentUser = useSelector(selectCurrentUser);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(loggedOut());
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-4 md:p-6">
      <h1 className="text-3xl font-semibold">Conta</h1>
      <Card>
        <CardContent className="space-y-1">
          <p className="font-semibold">{currentUser?.name}</p>
          <p className="text-sm text-muted-foreground">{currentUser?.email}</p>
        </CardContent>
      </Card>
      <Button
        variant="outline"
        className="w-full md:w-auto"
        onClick={handleLogout}
      >
        <SignOut aria-hidden="true" />
        Sair
      </Button>
    </div>
  );
}
