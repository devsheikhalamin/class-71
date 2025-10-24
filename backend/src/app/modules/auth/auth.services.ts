import type { Response } from "express";

import { IAuth } from "./auth.interface";
import bcrypt from "bcryptjs";
import { User } from "../user/user.model";

const login = async (payload: IAuth, res: Response) => {
    const { email, password } = payload;


    const isUserExist = await User.findOne({ email: email })
    console.log(isUserExist);

    if (!isUserExist) {

        res.status(400).json({
            status: "error",
            message: "email not fount"
        })
    }

    const isPasswordMatch = await bcrypt.compare(password, (isUserExist?.password as string));

    if (!isPasswordMatch) {

        res.status(400).json({
            status: "error",
            message: "Password not fount"
        })
    }


    const loginUser = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,

    }

    return loginUser;
}


export const authServices = {
    login
}