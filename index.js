const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const { v4 : uuidv4 } = require('uuid');
const methodOverride = require('method-override');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

let todos = [
    {
        id  : uuidv4(),
        title : "Learn Node.js",
        completed : "false"
    },

    {
        id  : uuidv4(),
        title : "Learn Express.js",
        completed : "false"
    },

    {
        id  : uuidv4(),
        title : "Learn EJS",
        completed : "false"
    }
];

app.get("/todos", (req , res) => {
    res.render("index.ejs", { todos });
});

app.get("/todos/new", (req , res) => {
    res.render("new.ejs");
});

app.post("/todos", (req , res) => {
    let {title , completed} = req.body;
    let id = uuidv4();
    todos.push({ id, title, completed });
    res.redirect("/todos");
});

app.get("/todos/:id", (req , res) => {
    let { id } = req.params;
    let todo = todos.find((p) => id === p.id);
    console.log(todo);
    res.render("show.ejs", { todo });
});

app.patch("/todos/:id", (req , res) => {
    let { id } = req.params;
    let todo = todos.find((p) => id === p.id);
    let newStatus = req.body.completed;
    todo.completed = newStatus;
    res.redirect("/todos");
});

app.get("/todos/:id/edit", (req , res) => {
    let { id } = req.params;
    let todo = todos.find((p) => id === p.id);
    res.render("edit.ejs", { todo });
});

app.delete("/todos/:id", (req , res) => {
    let { id } = req.params;
    todos = todos.filter((p) => id !== p.id);
    res.redirect("/todos");
});



app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});


