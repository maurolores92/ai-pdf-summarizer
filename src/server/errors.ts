import { APICallError, RetryError } from 'ai';

const MESSAGES_BY_STATUS: Record<number, string> = {
  401: 'Groq rechazó la clave. Revisa el valor de GROQ_API_KEY.',
  404: 'El modelo configurado ya no está disponible en Groq. Cambia GROQ_MODEL.',
  413: 'El documento es demasiado largo para el límite de tu cuenta de Groq.',
  429: 'Se alcanzó el límite de uso de Groq. Espera un minuto y vuelve a intentarlo.',
};

const DEFAULT_MESSAGE = 'La IA no pudo responder. Vuelve a intentarlo.';

/** Maps provider failures to a message that is safe and useful to show. */
export function toUserMessage(error: unknown): string {
  const cause = RetryError.isInstance(error) ? error.lastError : error;
  const status = APICallError.isInstance(cause) ? cause.statusCode : undefined;

  return (status && MESSAGES_BY_STATUS[status]) || DEFAULT_MESSAGE;
}
