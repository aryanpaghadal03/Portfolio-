import { Request, Response } from 'express';
import { Profile } from '../models/Profile.js';
import { ApiError } from '../utils/ApiError.js';
import { successResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProfile = asyncHandler(async (_req: Request, res: Response) => {
  const profile = await Profile.findOne();
  if (!profile) {
    throw ApiError.notFound('Portfolio profile not found');
  }
  res.json(successResponse(profile));
});
