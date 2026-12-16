import { NextFunction, Request, Response } from "express";

class TransactionController {
    async sender(req: Request, res: Response, next: NextFunction) {
        try {
            const {amount, to} = req.body;
            
            
        } catch (error) {
            
        }
    }
}