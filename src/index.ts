import colors from 'colors'

import app from './server'


const port = process.env.PORT || 4000 // variables de entorno
// inicia el servidor en el puerto 4000
app.listen(port,() => {
    console.log(colors.bgMagenta.bgGreen.italic(`servidor escuchando en el puerto ${port}`))
})