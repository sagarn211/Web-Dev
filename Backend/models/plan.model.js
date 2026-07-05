const mongoose = require('mongoose');

const planSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
        },

        category: {
            type: String,
            enum: ["movie", "cafe", "sports", "study", "other"],
            required: true,
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
            },
            coordinates: {
                type: [Number],
                required: true,
            },
            address: {
                type: String,
            },
        },

        dateTime: {
            type: Date,
            required: true,
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        participants: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        maxPeople: {
          type: Number,
          default: 5,
        },

        status: {
            type: String,
            enum: ["active", "full", "completed"],
            default: "active",
        },
    },
    { timestamps: true }
);

planSchema.index({ location:"2dsphere" });

module.exports = mongoose.model("Plan", planSchema);
