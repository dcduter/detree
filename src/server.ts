import router from './router'
// se importa express y se crea una instancia de el
import connectDB from './config/db'
import 'dotenv/config'
import express from 'express'
// se crea una instancia de express
const app = express();

connectDB()

// leer datos de formularios
app.use(express.json())

app.get('/', router) /* redirige a la ruta raiz, la busca en router */



export default app
