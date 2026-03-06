import { conn } from '../db.js'

export const getEmpleados = async (req,res)=>{
    const [rows] = await conn.query('SELECT * FROM empleado')
    res.json(rows)
}
export const getEmpleado = async (req,res)=>{
    const [rows] = await conn.query('SELECT * FROM empleado WHERE id = ?',[req.params.id])

    if(rows.length === 0){
        return res.status(404).json({message: 'Empleado no encontrado'})
    }
    console.log(rows[0])
    res.json(rows[0])
}
export const postEmpleado = async (req,res)=>{
    const {nombre, salario} = req.body
    const [result] = await conn.query("INSERT INTO empleado{nombre, salario} VALUES (?, ?)", [nombre, req.params.id])
    res.json({
        id:result.insertId,
        nombre,
        salario
    })
}
export const deleteEmpleado = async (req,res)=>{
    const [result] = await conn.query('DELETE FROM empleado WHERE id = ?',[req.params.id])
    if(result.affectedRows === 0){
        return res.status(404).json({message: 'Empleado no encontrado'})
    }   
    res.sendStatus(204)
}
export const putEmpleado = async (req,res)=>{
    const {id} = req.params
    const {nombre, salario} = req.body
    const [result] = await conn.query('UPDATE empleado SET nombre = IFNULL(?, nombre), salario = IFNULL(?, salario) WHERE id = ?',[nombre, salario, id])
    if(result.affectedRows === 0){
        return res.status(404).json({message: 'Empleado no encontrado'})
    }   
    const [rows] = await conn.query('SELECT * FROM empleado WHERE id = ?',[id])
    res.json(rows[0])
}
