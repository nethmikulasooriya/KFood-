import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({   

    name: {
    type: String,
    required: true,//name is required
    trim: true,
    minLength: 2,//String should be greater than 2 characters
    maxLength: 100
},

    brand: {
    type: String,
    trim: true,
    maxLength: 50
},
category: {
    type: String,
    required: true,
    enum: ["ramen", "snack", "drink"],//categories we got
    lowercase: true,//converting string to the lowercase
    trim: true
},
price: {
    type: Number,
    required: true,
    min: 1 //price should be greater than 1
},
description: {
    type: String,
    trim: true,
    maxLength: 1000
},
//spicevalue is a number between 1 and 5
})













































const Product = mongoose.model("Product", productSchema);