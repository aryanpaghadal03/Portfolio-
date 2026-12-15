import { Request, Response } from 'express';
import { Skill } from '../models/Skill.js';
import { successResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSkills = asyncHandler(async (req: Request, res: Response) => {
  const { category } = req.query;
  const filter: Record<string, unknown> = {};
  if (category && typeof category === 'string' && category !== 'all') {
    filter.category = category.toLowerCase();
  }

  const skills = await Skill.find(filter).sort({ category: 1, order: 1, proficiency: -1 });
  res.json(successResponse(skills));
});
