import { FinancialRecordRepository } from '../repositories/financial-record.repository';

export class FinancialRecordService {
  private repository = new FinancialRecordRepository();

  async getRecords(filters: any) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const skip = (page - 1) * limit;
    return this.repository.findAll(filters, skip, limit);
  }

  async getRecordById(id: string) {
    return this.repository.findById(id);
  }

  async createRecord(data: any) {
    // Add validation logic if needed
    return this.repository.create(data);
  }

  async updateRecord(id: string, data: any) {
    return this.repository.update(id, data);
  }

  async deleteRecord(id: string, userId: number) {
    return this.repository.softDelete(id, userId);
  }
}
