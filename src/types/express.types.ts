import type { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export interface TypedRequestBody<T> extends Request {
  body: T;
}

// Note: Typing query directly on the interface causes a conflict with Express's ParsedQs.
// Cast req.query via `req.query as unknown as T` in controllers/services instead.
export type TypedQuery<T> = T;

export interface TypedRequest<TBody> extends Request {
  body: TBody;
}
