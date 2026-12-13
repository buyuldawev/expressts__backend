
import { WalletSchema } from "../../schemas/wallet.schema.js";
import { generateCardNumber } from "../../utils/card.generator.js";
import { EVENTS } from "../type.js";
import { eventEmitter } from "../index.js";

eventEmitter.on(EVENTS.USER_REGISTERED, async ({ userId }) => {
    try {
        const cardNumber = generateCardNumber();
        await WalletSchema.create({
            user_id: userId,
            card_number: cardNumber
        });

        
    } catch (error) {
        console.error("Card creation error:", error);
    }
});