const mongoose = require('mongoose');
const app = require('./app')
const url = 'mongodb://localhost:27017/admin'

PORT = 7000;
mongoose.connect(url).then(()=>{
    console.log("mongodb Connected successfully");
    
    app.listen(PORT,()=>{
        console.log(`port is listening on http://localhost:${PORT}`);
        
    })
})