import conn from "../config/db.js";

// Insert Data 
export const creatStd = async (stu) => {
  const sql = `INSERT INTO student_tb (fullname, gender, email, address, profile,pro_publicid)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`
  return await conn.query(sql, stu);
}

export const getAllStd = async(stu)=>{
    const sql = `
    SELECT * FROM student_tb
    ORDER BY id_student ASC`;
    return await conn.query(sql, stu);
}
export const getByIdStd = async(id)=>{
    const sql = `SELECT * FROM student_tb WHERE id_student = $1`;
    return await conn.query(sql, [id]);
}
export const updatStd = async(stu)=>{
    const sql =`
    UPDATE student_tb 
    SET 
      fullname = $1,
      gender = $2,
      email = $3,
      address = $4,
      profile = $5,
      pro_publicid = $6
    WHERE id_student = $7
    RETURNING *
    `;
    return await conn.query(sql, stu);
}
export const deleteStd = async(id)=>{
    const sql = `DELETE FROM student_tb WHERE id_student = $1`;
    return await conn.query(sql, [id]);
}