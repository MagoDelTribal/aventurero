//importar todas las librerias para la configuracion de  nuestro servidor 
import express from "express"; //express es el framework 
import cors from "cors"; // @CrossOrigin

import InventarioRouter from  "../service/inventarioService.js";



const app= express();

app.use(cors()); //configurar los cors 
app.use(express.json()); //paraque el servidor pueda

app.get("/", (req, res)=>{
    res.send("hola chavales desde mi proyecto de express")
})

app.use("/inventario", InventarioRouter)

//exportar para usar en index
export default app;


