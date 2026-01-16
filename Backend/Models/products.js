const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    pid:{
        type:String,
        required:true,
        unique:true
    },
    pname:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    brand:{
        type:String,
        requried:true
    }
})

const  Product = mongoose.model('Product',productSchema);
module.exports = Product;
