const express= require('express');


const router  =express.Router() ;
 

const { 
  
      sendTodos,sendtodoById,updateTodo,createTodo,deleteTodo 

    }      = require('../Controller/todoController') 







    router.get('/',sendTodos);
    router.post('/',createTodo);
    router.get('/:id',sendtodoById);
    router.delete('/:id',deleteTodo);
    router.patch('/:id',updateTodo); 



    module.exports = router