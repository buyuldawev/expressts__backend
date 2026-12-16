import {Router} from "express"
import { transactionController } from "../controllers/transaction.controller.js";

export const router = Router();

router.post('/send', transactionController.sender);
