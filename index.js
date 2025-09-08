import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Home");
});

const port = 3000;
app.listen(port, () => {
    console.log(
        `Le serveur est en cours d'exécution sur http://localhost:${port}`
    );
});

app.use(express.static("public"));
