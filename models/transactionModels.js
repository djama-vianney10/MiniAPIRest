import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
    montant: {type: Number, required: true, min: [0, "Le montant ne peut pas être négatif"]},
    statut: {type: String, required: true, enum: ["en_attente", "effectue", "annule"], default : "en attente"},
},
    {
        timestamps: true
    }
)

export const TransactionCollection = mongoose.model("Transaction", TransactionSchema)