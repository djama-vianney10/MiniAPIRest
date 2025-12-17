import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    nom: {type: String, required: true, trim: true},
    email: {type: String, required: true, unique: true},
    telephone: {type: String, required: true}
},
    {
        timestamps: true
    }
)

export const UserCollection = mongoose.model("User", UserSchema)