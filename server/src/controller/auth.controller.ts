import type {Request, Response} from "express";
import {signupUser, loginUser} from "../services/auth.service.js";
import {generateAuthToken} from "../utils/jwt.js"; // Import the JWT utility function

const signup = async (req: Request, res: Response) => {
   const userData = await signupUser(req.body);
   res.status(201).json({ message: "User signed up successfully", user: userData });
};

const login = async (req: Request, res: Response) => {
    const user = await loginUser(req.body);
    if(!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = generateAuthToken({ id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email }, ); // Assuming you have a method to generate JWT token
    // Implement login logic here (e.g., check user credentials, generate token, etc.)
    res.status(200).json({ message: "User logged in successfully", user, token });
}

export {
    signup,
    login
}
