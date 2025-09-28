import { Router } from "express";  /* permite configurar un objeto con todas las rutas */

const router = Router();
// routing (rutas del url)
/* autenticacion y registro */
router.post('/auth/register', (req, res)=>{
    console.log('desde register')
})


export default router
