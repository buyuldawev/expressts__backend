
import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },

    phone_number: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    birthday: {
      type: Date,
      default: null
    },

    upi: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      select: false
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const UserSchema = model("User", userSchema);
