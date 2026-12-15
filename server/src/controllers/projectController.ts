import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Project } from '../models/Project.js';
import { ApiError } from '../utils/ApiError.js';
import { successResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProjects = asyncHandler(async (req: Request, res: Response) => {
  const { category, featured, search } = req.query;

  const filter: Record<string, unknown> = {};
  if (category && typeof category === 'string' && category !== 'all') {
    filter.category = category.toLowerCase();
  }
  if (featured === 'true') {
    filter.featured = true;
  }
  if (search && typeof search === 'string' && search.trim()) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { title: regex },
      { shortDescription: regex },
      { description: regex },
      { technologies: regex },
    ];
  }

  const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 });
  res.json(successResponse(projects));
});

export const getFeaturedProjects = asyncHandler(async (_req: Request, res: Response) => {
  const projects = await Project.find({ featured: true }).sort({ order: 1, createdAt: -1 });
  res.json(successResponse(projects));
});

export const getProjectById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    throw ApiError.badRequest('Invalid project ID format');
  }

  const project = await Project.findById(id);
  if (!project) {
    throw ApiError.notFound('Project not found');
  }

  res.json(successResponse(project));
});
