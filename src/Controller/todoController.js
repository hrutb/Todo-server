let todos = [ 
      

 {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  },
  {
    "userId": 1,
    "id": 6,
    "title": "qui ullam ratione quibusdam voluptatem quia omnis",
    "completed": false
  },


] 


function sendTodos(req,res){ 
        try{ 
 
          res.status(200).json({ 
              success:true,
              data:todos
            })
                      

          } catch(err){ 
            res.status(500).json({ 
                 success:false,
                 message:'Internal server error',
                 error:err.message
            })          
          }       
    }


    

function sendtodoById(req,res){
      let id = req.params.id; 
      let todo = todos.find(ele=>ele.id==id);   
     try{ 
           if(!todo){ 
             res.status(404).json({ 
                    success:false,
                    message:`todo with id ${id} is not found`
             })

             res.status(200).json({ 
                success:true,
                data:todo
             })
           }       
             
          }
         catch(err){ 
              res.status(500).json({ 
                 success:false ,
                 message:'internal server error',
                 error:err.message
              })
         } 
}


function createTodo(req,res){
        let {title,userId,completed} = req.body
        
         try{ 
             let newObj ={ 
                      title,
                      completed,
                      userId,
                      id:Date.now()
                 }
                 todos.unshift(newObj)
               
                 if(!title || !completed){ 
                     res.status(400).json({ 
                         success:false ,
                         message:'title or content is required'
                     })
                 }  

               res.status(200).json({ 
                     success:true ,
                     data:newObj,
                      message:'New todo added..!'
               })            


           }catch(err){ 
                res.status(500).json({ 
                     success:false ,
                     message:'internal server error',
                     error:err.message     
                 })
             
           }
}



function deleteTodo(req,res){ 
       let id = req.params.id ;
       let getindex = todos.findIndex(ele=>ele.id==id);

       
       try{ 
           
           if(getIndex === -1){ 
               res.status(404).json({ 
                   success:false,
                   message:`todo with id ${id} is not found..!` 
                })
            }            
            todos.splice(getindex,1)
        
             res.status(200).json({ 
                    success:true,
                    data:todos
                    
             })  
        
        }

             

     catch(err){ 
        res.status(500).json({ 
                success:false , 
                message:'Internal server error'                  
             })
         }


}



function updateTodo(req,res){ 
      
        let id = req.params.id ;
        let getIndex= todos.findIndex(ele=>ele.id == id);
         
     try{   

         if(!title || !completed){ 
             res.status(400).json({
                  success:false ,
                  message:'title or content is required..!'
             })     
          }

         let updateObj={ 
                 ...todos[getIndex],
                 ...req.body,
                  updatedAt:Date.now()
         }
                
          if(getIndex === -1){
               res.status(404).json({ 
                    success:false,
                    message:`todo with id ${id} is not Found`               
                 })
            }    
          
            res.status(200).json({ 
                 success:true,
                 data:updateObj ,
                 message:'Updated successfully..!'   
              })
          
              
        }catch(err){ 
             res.status(500).json({
                    success:false,
                    message:'Internal server error',
                    error:err.message 
             })
        }
        
}




module.exports = { 
                 sendTodos,sendtodoById,updateTodo,deleteTodo,createTodo
           }