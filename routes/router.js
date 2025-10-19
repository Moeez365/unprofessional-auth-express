import express from "express";
import singUp from "../controllers/singUp.js";
import login from "../controllers/logIn.js";

const router = express.Router();

router.get('/', (req, res) =>{
    res.send("app is running")
})

router.post('/api/singup', singUp);

router.get('/api/login', login)


export default router;