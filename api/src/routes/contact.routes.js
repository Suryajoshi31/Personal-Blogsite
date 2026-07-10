const express = require("express");
const { submitContactForm } = require("../controllers/contact.controller");

const router = express.Router();

// ── Public ──────────────────────────────────
router.post("/", submitContactForm);

module.exports = router;
