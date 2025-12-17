// Import du modèle Transaction (collection MongoDB)
import { TransactionCollection } from "../models/transactionModels.js" 

// Contrôleur pour afficher la liste des transactions
export const AfficherTransaction = async(req, res) => {
    try {

        // Récupération de toutes les transactions depuis la base de données
        const listTransaction = await TransactionCollection.find()

        // Vérification si la liste est vide ou inexistante
        if(listTransaction.length === 0) {
            return res.json({message: "Aucune transaction trouvée"})
        }

        // Renvoi de la réponse au client avec les données récupérées
        return res.json({message: "Liste des transactions", data: listTransaction})
        
    } catch (error) {
        // Affichage de l'erreur côté serveur pour le debug
        console.error("Erreur:", error)
        return res.json({message: "Une erreur interne au seveur"})
    }
}