const multer = require('multer')
const mysql = require("mysql2")
const express = require("express");
const app = express();
const path = require("path");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}))
app.use(express.json())

  const storage = multer.diskStorage({
    destination: (req,file,getFile)=>getFile(null,'public/images'),
    filename:(req,file,getFile)=> getFile(null,file.originalname)
  })
const upload1=multer({storage})
const conn = mysql.createConnection({
  host: "localhost",
  user: "root",
  password:"",
  database: "godol",
  port: 3307
})
app.get('/upload1',(req,res) => {
  res.sendFile(path.join(__dirname,"upload.html"))
})

app.post('/upload',upload1.single('txtfile'),(req,res) => {
  res.send('uploaded success')
})


app.post('/process1', (req,res)=> {
  sql="insert into students values(null,?,?,?)";
  name=req.body.txt1; tell=req.body.txt2; email= req.body.txt3;
  conn.query(sql,[name,tell,email],(err,result)=> {
    if(err)
      return `error is ${err}`
    res.send(result.affectedRows===1 ? `inserted success`: 'failed')
  })
  conn.end()
})
app.get('/people', (req,res)=> {
  res.sendFile(path.join(__dirname,"people.html"))
})
app.get('/loadData',(req,res) => {
    sql= 'select * from students order by id desc limit 5';
    conn.query(sql,(err,result) => {
      if(err)
        return res.json({'msg': `error is ${err}`})
      res.json(result)
    })
})

app.get('/person',(req,res) => {
    res.sendFile(path.join(__dirname,('person.html')))
})


app.post('/process',(req,res) => {
    name= req.body.txt1
    tell=req.body.txt2
    sex=req.body.sex
    notion=req.body.notion
    if(sex === 'Male')
        res.send(`Hello <b>Sir:  ${name} </b> i saw you nation <b>${notion} </b>
    i will contact you <b> ${tell} </b> `)
    else 
          res.send(`Hello <b>Madam:  ${name} </b> i saw you nation <b>${notion} </b>
    i will contact you <b> ${tell} </b> `)
})
app.get("/page2", (req, res) => {
  res.sendFile(path.join(__dirname, "form.html"));
});
app.get("/process", (req, res) => {
  name = req.query.txt1;
  tell = req.query.txt2;
  res.send(`Hi <b>${name} <b>${tell}</b>`);
});
app.listen(4000, () => {
  console.log(`Server is Runing Port 4000`);
});
