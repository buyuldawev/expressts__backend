import { EVENTS } from "../type.js";
import { eventEmitter } from "../index.js";
import { logger } from "@buyuldawevv/logger";

eventEmitter.on(EVENTS.TRANSACTION_CREATED, ({ receiver, tid, amount }: {receiver: string, tid: string, amount: string}) => {
    logger({message: {receiver, tid, amount}})
});