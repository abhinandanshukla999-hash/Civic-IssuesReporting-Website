const {getMap}=require('../Services/auth');
async function restrictLog(req,res,next){


    const userUid=req.cookie?.uid;

    if(!userUid){
        return res.status(403).json({
            success:false,
            message:"Login first to submit your report"
        });
    }

        const user=getMap(userUid);

        if(!user){
            return res.status(403).json({
                success:false,
                message:"Login again"
            })
        }
        req.user=user;
        next();
    
}

module.exports={restrictLog}