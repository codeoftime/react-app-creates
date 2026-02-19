const { body, param, validationResult } = require("express-validator");

//handle validation result
const handleValidation = (req, res, next) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    next();
}

//register validation
exports.validateRegister = [
    body("name").isLength({ min:3}).withMessage("Name must be atleast 3 letters"),
    body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
    body("password").isLength({ min: 6}).withMessage("The password should atleast be 6 characters"),
    body("age").isInt({ min: 1, max: 120}).withMessage("Age must be valid"),
    handleValidation
];

//login validation
exports.validateLogin = [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password Required"),
    handleValidation
];

//ID validation
exports.validateId  = [
    param("id").isMongoId().withMessage("Invalid Id"),
    handleValidation
];
