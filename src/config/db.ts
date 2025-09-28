import mongoose, { connection } from 'mongoose'
export const connectDB = async () => { 
   // root

   //hsiDj2ei0wusnRuX
   try {
    const {connection} = await mongoose.connect(process.env.MONGO_URI) // se conecta a la base de datos
    const url = `${connection.host}:${connection.port}` // url de la base de datos
    console.log(`Base MongoDB conectada en ${url}`) // indicar
   } catch (error) {
      console.log(error.message) // sirve para mostrar el error
      process.exit(1) // servi para inidicar que hubo un error
   } 
} 
export default connectDB