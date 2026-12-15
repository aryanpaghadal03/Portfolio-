import { Request, Response } from 'express';
import { ContactMessage } from '../models/ContactMessage.js';
import { successResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const message = await ContactMessage.create(req.body);
  res
    .status(201)
    .json(successResponse(message, 'Thank you for reaching out! Your message has been received.'));
});
