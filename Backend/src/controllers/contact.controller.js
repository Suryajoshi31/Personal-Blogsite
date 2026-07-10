const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// ─────────────────────────────────────────────
// @route  POST /api/contact
// @desc   Submit a contact message
// @access Public
// ─────────────────────────────────────────────
const submitContactForm = async (req, res) => {
  try {
    const { firstName, lastName, email, message } = req.body;

    if (!firstName || !lastName || !email || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const contactMessage = await prisma.contactMessage.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        message: message.trim(),
      },
    });

    res.status(201).json({ message: "Message submitted successfully!", data: contactMessage });
  } catch (error) {
    console.error("submitContactForm error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = {
  submitContactForm,
};
