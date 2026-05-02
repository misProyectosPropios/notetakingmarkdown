//Imports 
const express = require('express')
const fileUpload = require("express-fileupload");
const fs = require('fs');

const app = express()
const port = 3000

var debugMode = true

app.use(fileUpload());

app.use((req, res, next) => {
  if (debugMode) {
    console.log(`${new Date(Date.now()).toString()} ${req.method} ${req.url} `);
  }
  next()
});

app.get("/", function (req, res) {

  // Sending index.html file as response to the client
  res.sendFile(__dirname + "/index.html");
});

app.get("/404.html", (req, res) => {
  res.sendFile(__dirname + "/404.html");
})

app.get('/files', (req, res) => {
  const filePath = __dirname + "/uploads/";
  fs.readdir(filePath, (err, files) => {
    if (err) {
      console.log(err);
      res.send("505")
      return;
    }
    res.send(files);
  });
})

app.get('/:file', async (req, res) => {
  const filePath = __dirname + "/uploads/" + req.params.file;
  console.log(req.query);
  if (!req.query.format) {
    res.send("No se asigno un format")
    console.log("No se asingo format")
    return
  }

   const exists = await checkFileExists(filePath)

  if (exists) {
    console.log("Si existe")
    res.sendFile(filePath);
  } else {
    console.log("No existe")
    res.redirect("/404.html")
  }
})



function checkFileExists(file) {
  console.log(`${process.cwd()} ${file}`)
  return fs.promises.access(file, fs.constants.F_OK)
           .then(() => {console.log("Then true"); return true})
           .catch(() => false)
}



app.post('/:file', (req, res) => {
  if (req.files && Object.keys(req.files).length !== 0) {
    const uploadedFile = req.files.uploadFile;
    const uploadPath = __dirname
        + "/uploads/" + uploadedFile.name;
    uploadedFile.mv(uploadPath, function (err) {
      if (err) {
        console.log(err);
        res.send("Failed !!");
      } else res.send("Successfully Uploaded !!");
    });
  } else {
      res.send("Falta poner uploadFile")
  }  
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})