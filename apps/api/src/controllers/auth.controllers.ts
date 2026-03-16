import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PlatformUser, PlatformUserCreateInput } from "@enterprise-commerce/core/platform/types"
import { createUser } from "../models/User"

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password }: PlatformUserCreateInput = req.body;
  try {
    const created = await createUser({ email, password });
    if (created) {
      res.status(201).json(created);
    } else {
      res.status(400).json({ error: 'Failed to create user' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};