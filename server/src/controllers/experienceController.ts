import { Request, Response } from 'express';
import { Experience } from '../models/Experience.js';
import { successResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getExperiences = asyncHandler(async (_req: Request, res: Response) => {
  const experiences = await Experience.find().sort({ order: 1, startDate: -1 });
  res.json(successResponse(experiences));
});
