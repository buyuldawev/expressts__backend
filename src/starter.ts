
import "dotenv/config";
import "./events/listeners/card.listener.js";
import "./events/listeners/transaction.listener.js";

import {
  connectDatabase,
  disconnectDatabase,
} from "./configs/mongoose.config.js";


import { logger } from "@buyuldawevv/logger";
import app from "./app.js";
import { env } from "./configs/env.config.js";


const bootstrap = async (): Promise<void> => {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
        logger({message: `Server has been started by ${env.PORT}`})
    });

    const shutdown = async (signal: string): Promise<void> => {
        logger({message: `${signal} received. Shutting down...`})

      server.close(async () => {
        try {
          await disconnectDatabase();
          process.exit(0);
        } catch { 
          process.exit(1);
        }
      });
    };

    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("SIGINT", () => void shutdown("SIGINT"));
  } catch (error) {
    logger({message: `Server startup failed: ${error}`, type: "warn"})
    process.exit(1);
  }
};

void bootstrap();
