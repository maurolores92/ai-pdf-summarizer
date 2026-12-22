import { APICallError, RetryError } from 'ai';
import { describe, expect, it } from 'vitest';
import { toUserMessage } from './errors';

const apiError = (statusCode: number) =>
  new APICallError({
    message: 'secret detail',
    url: '',
    requestBodyValues: {},
    statusCode,
  });

describe('toUserMessage', () => {
  it('explains known provider errors', () => {
    expect(toUserMessage(apiError(401))).toContain('GROQ_API_KEY');
  });

  it('unwraps retried errors', () => {
    const error = new RetryError({
      message: 'retried',
      reason: 'maxRetriesExceeded',
      errors: [apiError(429)],
    });
    expect(toUserMessage(error)).toContain('límite de uso');
  });

  it('never leaks unknown error details', () => {
    expect(toUserMessage(new Error('secret detail'))).not.toContain('secret');
  });
});
