const Match =require("../models/Match")

exports.createMatch= async(req ,res, next)=>{
    try{
        const {teamA, teamB}=req.body
        const match= await Match.create({teamA,teamB})
        res.json(match)
    }
    catch(error){
        next(error)
    }
}
exports.updateBall= async(req,res,next)=>{
    try{
        const{runs, wicket}=req.body

        const match= await Match.findById(req.param.id)
        if(!match)return res.status(404).json({message:"Match not found"})
        if(match.status ==="completed")  return res.status(400).json({message:"Match ended"})
          
           match.totalRuns +=runs
           match.balls +=1
           
           if(wicket)match.wickets +=1

           await match.save()
           const overs= Math.floor(match.balls/6)
           const remainingBalls =match.balls%6

           const runRate =(match.totalRuns / (match.balls/6 || 1)).toFixed(2)

           res.json({
            ...match._doc,
            overs: `${overs} . ${remainingBalls}`,
            runRate
           })
        
    }  catch(error){
        next(error)
    }
}
exports.endMatch= async (req,res,next)=>{
    try{
        const match =await Match.findById(req.params.id)
        match.status="completed"
        await match.save()
        res.json(match)
    }catch(error){
        next(error)
    }
}
exports.getLiveMatch= async (req, res)=>{
    const match= await Match.findOne({satatus:"live"}).populate("teamA teamB")
    res.json(match)
}