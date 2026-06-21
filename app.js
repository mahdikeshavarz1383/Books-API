const express=require("express");
const app= express();
const port=3000;
app.use(express.json());
//Temporary Data base
let Books=[
    {id:1,name:"CLRS",Author:"corman"},
    {id:2,name:"data base",Author:"consept"}
]
app.get("/Books",(req, res)=>{
    res.json({message:Books})
})
app.post("/Books",(req, res)=>{
    const{id,name,Author} = req.body
    if(!name || !Author){
     return   res.status(400).json({message:"not found"})}
    const newBook={
        id:Books.length+1,
        name:req.body.name,
        Author:req.body.Author}

            Books.push(newBook);
            res.json({message:"added",Books})
    
})
app.get("/Books/:id",(req, res)=>{
    const id=parseInt(req.params.id)
    if(isNaN(id)){return res.json({message:"please enter a number"})}
   const Book=Books.find(u=>u.id==id)
    if(!Book){return res.status(404).json({message:"not found"})}
    else{
        return res.json({message:Book})
    }
})
app.delete("/Books/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    if(isNaN(id)){return res.status(404).json({message:"please enter a number"})}
  const Book=Books.find(u=>u.id===id)
    if(!Book){return res.status(400).json({ message:"not found"})}
  Books=Books.filter(u=>u.id!==id)
  return res.json({message:"deleted",Books})

})
app.listen(port,()=>{
    console.log("the program is running on port:3000")
})