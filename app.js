// Módulos requeridos
//express para crear el servidor web  compression 
const express = require('express');
//http para crear el servidor HTTP,
const http = require('http');
//helmet para mejorar la seguridad de la aplicación,
const helmet = require('helmet');
//para comprimir las respuestas HTTP 
var compression = require('compression');
//dotenv para cargar variables de entorno desde un archivo .env(ya configurado)
require('dotenv').config();
//uuid para generar identificadores únicos. de la libreria uuid, específicamente la versión 4 (v4) que genera UUIDs aleatorios.
const {v4: uuidv4} = require('uuid');
//Obteniendo cors
const cors = require('cors');  //<----


// Configuración de la aplicación Express
const app = express();
// Configuración de middleware y helmet ayuda en la seguridad de las cabeceras HTTP
app.use(helmet({contentSecurityPolicy: false}));  // Ayuda a proteger aplicaciones Express
// Configuración de compresión para mejorar el rendimiento de la aplicación al comprimir las respuestas HTTP
app.use(compression());

//Habilitando CORS para permitir solicitudes desde cualquier origen (útil para desarrollo y pruebas)
app.use(cors()); //<----


// Creamos Servidor HTTP
const serverHttp = http.createServer(app);
// Iniciamos el servidor HTTP en el puerto y dirección IP especificados en las variables de entorno
                            //80   , 127.0.0.1
serverHttp.listen(process.env.HTTP_PORT, process.env.IP);

//Imprimiendo valores
console.log(`Servidor HTTP escuchando en http://${process.env.IP}:${process.env.HTTP_PORT}`);
console.log(process.env.HTTP_PORT)

// Contenido estático, para acceder al html
app.use(express.static('./public'));


// Prueba
app.get('/api/get-uuid', function(req, res) {
    //Nos genera nuestro uuid y lo enviamos como respuesta al cliente
     res.send(uuidv4())
 });

//PROVOCANDO EL  e rror
app.get('/tmp',function(req,res){
//Hace peticion en google
const options = {
  host: 'google.com',
  path: '/'
};

const request = http.request(options, function (r) {
  let data = '';
  r.on('data', function (chunk) {
    data += chunk;
  });
//cuando finaliza la respuesta le lanzamos e rror provocandolo
  r.on('end', function () {
    throw new Error();
  });
});

request.on('error', function (e) {
  res.send('err')
});
request.end();
});

// Error 404 (debe ir al final)
app.use((req, res) => {
    res.status(404).send('Error 404 - Recurso no encontrado');
});
