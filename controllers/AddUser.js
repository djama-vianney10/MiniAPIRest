import { UserCollection } from "../models/userModels.js"

export const AddUser = async(req, res) => {
    try {

        const {nom, email, telephone} = req.body

        // Validation des champs requis
        if(!nom || !email || !telephone) {
            return res.json({message: "Champs manquants"})
        }


        //Vérifier si l'utilisateur existe deja
        const userExist = await UserCollection.findOne({ email })
        if(userExist) {
            return res.json({message: "Cet email est déjà utilisé"})
        }

        // Création de l'utilisateur
        const user = await UserCollection({
            nom,
            email,
            telephone
        })

        //Sauvergarde de l'utilisateur dans la base de donnée
        await user.save()

        //Renvoie de la reponse au client
        return res.json({
            message: "Utilisateur ajouté avec succès",
            data: user
        })
        
    } catch (error) {
        console.log(error)
        res.json({message: "Une erreur interne au serveur"})
    }
}