const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        unique:true,

    },
    password: {
        type: String,
        required: true

    },
    age: {
        type: Number,
        min: 18, max: 100
    },
    gender: {
        type: String,
        trim: true,
        validate(value) {
            if (!["male", "female", "other"].includes(value)) {
                throw new Error("Gender data is not valid");
            }
        },

    },
    location: {
        type: String,
    },

    interests: {
        type: String,
        required: true,
        default: "No interests specified",
    },
},

    { timestamps: true },
);
const Ram = mongoose.model("Ram", userSchema);
module.exports = Ram;