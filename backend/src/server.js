import express from "express";
import dotenv from "dotenv";
import visitorRoutes from "./routes/visitorRoute.js";
import {connectDB} from "./config/db.js";
import dns from "node:dns";
import cors from "cors"


dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config()
const app=express();
const PORT=process.env.PORT||3001
app.use(cors({

    }))

app.use(express.json())
app.use("/visitors",visitorRoutes)

connectDB().then(()=>{
app.listen(PORT,()=>{
console.log(`http://localhost:${PORT}/visitors`)

})
}) 