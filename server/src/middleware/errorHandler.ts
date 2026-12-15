import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.js';
import { isApiError } from '../utils/ApiError.js';
import { errorResponse } from '../utils/ApiResponse.js';
import { ZodError } from 'zod';
import mongoose from 'mongoose';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (env.nodeEnv !== 'test') {
    console.error('Error:', {
      message: err.message,
      stack: err.stack,
      path: req.path,
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  }

  if (err instanceof ZodError) {
    const flattened = err.flatten() as {
      formErrors: string[];
      fieldErrors: Record<string, string[] | undefined>;
    };
    const errors: { field: string; message: string }[] = [
      ...(flattened.formErrors || []).map((msg: string) => ({ field: 'form', message: msg })),
      ...Object.entries(flattened.fieldErrors || {}).flatMap(([field, messages]) =>
        (messages || []).map((msg: string) => ({ field, message: msg }))
      ),
    ];
    res.status(422).json(errorResponse('Validation Error', errors));
    return;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    res.status(422).json(errorResponse('Validation Error', errors));
    return;
  }

  if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0];
    res.status(409).json(errorResponse(`${field} already exists`));
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json(errorResponse('Invalid ID format'));
    return;
  }

  if (isApiError(err)) {
    res.status(err.statusCode).json(errorResponse(err.message, err.errors));
    return;
  }

  const statusCode = 500;
  const message = env.nodeEnv === 'production' ? 'Internal Server Error' : err.message;
  res.status(statusCode).json(errorResponse(message));
};

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json(errorResponse(`Route ${req.method} ${req.path} not found`));
};
