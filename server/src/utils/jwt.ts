import jwt, { type SignOptions } from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';

const generateAuthToken = (payload: object, expiresIn: SignOptions['expiresIn'] = '1h'): string => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn });
};

const verifyAuthToken = (token: string, secret: string): object | string => {
    return jwt.verify(token, secret);
};

export {
    generateAuthToken,
    verifyAuthToken
}