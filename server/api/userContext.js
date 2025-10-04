import express from 'express';
import verifyToken from '../middleware/authMiddleware.js';
let route = express.Router();

route.get("/", verifyToken, (req, res) => {
    res.json({ user: req.user });
});
export default route ;