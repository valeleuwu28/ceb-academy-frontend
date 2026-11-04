import { DomainError } from "./DomainError";

export class AuthError extends DomainError {
  constructor(message = "Credenciales inválidas") {
    super(message);
    this.name = "AuthError";
  }
}
