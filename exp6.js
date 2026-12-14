const express = require('express');

const app = express();

const PORT = 3000;

//Middleware

app.use(express.json());

//In-memory data

let students = [
  {
    id: 1,
    name: "Rahul",
    course: "B.Tech",
    brance: "IT"
  }
];


app.get('/student', (req , res) =>{
  res.json(students);
});

//Start server
app.listen(PORT, () => {

  console.log(
    `Server running on https://localhost:${PORT}`
  );
});