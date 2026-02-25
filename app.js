import 'dotenv/config'
import express, { json } from 'express'
import cors from 'cors'
import router from './routes/producto.js'
import conectarDB from './config/db.js'

const app = express()

// Conectar DB
conectarDB()

// Middlewares
app.use(json())
app.use(cors())

// Rutas
app.use('/api/productos', router)

// Solo levantar servidor si NO estamos en test
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000
  app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`))
}

export default app