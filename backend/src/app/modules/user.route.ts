import { Router } from "express";
import { userController } from "./user/user.controller.js";

import { ValidationCheck } from "../middleware/validationCheck";
import { createUserValidation } from "./user/user.validation";


const router = Router();

router.get('/all-users', userController.getUsers);

router.post('/create-user',

    ValidationCheck(createUserValidation),
    userController.createUser,
    (req, res) => {
        res.json({
            test: "test"
        })
    }

)

export const userRoute = router;








