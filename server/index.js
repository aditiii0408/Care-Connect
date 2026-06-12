const express = require("express");
const cors = require("cors");
const mysql2 = require("mysql2");

require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

const con = mysql2.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database : process.env.DB_NAME

});

con.connect((err) => {
    if(err)
        console.log(err);
    else
        console.log("MySQL Connected");
});


app.post("/save", async (req,res) => {
    
    let summary = "";

if(req.body.issue.toLowerCase().includes("cancer"))
{
    summary = "Patient requires cancer-related support.";
}
else if(req.body.issue.toLowerCase().includes("financial"))
{
    summary = "Patient may need financial assistance.";
}
else if(req.body.issue.toLowerCase().includes("caregiver"))
{
    summary = "Patient requires caregiver support.";
}
else
{
    summary = "General healthcare assistance requested.";
}

 let sql = `
INSERT INTO patients(name, age, contact, email, issue,summary)
VALUES(?,?,?,?,?,?)
`;
 let data = [req.body.name,
             req.body.age,
             req.body.contact,
             req.body.email,
             req.body.issue,
             summary
            ];

 con.query(sql,data,(error,result) => {
    if(error){
            console.log(error);
            res.send(error);
    }
    else {
            console.log("Inserted successfully");
            res.send(result);
    }
});
});

app.get("/gf", (req,res) => {
 let sql = "select * from patients";
 con.query(sql,(error,result) => {
    if(error)   
            res.send(error);
    else 
            res.send(result);
});


});

app.listen(8000, () => {console.log("ready to serve @8000")});