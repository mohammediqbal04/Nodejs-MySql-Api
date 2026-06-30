import express from "express";
import { AddUser, getAllUsers  } from "../contollers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", AddUser);

export default router;
