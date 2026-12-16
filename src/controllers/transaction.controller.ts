import { logger } from "@buyuldawevv/logger";
import { Request, Response } from "express";
import { transactionService } from "../services/transaction.service.js";

class TransactionController {
    async sender(req: Request, res: Response) {
        try {
            const { from, to, amount } = req.body;

            if (!from || !to || amount === undefined) {
                return res.status(400).json({
                    is_success: false,
                    message: "Ma'lumotlar yetarli emas"
                });
            }

            if (
                typeof from !== "string" ||
                typeof to !== "string" ||
                !amount
            ) {
                return res.status(400).json({
                    is_success: false,
                    message: "Noto'g'ri ma'lumot yuborildi"
                });
            }

            const result = await transactionService.transfer({
                from,
                to,
                amount
            });

            return res.status(200).json({
                is_success: true,
                message: "Pul muvaffaqiyatli o'tkazildi",
                data: result
            });

        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : "Server xatoligi";

            if (
                ["Wallet not found", "Insufficient balance",
                 "Wallet is not active", "Cannot transfer to the same wallet",
                 "Invalid amount"].includes(message)
            ) {
                return res.status(400).json({
                    is_success: false,
                    message
                });
            }

            logger({
                message,
                type: "error"
            });

            return res.status(500).json({
                is_success: false,
                message: "Server xatoligi"
            });
        }
    }
}

export const transactionController = new TransactionController();