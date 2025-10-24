import httpStatus from 'http-status-codes';
import { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { authServices } from './auth.services';

const login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {

    const user = await authServices.login(req.body, res)





    res.status(httpStatus.CREATED).json({
        status: "Sacssfully",
        message: "user logged in Sacssfully",
        user: user,

    });
})



export const authController = {
    login
}