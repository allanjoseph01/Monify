import { Response } from 'express';
import { ProtectedRequest } from '../types/app-requests';
import { FinancialRecordService } from '../services/financial-record.service';

const service = new FinancialRecordService();

export class FinancialRecordController {
  async getAll(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const result = await service.getRecords(req.query, userId);
      res.status(200).json({ success: true, data: result.records, pagination: { total: result.total }, message: 'Records fetched successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getById(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const record = await service.getRecordById(req.params.id, userId);
      if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
      res.status(200).json({ success: true, data: record, message: 'Record fetched successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async create(req: ProtectedRequest, res: Response) {
    try {
      // Link record to current user
      const data = { ...req.body, createdById: req.user?.id || 1 };
      const record = await service.createRecord(data);
      res.status(201).json({ success: true, data: record, message: 'Record created successfully' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async update(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const record = await service.updateRecord(req.params.id, req.body, userId);
      res.status(200).json({ success: true, data: record, message: 'Record updated successfully' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async delete(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      await service.deleteRecord(req.params.id, userId);
      res.status(200).json({ success: true, message: 'Record deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
