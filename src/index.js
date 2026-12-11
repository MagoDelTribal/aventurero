import app from "./app.js";
import "dotenv/config";

//extraer el valor de port de env
const PORT=process.env.PORT



app.listen(PORT, ()=>{
    console.log("servidor puerto "+ PORT)
})

//npm install