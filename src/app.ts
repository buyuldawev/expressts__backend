
import express, {type Express} from "express";
import cors from "cors";
import helmet from "helmet";
import {router as AuthRouter} from "./routes/auth.route.js"
import {router as WalletRouter} from "./routes/wallet.route.js"
import {router as TransactionRouter} from "./routes/transaction.route.js"

const app: Express = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL?.split(",") ?? [],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", AuthRouter)
app.use("/api/v1/wallet", WalletRouter)
app.use("/api/v1/transaction", TransactionRouter)

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Magadow API is running",
    timestamp: new Date().toISOString()
  });
});

export default app;
