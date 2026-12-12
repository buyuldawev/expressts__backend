import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../configs/env.config.js";

const ACCESS_SECRET = env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = env.JWT_REFRESH_SECRET;

if (!ACCESS_SECRET || !REFRESH_SECRET) {
    throw new Error("JWT secrets are not configured");
}

class TokenService {
    generateAccessToken(payload: { userId: string; upi: string }) {
        return jwt.sign(
            {
                upi: payload.upi
            },
            ACCESS_SECRET,
            {
                subject: payload.userId,
                expiresIn: "15m"
            }
        );
    }

    generateRefreshToken(payload: { userId: string; upi: string }) {
        return jwt.sign(
            {
                upi: payload.upi
            },
            REFRESH_SECRET,
            {
                subject: payload.userId,
                expiresIn: "7d"
            }
        );
    }

    generateTokens(payload: { userId: string; upi: string }) {
        const accessToken = this.generateAccessToken(payload);
        const refreshToken = this.generateRefreshToken(payload);

        return {
            accessToken,
            refreshToken
        };
    }
}

export const tokenService = new TokenService();