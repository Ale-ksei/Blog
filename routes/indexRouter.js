const express = require("express");
const router = express.Router();
const indexcontrollers = require("../controllers/indexControllers");

router.get("/home", indexcontrollers.index);

module.exports = router;