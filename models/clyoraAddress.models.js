const mongoose = require("mongoose")

const clyoraAddressSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    pincode: {
        type: Number,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    addressType: {
        type: String,
        enum: ["Home (All day delivery)", "Work (Delivery between 10 AM - 5 PM)"]
    },
    isDefault: {
        type: Boolean,
        default: false
    }
}, {timestamps: true} )

const CyloraAddress = mongoose.model("CyloraAddress", clyoraAddressSchema)

module.exports = CyloraAddress