import bcrypt from "bcrypt";
import { z } from "zod";
import { User } from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";
import { generateToken } from "../utils/generateToken.js";

const registerSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z
    .string()
    .min(8)
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[^A-Za-z0-9]/, "Password must include a special character")
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export const register = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const { name, email, password } = parsed.data;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return errorResponse(res, "Email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashedPassword
  });

  const token = generateToken({ id: user._id });

  return successResponse(
    res,
    {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    },
    "Registered successfully",
    201
  );
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return errorResponse(res, "Validation failed", 400, parsed.error.flatten());
  }

  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user) {
    return errorResponse(res, "Invalid credentials", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return errorResponse(res, "Invalid credentials", 401);
  }

  const token = generateToken({ id: user._id });

  return successResponse(res, {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

export const me = asyncHandler(async (req, res) => {
  return successResponse(res, { user: req.user });
});
