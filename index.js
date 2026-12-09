// const colors = require("colors")
// console.log(colors.red("Hi Im Sajjad"));
// console.log(colors.green("Hi Im Sajjad"));
// console.log(colors.yellow("Hi Im Sajjad"));
// console.log(colors.blue("Hi Im Sajjad"));
const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at ${PORT}`);
});

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  const users = [
    {
      name: "yaho baba",
      id: 1,
    },
    {
      name: "yaho baba",
      id: 2,
    },
    {
      name: "yaho baba",
      id: 3,
    },
  ];
  res.send(
    users
    // ['apple', 'banana','graps','Mango']
  );
});

app.get("/about", (req, res) => {
  res.redirect(301, "https://msajjad-wdgu.vercel.app/");
});
app.get("/user", (req, res) => {
  res.render("user");
});

app.get("/download", (req, res) => {
  // res.download('./files/Rubab_Arzoo_CV.pdf', 'Arzo.pdf')
  res.sendFile(__dirname + "/files/Rubab_Arzoo_CV.pdf");
});

app.get("/end", (req, res) => {
  res.send(
    {
      name: "M Sajjad",
      rollNo: 28,
    },
    {
      name: "M Ali",
      rollNo: 13,
    },
    {
      name: "M Gull",
      rollNo: 12,
    }
  );
  res.end();
});

app.get("/error", (req, res) => {
  res.sendStatus(404);
});
app.post("/login", (req, res) => {
  console.log(req.body); //object formate data always
  res.send(
    {
    status: 1,
    msg: "This Is Login API",
    bodyData: req.body,
    queryData: req.query
  });
});

const users = [
  {"id":1, "Name": "Sajjad", "rollNo": 28},
  {"id":2, "Name": "Ali", "rollNo": 13},
  {"id":3, "Name": "Shahzad", "rollNo": 5},
  {"id":4, "Name": "Tahir", "rollNo": 10}
]

app.get('/users/:id', (req, res) => {
  const userID = parseInt(req.params.id) // It will convert strong into num
  const newUser = users.find(u => u.id === userID) //logic

  newUser ? res.send(newUser) : res.status(404).send("User Not Found") //condition
})
