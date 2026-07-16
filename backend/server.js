import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import cors from 'cors';
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

// app Config

const app = express();
const port = process.env.PORT || 9000;
connectDB()
connectCloudinary()


// Middlewares

app.use(express.json());
app.use(cors());


// API endpoints

app.use('/api/admin', adminRouter);
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)


// localhost:9000/api/admin/add-doctor

app.get('/', (req, res) => {
    res.send('API is Working')
})

app.listen(port, () => {
    console.log("Server is Running", port)
})