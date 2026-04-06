import { CategoryRepository } from '../repositories/category.repository';

export class CategoryService {
  private repository = new CategoryRepository();

  async getCategories() {
    return this.repository.findAll();
  }

  async getCategoryById(id: string) {
    return this.repository.findById(id);
  }

  async createCategory(data: any) {
    return this.repository.create(data);
  }

  async updateCategory(id: string, data: any) {
    return this.repository.update(id, data);
  }

  async deleteCategory(id: string) {
    return this.repository.softDelete(id);
  }
}
