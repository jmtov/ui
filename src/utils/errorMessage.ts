// Mensaje legible de lo que sea que haya tirado un fetch: un `Error`, un
// string o cualquier otra cosa (createResource guarda el valor tal cual llegó).
export const errorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : String(err);
