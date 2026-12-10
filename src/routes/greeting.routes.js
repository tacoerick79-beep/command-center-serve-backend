const { Router } = require("express");

const  greetingController  = require("../controllers/greeting.controller");

const router = Router();

router.get("/:nombre", greetingController.saludo);

module.exports = router;
