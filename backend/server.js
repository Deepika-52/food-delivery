import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js'; 
import foodRouter from './routes/foodRoute.js';
import path from 'path';
import { fileURLToPath } from 'url';
import userRouter from './routes/userRoute.js';
import 'dotenv/config'
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import dotenv from "dotenv";
dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// app config
const app = express()
const port = process.env.PORT || 4000;

// middleware
app.use(cors());    // using this we can access any backend form frontend
app.use(express.json());  // for parsing application/json requests 

// db connection
connectDB();

//api endpoints
app.use("/api/food", foodRouter);


app.get("/",(req,res)=>{
    res.send("API Working");
}) // we can request data from the server
app.use('/images', express.static(path.join(__dirname, 'uploads')));
app.use('/api/user',userRouter);
app.use('/api/cart',cartRouter);
app.use('/api/order',orderRouter);


app.listen(port,()=>{
console.log(`Server is running on http://localhost:${port}`);
})


export default app;


// mongodb+srv://earun:210001@cluster0.fupfepr.mongodb.net/?