const express = require('express');
const app = express();
const db = require('./db/connection')
const Contato = require('./models/Contato')

const PORT = 3000;

app.listen(PORT, function() {
    console.log(`Servidor rodando na porta ${PORT}`);
});

//db conexão
db.authenticate()
.then(() => console.log("Banco conectadissímo!"))
.catch(err => console.error(err))

db.sync()
.then(() => {
    console.log("Banco sincronizadissímo!");
});

//routes
app.get('/',(req, res)=>{
    res.send('Está tudo rodando Batman! Vamos para a próxima missão!');
});