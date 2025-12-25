const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');

const app = express();
const server = createServer(app);

app.get('/', (req,res) => {
    console.log('ЫвЫв');
    res.sendFile(join(__dirname,'site', 'index.html'));
})

server.listen(25565);