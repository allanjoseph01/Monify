import { Response, NextFunction } from 'express';
import { AiService } from '../services/ai.service';
import { ProtectedRequest } from '../types/app-requests';
import { SuccessResponse } from '../core/api-response';
import { BadRequestError } from '../core/api-error';

const service = new AiService();

export class AiController {
  async getAnomalies(req: ProtectedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const data = await service.getAnomalies(userId);
      new SuccessResponse('Anomaly detection completed', data).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getForecast(req: ProtectedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const data = await service.getForecast(userId);
      new SuccessResponse('Spending forecast generated', data).send(res);
    } catch (error) {
      next(error);
    }
  }

  async suggestCategory(req: ProtectedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const { description } = req.body;
      
      if (!description || typeof description !== 'string' || description.trim() === '') {
        throw new BadRequestError('Description is required');
      }
      
      const data = await service.suggestCategory(userId, description);
      new SuccessResponse('Category suggestions generated', data).send(res);
    } catch (error) {
      next(error);
    }
  }

  async getHealthScore(req: ProtectedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const data = await service.getHealthScore(userId);
      new SuccessResponse('Financial health score calculated', data).send(res);
    } catch (error) {
      next(error);
    }
  }
}
