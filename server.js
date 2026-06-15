const express=require("express");

const connectDB=require("./config/db");

const studentRoutes=require("./routes/studentRoute");

const app=express();

connectDB();

app.use(express.json());


app.use("/api/students",studentRoutes);


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});