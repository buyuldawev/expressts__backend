import { logger } from "@buyuldawevv/logger";
import { Request, Response } from "express";
import { walletService } from "../services/wallet.service.js";

class WalletController {
    async findWallet(req: Request, res: Response) {
        try {
            const { wuid } = req.params;
            logger({message: `wuid: ${wuid}`})
            
            if (!wuid) {
                return res.status(400).json({
                    is_success: false,  
                    message: "Wallet ID talab qilinadi"
                });
            }

            const result = await walletService.findWallet({ wuid: wuid.toString() });
            logger({message: result});

            return res.status(200).json({
                is_success: true,
                message: "Wallet muvaffaqiyatli topildi",
                data: result
            });
        } catch (error) {
            if (error instanceof Error && error.message === "Wallet not found") {
                return res.status(404).json({
                    is_success: false,
                    message: "Wallet topilmadi"
                });
            }

            logger({
                message: error instanceof Error ? error.message : "Unknown error",
                type: "error"
            });

            return res.status(500).json({
                is_success: false,
                message: "Server xatoligi"
            });
        }
    }
}

export const walletController = new WalletController();