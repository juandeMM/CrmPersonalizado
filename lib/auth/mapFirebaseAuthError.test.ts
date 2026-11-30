import { mapFirebaseAuthError } from "./mapFirebaseAuthError";

test.each([
  ["auth/invalid-credential", "Email o contraseña incorrectos."],
  ["auth/email-already-in-use", "Ya existe una cuenta con ese email."],
  ["auth/weak-password", "La contraseña debe tener al menos 6 caracteres."],
  ["auth/something-unmapped", "No se pudo completar la operación. Inténtalo de nuevo."],
])("maps %s to a Spanish message", (code, expected) => {
  expect(mapFirebaseAuthError(code)).toBe(expected);
});
