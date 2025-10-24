const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");


app.get("/usuario", (req, res)=>{
   try{
        const data= fs.readFileSync("./usuario.json", "utf-8");
        let usuarios = JSON.parse(data);
        const nomeQuery = req.query.nomeQuery;

        
         if(nomeQuery){
                const usuariosFiltrados = usuarios.filter(
                u => u.nome.toLowerCase().includes(nomeQuery.toLowerCase())
            );
            
            res.status(200).json(usuariosFiltrados);
 
        } else {

            res.status(200).json(usuarios);
        }

    }
    catch (error){
        console.error("Erro ao processar requisição:", error.message);
        res.status(500).json({error: "Erro de acesso ao servidor!"});
    }
})
app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})