import { logger } from "@buyuldawevv/logger";
import { NextFunction, Request, Response } from "express";

class UserController {
    async privateUser(req: Request, res: Response, next: NextFunction) {
        try {
            const {} = req;
            
        } catch (error) {
            logger({message: `Server xatoligi...`, type: "error"})
        }
    }
}

export const userController = new UserController();