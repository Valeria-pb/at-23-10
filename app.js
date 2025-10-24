const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuario", (req, res)=>{
    try{
        const data= fs.readFileSync("./usuario.json", "utf-8");
        let usuario = JSON.parse(data);

        res.status(200).json(usuario);
    } catch (error){
        console.error("Erro ao processar requisição. Tente novamente!")
        res.status(500).json({error: "erro de acesso ao servidor!"})
    }
})
app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})
