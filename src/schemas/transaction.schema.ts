import { model, Schema } from "mongoose";
import { randomUUID } from "node:crypto";

const schema = new Schema(
    {
        from_wallet: {
            type: Schema.Types.ObjectId,
            ref: "Wallet",
            default: null
        },

        to_wallet: {
            type: Schema.Types.ObjectId,
            ref: "Wallet",
            default: null
        },

        amount: {
            type: String,
            required: true
        },

        type: {
            type: String,
            enum: ["MINT", "TRANSFER", "BURN", "SPEND"],
            required: true
        },

        status: {
            type: String,
            enum: ["PENDING", "COMPLETED", "FAILED"],
            default: "COMPLETED"
        },

        reference: {
            type: String,
            required: true,
            unique: true,
            default: () => randomUUID()
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export const TransactionSchema = model(
    "Transaction",
    schema
);