const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: [true, "Password is required"],
        },

        contactNo: {
            type: String,
            required: [true, "Contact number is required"],
            trim: true,
        },

        role: {
            type: String,
            enum: ["Admin", "Vendor", "Customer"],
            default: "Customer",
        },

        address: {
            street: {
                type: String,
                default: "",
            },
            city: {
                type: String,
                default: "",
            },
            state: {
                type: String,
                default: "",
            },
            country: {
                type: String,
                default: "",
            },
            pincode: {
                type: String,
                default: "",
            },
        },

        profileImage: {
            type: String,
            default: "",
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        emailVerified: {
            type: Boolean,
            default: false,
        },

        resetPasswordToken: {
            type: String,
            default: undefined,
        },

        resetPasswordExpire: {
            type: Date,
            default: undefined,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("User", userSchema);