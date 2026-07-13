const express = require('express'); 


const PORT =3000 ;


const app= require('./src/app');



app.listen(PORT,()=>{  
          console.log(`Server is running is on: http://localhost:${PORT}/api/todos`)
})

app.get('/',(req,res)=>{ 
           console.log('server is running on...')
})