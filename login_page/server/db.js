const mysql = require("mysql2");

const db  = mysql.createConnection({
   host:"",
   user:"",
   password:"",
   database:""
});

db.connect(err=>{
    if(err){
        console.log("db connection failed",err);
    }
    else{
        console.log("db connection successfull");
    }
})

module.exports = db;