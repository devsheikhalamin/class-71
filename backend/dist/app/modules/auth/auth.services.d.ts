import type { Response } from "express";
import { IAuth } from "./auth.interface";
export declare const authServices: {
    login: (payload: IAuth, res: Response) => Promise<{
        name: string | undefined;
        email: string | undefined;
        avatar: string | undefined;
        isVerified: boolean | undefined;
        isPremium: boolean | undefined;
    }>;
};
//# sourceMappingURL=auth.services.d.ts.map