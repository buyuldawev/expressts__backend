
import mongoose from "mongoose";
import { env } from "./env.config.js";
import { logger } from "@buyuldawevv/logger";

export const connectDatabase = async (): Promise<void> => {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });

    logger({message: "Connected successfully", type: "success"});
  } catch (error) {
    logger({message: `Connection failed ${error}`, type: "error"} );
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    logger({message: "Disconnected successfully"});
  } catch (error) {
    logger({message: `Disconnection failed ${error}`, type: "error"});
    throw error;
  }
};

mongoose.connection.on("disconnected", () => {
  logger({message: "Connection lost", type: "warn"});
});

mongoose.connection.on("reconnected", () => {
  logger({message: "Connection restored", type: "success"});
});

mongoose.connection.on("error", (error) => {
  logger({message: `Connection error ${error}`, type: "error"});
});
