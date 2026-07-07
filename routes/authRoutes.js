const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { validateSignup , validateLogin , protect } = require("../middlewares/authMiddleware");

// Public Routes 

router.post("/signup", validateSignup , authController.signup);
router.post("/login" , validateLogin , authController.login);

// Protected Route Profile

router.get("/me",protect, (req,res) => {
    res.status(200).json({
        status : "success",
        data : {
            user : req.user
        }
    });
});

module.exports = router;