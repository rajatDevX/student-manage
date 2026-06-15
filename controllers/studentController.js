const Student=require("../models/Student");
const createStudent=async(req,res)=>{
    try{
        const student=await Student.create(req.body);
        res.status(201).json(student);

    }
    catch(error){
        res.status(500).json({message:error.message});

    }

}

const getStudents=async(req,res)=>{
    try{
        const students=await Student.find();
        res.status(200).json(students);

    }
    catch(error){
        res.status(500).json({message:error.message});

    }

}



const getStudent=async(req,res)=>{ 
    try{
        const student=await Student.findById(req.params.id);
        res.json(student);

    } 
    catch(error){
        res.status(500).json({message:error.message});

    }
}



const updateStudent=async(req,res)=>{
    try{
        const student=await Student.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.json(student);

    }
    catch(error){
        res.status(500).json({message:error.message});

    }

}


const deleteStudent=async(req,res)=>{
    try{
        await Student.findByIdAndDelete(req.params.id);
        res.json({message:"Student deleted successfully"});

    }
    catch(error){
        res.status(500).json({message:error.message});

    }

}


module.exports={
    createStudent,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent
}