const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files (your gallery.html and uploaded images)
app.use(express.static("index.html"));
app.use("/uploads", express.static("uploads"));

// Configure multer to save files in /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Upload endpoint
app.post("/upload", upload.array("images"), (req, res) => {
  res.json({ files: req.files });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));