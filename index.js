const express = require("express");
const bodyparser = require("body-parser");
const cookies = require("cookie-parser");
const jwt = require("jsonwebtoken");
const exe = require("./conn");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(bodyparser.urlencoded({extended:true}));
app.use(cookies());

var  KEY= 'a2zithub'


app.get("/",function(req,res){
    res.render("login.ejs")
})

app.get("/create_account",function(req,res){
    res.render("new_account.ejs")
})

app.post("/do_new_account", async function(req,res){
    var d = req.body;
    var sql = `INSERT INTO users(username ,email ,password) VALUES ('${d.username}','${d.email}','${d.password}')`;
    var data = await exe(sql);
    res.redirect("/")
})


app.post("/do_login", async function(req,res){
    var d = req.body;
    var sql = ` SELECT * FROM users WHERE email = '${d.email}' AND password = '${d.password}'`;
    var data = await exe(sql);

    if(data.length > 0){

        var token = jwt.sign({email:d.email},KEY);
        res.cookie("token",token);

        res.redirect("/home");
    }else{
        res.redirect("/")
    }
})

 async function auth(req,res,next){

    var token = req.cookies.token;

    if(!token){
        res.redirect("/");
    }

    if(token){
        var sql = `SELECT * FROM toBlockListToken WHERE token ='${token}' `;

        var data = await exe(sql);

        if(data.length > 0){
            res.redirect("/");
        }else{ 
         var decoded = jwt.verify(token,KEY);
          next();
        }
        
    }


}

app.get("/logout", async function(req,res){


    var token = req.cookies.token;
    
    var sql = `INSERT INTO toBlockListToken (token) VALUES ('${token}')`;

    var data = await exe(sql);

    res.clearCookie("token");

    res.redirect("/");
})


app.get("/home",auth,function(req,res){
    res.render("Home.ejs")
})

app.get("/about",auth,function(req,res){
    res.send("About")
})

app.listen(process.env.PORT || 1000); 

