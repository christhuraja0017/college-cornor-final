export  const protect =async(req,res,next)=>{
    try{
        const {userId}=await req.auth();
        if(!userId){
            return res.json({sucess:false,message:"not authenticated"})
        }
        next()
    }catch(err){
        res.json({sucess:false,message:err.message})
    }
}