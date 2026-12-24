import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieparser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js";


const app = express();

const port = process.env.PORT || 8000

await connectDB();

app.use(cors({
    origin: ['http://localhost:5173', process.env.FRONTEND_URL].filter(Boolean),
    credentials: true      // lets the browser send and receive the token cookie
}));
app.use(express.json());          //Allows express to read json requests sent from the frontend and put them inside req.body
app.use(cookieparser());          //Allows the express to read cookies sent by the browser and put them in req.cookies

//API ENDPOINTS
app.use('/api/auth', authRouter);


app.listen(port, () => console.log(`Server Started on Port: ${port}`));

export default app;