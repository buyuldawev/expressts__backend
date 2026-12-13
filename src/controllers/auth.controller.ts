
import { logger } from "@buyuldawevv/logger";
import { Request, Response, type Errback } from "express";
import { IUser } from "../index.js";
import { authService } from "../services/auth.service.js";
import { tokenService } from "../utils/token.util.js";

class AuthController {
    async register(req: Request, res: Response) {
        try {
            const {
                full_name,
                phone_number,
                upi,
                birthday,
                password
            }: IUser = req.body;

            logger({message: req.body});

            const result = await authService.register({
                full_name,
                phone_number,
                upi,
                birthday,
                password
            });

            return res.status(201).json({
                is_success: true,
                message: "Muvaffaqiyatli ro'yxatdan o'tdingiz...",
                data: result
            });

        } catch (error: any) {
            if (error.message === "User already exists") {
                return res.status(409).json({
                    is_success: false,
                    message: "Foydalanuvchi mavjud..."
                });
            }

            logger({
                message: `Register error: ${error.message}`,
                type: "error"
            });

            return res.status(500).json({
                is_success: false,
                message: "Server xatoligi..."
            });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { upi, password } = req.body;
            logger({message: `payload: ${req.body}`})
            if (!upi || !password) {
                return res.status(400).json({
                    is_success: false,
                    message: "UPI va password talab qilinadi"
                });
            }

            const result = await authService.login({
                upi: String(upi),
                password
            });

            const accessToken = tokenService.generateAccessToken({ userId: result.id, upi: result.upi })
            const refreshToken = tokenService.generateRefreshToken({ userId: result.id, upi: result.upi })

            return res.status(200).json({
                is_success: true,
                message: "Tizimga muvaffaqiyatli kirdingiz...",
                data: {
                    user: result,
                    tokens: {accessToken, refreshToken}
                }
            });

        } catch (error: any) {
            if (error.message === "Invalid credentials") {
                return res.status(401).json({
                    is_success: false,
                    message: "UPI yoki parol noto'g'ri"
                });
            }

            logger({
                message: `Login error: ${error.message}`,
                type: "error"
            });

            return res.status(500).json({
                is_success: false,
                message: "Server xatoligi..."
            });
        }
    }
}

export const authController = new AuthController();
