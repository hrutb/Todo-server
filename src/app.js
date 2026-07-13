const express=  require('express'); 



const  cors = require('cors'); 

const app =  express() ;
 
    app.use(express.json());

    app.use(cors({ 
            origin:'*',
            methods:['GET',"POST","DELETE","PUT","PATCH"]
    }))

    const todoRoutes = require('./Routes/todoRoutes')

    app.use('/api/todos', todoRoutes);

    app.use((req,res)=>{ 
          res.status(404).json({ 
               success:false,
               message:'Movies routes not found'   
          })
    })



    module.exports = app