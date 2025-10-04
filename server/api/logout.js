import express from 'express';
let route = express.Router();

route.post("/",(req,res) => {
res.clearCookie("token");
res.json({message : "Logout !"});
});
export default route ;