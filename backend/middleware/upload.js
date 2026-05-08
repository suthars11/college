import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
    cloudinary,
    params: (req, file) => {
        const isImage = file.mimetype.startsWith("image/");
        return {
            folder: isImage ? "uploads/images" : "uploads/pdfs",
            resource_type: isImage ? "image" : "raw",
            allowed_formats: isImage ? ["jpg", "jpeg", "png", "webp"] : ["pdf"],
        };
    },
});

const fileFilter = (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
    allowed.includes(file.mimetype)
        ? cb(null, true)
        : cb(new Error("Only images (jpg, png, webp) and PDFs are allowed"), false);
};

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter,
});

export default upload;