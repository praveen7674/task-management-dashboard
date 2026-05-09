import { errorResponse } from "../utils/apiResponse.js";

export const notFound = (req, res) => {
  return errorResponse(res, `Route not found: ${req.originalUrl}`, 404);
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;
  return errorResponse(res, err.message || "Internal server error", statusCode);
};
