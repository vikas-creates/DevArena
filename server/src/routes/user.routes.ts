import { Router } from 'express';
import { auth } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { getAllUserSchema } from '../validations/user.validation.js';
import { getAllUsers } from '../controller/user.controller.js';

const router = Router();

router.get('/getAllusers', auth, validate(getAllUserSchema, "query"), getAllUsers);

export default router;
