import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignIn, WarningCircle } from "@phosphor-icons/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { loginSchema, type LoginValues } from "../schema";
import { loggedIn } from "../store/authSlice";
import type { User } from "../types";

const DEMO_USER: User = {
  name: "Usuário Demo",
  email: "demo@example.com",
};

const DEMO_USER_PASSWORD = "demo@123";

// O login ainda é simulado no front: o bloco 4 troca esta conferência pela chamada à API.
const isDemoUser = (values: LoginValues) => {
  return (
    values.email.toLowerCase() === DEMO_USER.email &&
    values.password === DEMO_USER_PASSWORD
  );
};

export function LoginForm() {
  const dispatch = useDispatch();

  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginValues) => {
    if (!isDemoUser(values)) {
      setLoginError("E-mail ou senha incorretos.");
      return;
    }

    setLoginError(null);
    dispatch(loggedIn({ name: DEMO_USER.name, email: DEMO_USER.email }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Entrar</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <p className="rounded-xs bg-info-subtle px-3 py-2 text-sm text-info">
            Login de demonstração: <strong>{DEMO_USER.email}</strong> e a senha{" "}
            <strong>{DEMO_USER_PASSWORD}</strong>.
          </p>

          <div className="space-y-2">
            <Label htmlFor="loginEmail">E-mail</Label>
            <Input
              id="loginEmail"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="loginPassword">Senha</Label>
            <Input
              id="loginPassword"
              type="password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          {loginError && (
            <Alert variant="destructive">
              <WarningCircle aria-hidden="true" />
              <AlertDescription>{loginError}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full">
            <SignIn weight="bold" aria-hidden="true" />
            Entrar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
