import type {Request, Response, NextFunction} from "express";
import type {ZodType} from "zod";

type ValidationSource = "body" | "query" | "params";

export const validate = (schema: ZodType, source: ValidationSource = "body") => {
    // console.log("hello from validate middleware", schema, source);
    return (req: Request, res: Response, next: NextFunction) => {
         console.log("HTTP Method:", req.method);
    console.log("URL:", req.originalUrl);
    console.log("Validation source:", source);
    console.log("Request body:", req.body);
    console.log("Request query:", req.query);
    console.log("Request params:", req.params);

        const result = schema.safeParse(req[source]);
        if (!result.success) {
            return res.status(400).json({ messages: "Validation failed", errors: result.error.issues });
        }

        res.locals.validatedData = result.data; // Store validated data in res.locals
        next();
    };
};