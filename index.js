import express from "express";
import movies from "./data/movies.js";
console.log(movies);

const app = express();

app.get("/", (req, res) => {
    res.render("home");
});

const port = 3000;
app.listen(port, () => {
    console.log(
        `Le serveur est en cours d'exécution sur http://localhost:${port}`
    );
});

app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", "./views");
