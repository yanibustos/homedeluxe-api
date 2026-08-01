require("dotenv").config();
const express = require("express");
const routes = require("./routes");
const cors = require("cors");

const port = process.env.APP_PORT || 3000;
const app = express();
app.use(cors());



app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});

routes(app);



app.listen(port, () => {
    console.log(`\n[Express] Servidor corriendo en el puerto ${port}.`);
    console.log(`[Express] Ingresar a http://localhost:${port}.\n`);
});



// Se puede agregar una función para apagar la conexión, pero no encontré como ejecutarla sin afectar las dependencias
