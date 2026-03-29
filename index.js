//importar express e inicializar con app
require('dotenv').config();//ESte conmando levanta las variables de entorno depues de install dotenv
const express=require('express');
const app=express();
//crear ruta
app.get('/',(req,res)=>
{
    res.send('Hola a el primer servidor');
})

//asiganacion del puerto al servidor
const PUERTO=process.env.PORT||3001;
app.listen(PUERTO,()=>
{
    console.log('http://localhost:'+PUERTO);
});