import { Router } from "express"
import { walletController } from "../controllers/wallet.controller.js";

export const router = Router();

router.get('/find-by/:wuid', walletController.findWallet);
