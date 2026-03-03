const Team= require("../models/Team")

exports.createTeam =async (req, res, next)=>{
    try{
        const team=await Team.create(req.body)
        res.json(team)
    }catch(error){
        next(error)
    }
}

exports.getTeams=async(req,res)=>{
    const teams =await Team.find()
    res.json(teams)
}