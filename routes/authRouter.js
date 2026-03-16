const express = require("express");
const controllers = require("../controllers/authControllers");
const router = express.Router();

router.get("/registr", controllers.registrget);
router.post("/registr", controllers.registrpost);
router.get("/login", controllers.getlogin);
router.get("", controllers.getFirstAuth);

module.exports = router;