
import { IUser } from "../index.js";
import { hash, compare } from "bcrypt";
import { UserSchema } from "../schemas/user.schema.js";
import { eventEmitter } from "../events/index.js";

import { EVENTS } from "../events/type.js";

class AuthService {
    async exist({ upi }: { upi: string }) {
        const result = await UserSchema.exists({ upi });

        return result !== null;
    }

    async register({
        full_name,
        upi,
        phone_number,
        birthday,
        password
    }: IUser) {

        const isExist = await this.exist({ upi: upi.toString() });

        if (isExist) {
            throw new Error("User already exists");
        }

        const hashedPassword = await hash(password, 12);

        const result = await UserSchema.create({
            full_name,
            phone_number,
            birthday,
            upi,
            password: hashedPassword
        });

        eventEmitter.emit(EVENTS.USER_REGISTERED, {
            userId: result._id
        });

        return {
            id: result._id,
            full_name: result.full_name,
            phone_number: result.phone_number,
            upi: result.upi
        };
    }

    async login({
        upi,
        password
    }: {
        upi: string;
        password: string;
    }) {

        const user = await UserSchema
            .findOne({ upi })
            .select("+password");

        if (!user) {
            throw new Error("Invalid credentials");
        }

        const isPasswordValid = await compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid credentials");
        }

        return {
            id: user.id,
            full_name: user.full_name,
            phone_number: user.phone_number,
            upi: user.upi
        };
    }
}

export const authService = new AuthService();
