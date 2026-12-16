import { logger } from "@buyuldawevv/logger";
import { WalletSchema } from "../schemas/wallet.schema.js";
import { mask } from "@buyuldawevv/masker";

class WalletService {
    async findWallet({ wuid }: { wuid: string }) {
        const wallet = await WalletSchema.findOne({card_number: wuid})
            .populate("user_id", "full_name")
            .lean();

            logger({message: `wallet id: ${wallet?.card_number}`})

        if (!wallet) {
            throw new Error("Wallet not found");
        }

        const maskedWallet = mask(wallet.card_number, {
            start: 4, end: 4
        })

        return {
            id: wallet._id.toString(),
            wallet_id: maskedWallet,
            status: wallet.status,
            user: {
                full_name: (wallet.user_id as any)?.full_name
            }
        };
    }
}

export const walletService = new WalletService();