const { PrismaClient } = require("@prisma/client");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const prisma = new PrismaClient();

// ─────────────────────────────────────────────
// Multer config — save to public/uploads/avatars
// ─────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, "../../public/uploads/avatars");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `avatar_${req.user.id}_${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) cb(null, true);
  else cb(new Error("Only image files are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// ─────────────────────────────────────────────
// @route  PUT /api/user/profile
// @desc   Update name and bio of current user
// @access Protected
// ─────────────────────────────────────────────
const updateProfile = async (req, res) => {
  try {
    const { name, bio } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json({ message: "Name is required." });
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        name: name.trim(),
        bio: bio ? bio.trim() : null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        bio: true,
        avatar: true,
        createdAt: true,
      },
    });

    res.status(200).json({ message: "Profile updated successfully!", user: updated });
  } catch (error) {
    console.error("updateProfile error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

// ─────────────────────────────────────────────
// @route  POST /api/user/avatar
// @desc   Upload / replace user avatar
// @access Protected
// ─────────────────────────────────────────────
const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    const avatarUrl = `/uploads/avatars/${req.file.filename}`;

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { avatar: avatarUrl },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        bio: true,
        avatar: true,
        createdAt: true,
      },
    });

    res.status(200).json({ message: "Avatar uploaded successfully!", user: updated });
  } catch (error) {
    console.error("uploadAvatar error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = { updateProfile, uploadAvatar, upload };
