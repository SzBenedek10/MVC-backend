//Adatbázis kapcsolat 
const mysql = require('mysql2/promise');
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'mvcdb'
});
//Láthassa a többi fájl 
module.exports = db;