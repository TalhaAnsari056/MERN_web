import express from 'express';

import verifyToken from '../middleware/authMiddleware';
let route = express.Router();

route.get('/', verifyToken, (req, res) => {
    res.json({ message: `👋 Welcome ${req.user.name}`, user: req.user });
});
export default route;