const express = require("express");
const db = require('../db');
const router = express.Router();


router.post('/login',(req,res)=>{
    const {email,password} = req.body;
    let query = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(query,[email,password],(err,result)=>{
        if(err){
           return  res.status(500).json({message : "Internel Server Error"});
        }
        if(result.length > 0){
            return res.json({message:"Login SuccessFull..",user:result[0]});
        }
        else{
            return res.status(401).json({message:"Invalid Credinels"});
        }
    })
});

module.exports = router;
