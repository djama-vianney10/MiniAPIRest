import express from "express"
import { AddUser } from "../controllers/AddUser.js"
import { Transaction } from "../controllers/Transaction.js"
import { AfficherTransaction } from "../controllers/GetAllTransaction.js"

const Routes = express.Router() 

//Route pour ajouter un utilisateur
Routes.post("/addUser", AddUser)

//Route pour ajouter une transaction
Routes.post("/transaction", Transaction)

//Route pour la liste des transactions
Routes.get("/getalltransaction", AfficherTransaction)


export default Routes