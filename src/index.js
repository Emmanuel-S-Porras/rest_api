import express from "express"
import empleadosRoutes from './routes/empleados.routes.js'
import indexRoutes from './routes/index.routes.js'

const app = express()

app.use(express.json())
app.use('/api'.empleadosRoutes)
app.use('/api'.indexRoutes)

app.listen(3000, () => {
console.log("Servidor corriendo en el puerto 3000");
});