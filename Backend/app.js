const Product = require('./Models/products');
const express = require('express');
const cors = require('cors');


const app =  express();


app.use(cors());
app.use(express.json());


app.get('/getallproducts',async (req,res)=>{
    try{
        const product = await Product.find();
        console.log(Product);
        res.status(200).json(product);
    }catch(err){
        res.status(500).json({message:"Error while Fetching"})
    }
})


app.post('/addproduct',async (req,res)=>{
    try{
        const {pid,pname,price,brand} = req.body;

        if(pid==''||pname==''||brand==''){
            return res.status(404).json({message:"Can not be empty"})
        }
        
        if(price<=0){
            return res.status(404).json({message:"Prize can't be zero"})
        }

        const product = new Product({
            pid,pname,price,brand
        })

       await product.save();

        res.status(201).json({message:"Product Inserted successfully",data:product});

    }catch(err){
        res.status(500).json({message:"Error while Inserting"})
    }
})

module.exports = app;