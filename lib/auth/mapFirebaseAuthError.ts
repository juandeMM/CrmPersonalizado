const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
};

const DEFAULT_MESSAGE = "No se pudo completar la operación. Inténtalo de nuevo.";

export function mapFirebaseAuthError(code: string): string {
  return MESSAGES[code] ?? DEFAULT_MESSAGE;
}
