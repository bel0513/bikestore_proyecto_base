const path = require('path');
const fs = require('fs');
const multer = require('multer');
const AppError = require('../utils/AppError');

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads', 'equipos');
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 2 * 1024 * 1024;

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdir(UPLOAD_DIR, { recursive: true }, (error) => {
            cb(error, UPLOAD_DIR);
        });
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    if (!ALLOWED_MIME.includes(file.mimetype)) {
        return cb(new AppError('Formato de imagen no permitido (solo jpg, png, webp)', 400), false);
    }
    cb(null, true);
};

const uploadEquipoImagen = multer({
    storage,
    fileFilter,
    limits: { fileSize: MAX_SIZE }
}).single('imagen');

module.exports = {uploadEquipoImagen, UPLOAD_DIR};
