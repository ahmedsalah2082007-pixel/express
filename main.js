const express = require("express");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(express.json());

function readUsers() {
    return JSON.parse(fs.readFileSync("users.json", "utf8"));
}

function writeUsers(users) {
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

// 1.
app.post("/user", (req, res) => {
    const users = readUsers();

    const { name, age, email } = req.body;

    const exists = users.find(user => user.email === email);

    if (exists) {
        return res.send("Email already exists");
    }

    const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name,
        age,
        email
    };

    users.push(newUser);
    writeUsers(users);

    res.send("User added successfully");
});


// 2.
app.patch("/user/:id", (req, res) => {
    const users = readUsers();

    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.send("User not found");
    }

    const { name, age, email } = req.body;

    if (name !== undefined) user.name = name;
    if (age !== undefined) user.age = age;
    if (email !== undefined) user.email = email;

    writeUsers(users);

    res.send("User updated successfully");
});


// 3.
app.delete("/user/:id", (req, res) => {
    const users = readUsers();

    const id = Number(req.params.id || req.body.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.send("User not found");
    }

    users.splice(index, 1);

    writeUsers(users);

    res.send("User deleted successfully");
});


// 4.
app.get("/user/getByName", (req, res) => {
    const users = readUsers();

    const name = req.query.name;

    const user = users.find(user => user.name === name);

    if (!user) {
        return res.send("User not found");
    }

    res.json(user);
});


// 5.
app.get("/user", (req, res) => {
    const users = readUsers();

    res.json(users);
});


// 6.
app.get("/user/filter", (req, res) => {
    const users = readUsers();

    const minAge = Number(req.query.minAge);

    const result = users.filter(user => user.age >= minAge);

    res.json(result);
});


// 7.
app.get("/user/:id", (req, res) => {
    const users = readUsers();

    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.send("User not found");
    }

    res.json(user);
});


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
