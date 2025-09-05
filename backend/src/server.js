import express from 'express';
import cors from 'cors';
import dotenv from "dotenv";
import path from 'path';
import notesRoutes from "./routes/notesRoutes.js"; 
import { connectDb } from './config/db.js';
import rateLimiter from './middleware/ratelimiter.js';
dotenv.config();


const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();


app.use(express.json());

if (process.env.NODE_ENV !== "production"){
app.use(cors(

   {
       origin: 'http://localhost:5173'
   }
)) }


app.use(rateLimiter)

app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") { 
    app.use(express.static(path.join(__dirname, "../frontend/dist")));
    app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});
}







connectDb().then(() => {
    app.listen(5001, () => {
        console.log("Server started on PORT:5001");
    });
})



// mongodb+srv://mohitrajpal283:5sWwRjLLzNBszqRO@cluster0.kgmz3ga.mongodb.net/?retryWrites=true&w=majority&appName=cluster0
// UPSTASH_REDIS_REST_URL="https://dear-gar-41643.upstash.io"
//UPSTASH_REDIS_REST_TOKEN="AaKrAAIncDE4NDI1YjNmZWViNGM0ZjAyYmUxYTAzMmQ1NWM2MzAwMHAxNDE2NDM"