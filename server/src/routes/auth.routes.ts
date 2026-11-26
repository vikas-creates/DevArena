import express, {type Request, type Response, type NextFunction} from 'express';
import { signup, login } from '../controller/auth.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { userRegistrationSchema, userLoginSchema } from '../validations/auth.validation.js';

const router = express.Router();

router.post('/signup', validate(userRegistrationSchema), signup);
router.post('/login', validate(userLoginSchema), login);



export default router;