import { Request, Response } from 'express';
import { CategoryService } from '../services/category.service';

const service = new CategoryService();

export class CategoryController {
  async getAll(req: Request, res: Response) {
    try {
      const categories = await service.getCategories();
      res.status(200).json({ success: true, data: categories, message: 'Categories fetched successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const category = await service.getCategoryById(req.params.id);
      if (!category) return res.status(404).json({ success: false, message: 'Category not found' });
      res.status(200).json({ success: true, data: category, message: 'Category fetched successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const category = await service.createCategory({
        ...req.body,
        createdById: user.id
      });
      res.status(201).json({ success: true, data: category, message: 'Category created successfully' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const category = await service.updateCategory(req.params.id, req.body);
      res.status(200).json({ success: true, data: category, message: 'Category updated successfully' });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      await service.deleteCategory(req.params.id);
      res.status(200).json({ success: true, message: 'Category deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
