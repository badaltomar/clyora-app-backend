const mongoose = require("mongoose")

const clyoraCartSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    discountPercentage: {
      type: Number,
      default: 2,
    },
    brand: {
        type: String,
    },
    stock: {
        type: Number,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    quantity: {
      type: Number,
      default: 1,
    },
    
} , {timestamps: true} )

const CyloraCart = mongoose.model("CyloraCart", clyoraCartSchema)

module.exports = CyloraCart