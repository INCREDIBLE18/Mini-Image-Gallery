const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG and PNG images are allowed'), false);
    }
  }
});

const images = new Map();
let imageIdCounter = 1;

app.post('/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const imageId = imageIdCounter++;
    const imageData = {
      id: imageId,
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      data: req.file.buffer,
      uploadedAt: new Date().toISOString()
    };

    images.set(imageId, imageData);

    res.status(201).json({
      id: imageId,
      filename: imageData.filename,
      mimetype: imageData.mimetype,
      uploadedAt: imageData.uploadedAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/images', (req, res) => {
  const imageList = Array.from(images.values()).map(img => ({
    id: img.id,
    filename: img.filename,
    mimetype: img.mimetype,
    uploadedAt: img.uploadedAt
  }));
  res.json(imageList);
});

app.get('/images/:id', (req, res) => {
  const imageId = parseInt(req.params.id);
  const image = images.get(imageId);

  if (!image) {
    return res.status(404).json({ error: 'Image not found' });
  }

  res.set('Content-Type', image.mimetype);
  res.send(image.data);
});

app.delete('/images/:id', (req, res) => {
  const imageId = parseInt(req.params.id);

  if (!images.has(imageId)) {
    return res.status(404).json({ error: 'Image not found' });
  }

  images.delete(imageId);
  res.status(200).json({ message: 'Image deleted successfully' });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = { app, server };
