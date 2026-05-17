import express from 'express';
import multer from 'multer';
import { uploadResumes } from '../controllers/uploadController.js'; 

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Accept up to 10 files under the field name 'resumes'
router.post('/', upload.array('resumes', 10), uploadResumes);

// 🔥 THIS IS THE EXACT LINE YOUR SERVER.JS IS LOOKING FOR:
export default router;