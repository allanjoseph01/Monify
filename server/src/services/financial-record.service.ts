import { FinancialRecordRepository } from '../repositories/financial-record.repository';

export class FinancialRecordService {
  private repository = new FinancialRecordRepository();

  async getRecords(filters: any, userId: number) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const skip = (page - 1) * limit;
    return this.repository.findAll(filters, userId, skip, limit);
  }

  async getRecordById(id: string, userId: number) {
    return this.repository.findById(id, userId);
  }

  async createRecord(data: any) {
    return this.repository.create(data);
  }

  async updateRecord(id: string, data: any, userId: number) {
    return this.repository.update(id, data, userId);
  }

  async deleteRecord(id: string, userId: number) {
    return this.repository.softDelete(id, userId);
  }
}
