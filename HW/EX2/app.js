const express = require("express");
const app = express();


const logger = (req, res, next) => {
    const method = req.method;
    const url = req.url;
    const time = new Date().toLocaleString();
    console.log(method, url, time);
    next();
};


// Middleware Access Control
const checkAdmin = (req, res, next) => {
    const user = req.query.user;

    if (user !== "admin") {
        return res.status(403).send("Access Denied");
    }
    console.log("User Authorized");

    next();
};


app.use(logger);


// GET /
app.get("/", (req, res) => {
    res.send("welcom to HOME PAGE");
});


// GET /admin
app.get("/admin", checkAdmin, (req, res) => {
    res.send("Welcom to MANEGER PAGE");
});


// GET /public
app.get("/public", (req, res) => {
    res.send("PUBLIC PAGE");
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});