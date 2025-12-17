import mongoose from "mongoose"

export const ConnecteDB = async(req, res, next) => {
    try {

        // Vérifie si Mongoose est déjà connecté (readyState === 1 signifie connecté)
        if(mongoose.connection.readyState === 1) {
            // Si déjà connecté, on passe directement au middleware suivant
            return next()
        }

        // Sinon, connexion à MongoDB avec l'URL définie dans le fichier .env
        await mongoose.connect(process.env.DB_URL, {
            dbName: "ApiRest_DB" // Nom de la base de données utilisée
        })

        console.log("DB connecté avec success")

        // Passe au middleware suivant après connexion
        return next()
        
    } catch (error) {
        // Affiche l'erreur côté serveur
        console.log(error)
    }
}