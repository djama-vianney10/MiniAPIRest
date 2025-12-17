import express from "express" //Import d'Express.JS
import cors from "cors"
import { ConnecteDB } from "./db/Connect_DB.js"
import Routes from "./routes/routes.js"
import dotenv from "dotenv"

dotenv.config() //Permet a Express.js de lire les fichiers .env

const app = express() //On initialise Express.JS

//MIDDLEWARE CORS
app.use(cors())

app.use(express.json()) //Nous permet de recevoir les données envoyé par le client en format JSON

app.use(ConnecteDB) // Initialise la base de donnée au demarrage du seveur

app.use("/api", Routes) //MIDDLEWARE pour les routes

// Route de test
app.get("/", (req, res) => {
    res.json({message: "Bienvenue sur la plateforme"})
})


//On demarre le serveur sur le port 3000
const PORT  = process.env.PORT || 3000
app.listen(PORT, () => console.log("Le serveur est lancé sur le port 3000"))