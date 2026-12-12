
import { randomInt, randomBytes } from "node:crypto";
import { env } from "../configs/env.config.js";

export function generateCardNumber(): string {
  const prefix = env.PREFIX.toString();

  let randomNumber = "";

  for (let i = 0; i < 12; i++) {
    randomNumber += randomInt(0, 10);
  }

  return prefix + randomNumber;
}

export function generateQrToken(): string {
  return randomBytes(32).toString("hex");
}
