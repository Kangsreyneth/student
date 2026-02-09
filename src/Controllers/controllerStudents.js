import { log } from "node:console";
import * as stuModel from "../Model/Student.js";
import cloudinary from "../config/cloudinary.js";

export const createStudentController = async (req, res) => {
  try {
    let imginfo = null;
    let imgurl = null;
    if (req.file) {
      const up = await new Promise((resolve, rejects) => {
        cloudinary.uploader
          .upload_stream({ folder: "student" }, (error, result) => {
            if (error) rejects(error);
            else resolve(result);
          })
          .end(req.file.buffer);
      });
      imginfo = up.secure_url;
      imgurl = up.public_id;
    }

    const result = await stuModel.creatStd([
      req.body.fullname,
      req.body.gender,
      req.body.email,
      req.body.address,
      imginfo,
      imgurl,
    ]);

    res.status(201).json({
      message: "Student created successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to create student",
      error: err.message,
    });
  }
};

export const getAllStudentController = async(req,res)=>{
    try{
        const result = await stuModel.getAllStd();
        res.status(200).json({
            message:"get all data successfully...!",
            data:result.rows,

        })
    }catch(err){
        res.status(500).json({
        message: "Failed to get all students",
        error: err.message,
        });
    }
};

export const udateStudentController = async(req,res)=>{
    try {
    const id = req.params.id;
    const oldData = await stuModel.getByIdStd(id);


    if (oldData.rows.length === 0) {
      return res.status(404).json({
        messages: "Product not found"
      });
    }

    let mginfo = oldData.rows[0].profile;
    let imgurl= oldData.rows[0].pro_publicid ;
   
    if (req.file) {
      //  delete OLD image FIRST
      if (imgurl) {
         console.log(imgurl);
        await cloudinary.uploader.destroy(imgurl);
        
      }

      //  upload NEW image
      const up = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "student" },
          (err, result) => (err ? reject(err) : resolve(result))
        ).end(req.file.buffer);
      });

      //  replace with NEW image
      mginfo = up.secure_url;
      imgurl = up.public_id;
    }


    const result = await stuModel.updatStd([
      req.body.fullname,
      req.body.gender,
      req.body.email,
      req.body.address,
      mginfo,
      imgurl,
      id,
    ]);

    res.status(200).json({
      messages: "Student updated successfully",
      data: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({
      messages: "Internal server error",
      error: err.message,
    });
  }
}
export const deleteStudentController = async(req,res)=>{
    try{
        const id = req.params.id;
        const oldData = await stuModel.getByIdStd(id);

        if (oldData.rows.length === 0) {
            return res.status(404).json({
                messages: "Student not found"
            });
        }

        const imgurl = oldData.rows[0].pro_publicid;
        if (imgurl) {
            await cloudinary.uploader.destroy(imgurl);
        }

        const result = await stuModel.deleteStd(id);

        res.status(200).json({
            messages: "Student deleted successfully",
            data: result.rows[0],
        });
    }
    catch(err){
        res.status(500).json({
            messages: "Internal server error",
            error: err.message,
        });
    }
}

