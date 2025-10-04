import express from 'express';
import morgan from 'morgan';
import 'dotenv/config';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import loginRoute from './api/login.js';
import DashboardRoute from './api/protectedRoute_dashboard.js';
import LogoutRoute from './api/logout.js';
import userContext from './api/userContext.js';

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cookieParser());
app.use(express.json());
app.use(morgan('common'));
app.use(cors({
    origin : 'http://localhost:5173',
    // after hosting, url to be set later on 
    credentials : true ,
}))
app.use('api/login', loginRoute);
app.use('api/dashboard', DashboardRoute);
app.use('api/logout', LogoutRoute);
app.use('api/me', userContext);

app.get('/', (req, res) => {
    res.send("this is web server !");
})

app.listen(PORT, () => {
    console.log(`web server is runnig on port http://localhost:${PORT}`);
})