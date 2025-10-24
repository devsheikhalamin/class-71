"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
const express_1 = require("express");
const user_controller_js_1 = require("./user/user.controller.js");
const validationCheck_1 = require("../middleware/validationCheck");
const user_validation_1 = require("./user/user.validation");
const router = (0, express_1.Router)();
router.get('/all-users', user_controller_js_1.userController.getUsers);
router.post('/create-user', (0, validationCheck_1.ValidationCheck)(user_validation_1.createUserValidation), user_controller_js_1.userController.createUser, (req, res) => {
    res.json({
        test: "test"
    });
});
exports.userRoute = router;
//# sourceMappingURL=user.route.js.map