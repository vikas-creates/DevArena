import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import type { Request, Response, NextFunction } from "express";
import { verifyAuthToken } from "../utils/jwt.js";


type authenticationType = {
  userName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  password: string;
};

const signupUser = async (userData: authenticationType) => {
 const existingUser = await User.findOne({ 
    where: { 
        email: userData.email
     }
    });
  if (existingUser) {
    throw new Error('User with this email already exists');
  }
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const user = await User.create({
    userName: userData.userName,
    firstName: userData.firstName,
    lastName: userData.lastName,
    phoneNumber: userData.phoneNumber,
    email: userData.email,
    password: hashedPassword
  });
  
  return await user.save();
};

const loginUser = async (loginData: authenticationType) => {
    const user = await User.findOne({
        where: {
            email: loginData.email
        },
    })

    if (!user) {
        throw new Error('User not found');
    }

    const isPasswordValid = await bcrypt.compare(loginData.password, user.getDataValue('password'));
    if (!isPasswordValid) {
        throw new Error('Invalid password');
    }

    return user;
}

export { 
    signupUser, 
    loginUser
};
