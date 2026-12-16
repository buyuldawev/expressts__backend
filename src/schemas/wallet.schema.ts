
import { model, Schema, Types } from "mongoose";

const schema = new Schema(
  {
    card_number: {
      type: String,
      required: true,
      unique: true,
      immutable: true
    },

    user_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    balance: {
      type: String,
      default: "250000"
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active"
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const WalletSchema = model("Wallet", schema);
