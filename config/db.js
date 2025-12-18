import mysql from "mysql2" ;
import dotenv from "dotenv";

dotenv.config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password : process.env.DB_PASS,
    database: process.env.DB_final_db,
});

db.connect((error) =>{
    if(error) {
        console.error("koneksi GAgal", error);
        return;
    }

    console.log("mysql berhasil connect");

});

export default db;
