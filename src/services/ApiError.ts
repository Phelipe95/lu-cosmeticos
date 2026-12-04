export type FieldErrors = Record<string, string>;

interface ProblemDetail {
  title?: string;
  detail?: string;
  errors?: FieldErrors;
}

const DEFAULT_MESSAGE = 'Não foi possível completar a operação. Tente novamente.';

export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldErrors;

  constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    const problem = await response.json().catch((): ProblemDetail => ({}));
    return new ApiError(response.status, problem.detail ?? problem.title ?? DEFAULT_MESSAGE, problem.errors);
  }

  get isUnauthorized(): boolean {
    return this.status === 401;
  }
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error && error.message ? error.message : DEFAULT_MESSAGE;
}
