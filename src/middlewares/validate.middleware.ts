import type { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { BadRequestError } from '../errors/AppError';

type ValidationTarget = 'body' | 'query' | 'params';

/**
 * Zod schema validation middleware factory.
 * Usage: router.post('/', validate(createUserSchema), userController.create)
 */
export const validate =
  <T>(schema: ZodSchema<T>, target: ValidationTarget = 'body') =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      throw result.error;
    }

    // Assign parsed (and coerced) data back to the request
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any)[target] = result.data;
    next();
  };

/**
 * Validate multiple targets at once (body + query, etc.)
 */
export const validateMulti =
  (schemas: Partial<Record<ValidationTarget, ZodSchema>>) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    for (const [target, schema] of Object.entries(schemas) as [ValidationTarget, ZodSchema][]) {
      const result = schema.safeParse(req[target]);
      if (!result.success) {
        throw result.error;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (req as any)[target] = result.data;
    }
    next();
  };

/**
 * Validate route params (id, slug, etc.)
 */
export const validateParams =
  <T>(schema: ZodSchema<T>) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      throw new BadRequestError(`Invalid route parameters: ${result.error.message}`);
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any).params = result.data;
  next();
  };
