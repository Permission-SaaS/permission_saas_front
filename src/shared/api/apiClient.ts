import axios, { isAxiosError, isCancel } from "axios";
import { HttpError } from "./HttpError";

interface ErrorResponse {
  status: number;
  error: string;
  message: string;
  timestamp: string;
}

const API_PATH = "/api";

const TIMEOUT_MS = 5000;

// A instância única do Axios. Todo pedido vai para /api, que o proxy do Vite (em desenvolvimento) e o
// nginx (no container) repassam para a API, e desiste em 5 s: sem o timeout, uma API que aceita a
// conexão e não responde deixaria a tela carregando para sempre.
export const apiClient = axios.create({
  baseURL: API_PATH,
  timeout: TIMEOUT_MS,
});

// Toda falha vira um HttpError, para as telas tratarem um tipo só, com o tipo da falha (kind) e o
// status. É aqui que o refresh do JWT vai entrar, no bloco 4.
apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toHttpError(error)),
);

const toHttpError = (error: unknown): HttpError => {
  if (isCancel(error)) {
    return new HttpError("abort", "Request aborted");
  }

  if (!isAxiosError(error)) {
    return new HttpError("network", "Network error");
  }

  // O Axios marca o timeout com ECONNABORTED (ou ETIMEDOUT, conforme a configuração).
  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return new HttpError("timeout", "Request timed out");
  }

  if (error.response) {
    const body = error.response.data as Partial<ErrorResponse> | undefined;
    const message =
      body?.message ?? `Request failed with status ${error.response.status}`;

    return new HttpError("http", message, error.response.status);
  }

  return new HttpError("network", "Network error");
};
