// import express from "express";
// import cors from "cors";
// import "dotenv/config";
// import connectDB from "./configs/db.js";
// import userRouter from "./routes/userRoutes.js";
// import resumeRouter from "./routes/resumeRoutes.js";
// import aiRouter from "./routes/aiRoutes.js";
// import ratingRoutes from "./rating/rating.route.js";


// const app = express();
// const PORT = process.env.PORT || 3000;

// // Database connection
// await connectDB()

// app.use(express.json())
// app.use(cors())

// app.get('/', (req, res)=> res.send("Server is live..."))
// app.use('/api/users', userRouter)
// app.use('/api/resumes', resumeRouter)
// app.use('/api/ai', aiRouter)
// app.use("/api/ratings", ratingRoutes);

// app.listen(PORT, ()=>{
//     console.log(`Server is running on port ${PORT}`);
    
// });


import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./configs/db.js";

import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
// import ratingRoutes from "./rating/rating.route.js";

// -------------------------------
// CREATE APP FIRST  ✅
// -------------------------------
const app = express();
const PORT = process.env.PORT || 3000;


// -------------------------------
// CONNECT DATABASE  ✅
// -------------------------------
await connectDB();

// -------------------------------
// MIDDLEWARES  ✅
// -------------------------------
app.use(express.json());
app.use(cors());

// -------------------------------
// ROUTES  ✅
// -------------------------------
app.get("/", (req, res) => res.send("Server is live..."));

app.use("/api/users", userRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/ai", aiRouter);
// app.use("/api/ratings", ratingRoutes);   // ← NOW IT'S CORRECT

// -------------------------------
// START SERVER  ✅
// -------------------------------
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});