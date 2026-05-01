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

app.get('/:file', (req, res) => {
  const filePath = __dirname + "/uploads/" + req.params.file;
  if (checkFileExists(filePath)) {
    res.sendFile(filePath);
  } else {
    res.sendFile(__dirname + "/404.html");
  }
  
})

function checkFileExists(file) {
  return fs.promises.access(file, fs.constants.F_OK)
           .then(() => true)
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