import { TransactionCollection } from "../models/transactionModels.js"

export const Transaction = async (req, res) => {
    try {

        const {montant, statut} = req.body

        // Validation des champs requis
        if(!montant || !statut){
            return res.json({message: "Tous les champs sont obligatoires"})
        } 

        // Validation du montant
        if(montant <= 0) {
            return res.json({message: "Le montant doit être supérieur à 0"})
        }

        //Creation de la transaction
        const transaction = await TransactionCollection({
            montant, 
            statut
        })

        await transaction.save()

        return res.json({message: "Transaction créée avec succés", data: transaction})
        
    } catch (error) {
        console.log(error)
        res.json({message: "Erreur interne du serveur"})
    }
}