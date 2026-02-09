import * as stuController from "../Controllers/controllerStudents.js";

import express from 'express';
import multer from 'multer';

const router = express.Router();
const upload = multer();

router.get("/",stuController.getAllStudentController);
router.post("/",upload.single("profile"),stuController.createStudentController);
router.put("/:id",upload.single("profile"),stuController.udateStudentController);
router.delete("/:id",stuController.deleteStudentController);

export default router;