import { Response, NextFunction } from 'express';
import { ForbiddenError, AuthFailureError } from '../core/api-error';

export const requireRole = (allowedRoles: string[]) => {
  return (req: any, _res: Response, next: NextFunction) => {
    try {
      if (!req.user) throw new AuthFailureError('User not authenticated');

      const hasRole = req.user.roles.some((r: any) => allowedRoles.includes(r.code));
      if (!hasRole) throw new ForbiddenError('Insufficient permissions');

      next();
    } catch (error) {
      next(error);
    }
  };
};
