const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");


app.get("/eventos", (req, res) => {
    try {

        const data = fs.readFileSync("./eventos.json", "utf-8");
        const eventos = JSON.parse(data);

        const dataQuery = req.query.data;

        if (dataQuery) {
            // Filtra os eventos pela data exata
            const eventosFiltrados = eventos.filter(e => e.data === dataQuery);
            
            // Responde status 200 com os eventos filtrados
            res.status(200).json(eventosFiltrados);
        } else {
            // Se não houver query 'data', retorna todos os eventos
            res.status(200).json(eventos);
        }

    } catch (error) {
        // Se ocorrer erro de leitura (ex: arquivo não existe), captura o erro
        console.error("Erro ao processar requisição de eventos:", error.message);
        res.status(500).json({error: "Erro de acesso ao servidor!"});
    }
});


app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
