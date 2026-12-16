import mongoose from "mongoose";
import { WalletSchema } from "../schemas/wallet.schema.js";
import { TransactionSchema } from "../schemas/transaction.schema.js";
import { logger } from "@buyuldawevv/logger";
import { eventEmitter } from "../events/index.js";
import { EVENTS } from "../events/type.js";

class TransactionService {
    async transfer({
        from,
        to,
        amount
    }: {
        from: string;
        to: string;
        amount: string;
    }) {
        const transferAmount = Number(amount);

        if (transferAmount <= 0 || !Number.isSafeInteger(transferAmount)) {
            throw new Error("Invalid amount");
        }

        if (from === to) {
            throw new Error("Cannot transfer to the same wallet");
        }

        const session = await mongoose.startSession();

        try {
            let transaction: { _id: mongoose.Types.ObjectId; amount: string} | undefined;
            let receiver_id: unknown;

            await session.withTransaction(async () => {
                const sender = await WalletSchema.findOne({card_number: from}).session(session);
                logger({message: sender})

                const receiver = await WalletSchema.findOne({card_number: to}).session(session);
                logger({message: receiver})

                if (!sender || !receiver) {
                    throw new Error("Wallet not found");
                }

                if (sender.status !== "active" || receiver.status !== "active") {
                    throw new Error("Wallet is not active");
                }

                const senderBalance = Number(sender.balance);
                logger({message: senderBalance});
                
                const receiverBalance = Number(receiver.balance);
                logger({message: receiverBalance});

                if (!Number.isSafeInteger(senderBalance) || !Number.isSafeInteger(receiverBalance)) {
                    throw new Error("Invalid wallet balance");
                }

                if (senderBalance < transferAmount) {
                    throw new Error("Insufficient balance");
                }

                sender.balance = String(senderBalance - transferAmount);
                logger({message: `sender balance after: ${sender.balance}`})

                receiver.balance = String(receiverBalance + transferAmount);
                logger({message: `reciever balance after: ${receiver.balance}`})

                await sender.save({ session });
                await receiver.save({ session });

                const [created] = await TransactionSchema.create([{
                    from_wallet: sender._id,
                    to_wallet: receiver._id,
                    amount,
                    type: "TRANSFER",
                    status: "COMPLETED"
                }], { session });

                receiver_id = created.to_wallet

                logger({message: `transaction created ${created}`});
                transaction = created;
            });

            eventEmitter.emit(EVENTS.TRANSACTION_CREATED, {
                receiver: receiver_id,
                tid: transaction?._id,
                amount: transaction?.amount as string
            })

            logger({message: `transaction created: ${transaction}`})
            logger({message: typeof(transaction)})
            return transaction;
        } finally {
            await session.endSession();
        }
    }
}

export const transactionService = new TransactionService();