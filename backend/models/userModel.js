import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    cartData: {
        type: Object,
        default: {}
    },
    role: {
        type: String,
        default: "CUSTOMER",
        enum: ["CUSTOMER", "ADMIN", "SUPER_ADMIN"], //constain which will only acept the these three value
        required: true,
    },

},{minimize:false})

const userModel = mongoose.models.user || mongoose.model("user" , userSchema);

export default userModel;