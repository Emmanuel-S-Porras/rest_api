import { Router } from "express";
import {deleteEmpleado, getEmpleados, postEmpleado, putEmpleado } from '../controllers/empleados.controllers.js'
import { getEmpleado } from '../controllers/empleados.controllers.js'
const router = Router()

router.get('/empleados', getEmpleados)
router.get('/empleado/:id', getEmpleado)
router.post('/empleado/:id', postEmpleado)
router.delete('/empleado/:id', deleteEmpleado)
router.put('/empleado/:id', putEmpleado)


export default router