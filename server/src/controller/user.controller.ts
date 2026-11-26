import type { Request, Response } from "express";
import { getAllUsers as getAllUserService} from "../services/user.service.js";

const getAllUsers = async (req: Request, res: Response) => {
    const { page = 1, limit = 10 } = req.query as { page?: number; limit?: number };
    const users = await getAllUserService(page, limit); // Replace with actual database call
    res.status(200).json({ message: "Users retrieved successfully", users });
}

export {
    getAllUsers
}
