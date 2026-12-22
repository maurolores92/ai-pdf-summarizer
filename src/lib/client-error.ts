/** The API replies with readable messages; only network failures need translating. */
export function toClientMessage(error: Error): string {
  return error instanceof TypeError
    ? 'No hay conexión con el servidor. Revisa tu red y vuelve a intentarlo.'
    : error.message;
}
