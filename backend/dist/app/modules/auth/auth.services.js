"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authServices = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../user/user.model");
const login = async (payload, res) => {
    const { email, password } = payload;
    const isUserExist = await user_model_1.User.findOne({ email: email });
    console.log(isUserExist);
    if (!isUserExist) {
        res.status(400).json({
            status: "error",
            message: "email not fount"
        });
    }
    const isPasswordMatch = await bcryptjs_1.default.compare(password, isUserExist?.password);
    if (!isPasswordMatch) {
        res.status(400).json({
            status: "error",
            message: "Password not fount"
        });
    }
    const loginUser = {
        name: isUserExist?.name,
        email: isUserExist?.email,
        avatar: isUserExist?.avatar,
        isVerified: isUserExist?.isVerified,
        isPremium: isUserExist?.isPremium,
    };
    return loginUser;
};
exports.authServices = {
    login
};
//# sourceMappingURL=auth.services.js.map