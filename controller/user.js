const userModel = require('../model/User')
const jwt = require('jsonwebtoken');


const allUsers = async (req,res)=>{
    try {
        const user = await userModel.find();
        res.json(user);
    } catch (error) {
        res.status(500).send(error);
    }
}


const addUser = async (req,res)=>{
    try {

        const {fullname,username,password,role} = req.body
   
        const user = new userModel({

        fullname,
        username,
        password,
        role,
       

    })

            await user.save()

        res.json(user);
    } catch (error) {
        res.status(500).send(error);
    }
}



const updateUser = async(req,res)=>{
    const {id} = req.params
    const {fullname,username,role,password,isBlocked} = req.body
    
    if(!id){
        return res.status(400).json({message: 'User id is required'})
    }

    try{
        const user = await userModel.findById(id)

        user.fullname = fullname || user.fullname
        user.username = username || user.username
        user.role = role || user.role
        user.password = password || user.password
        user.isBlocked = isBlocked || user.isBlocked


        await user.save()
        res.json(user)
    }
    
    catch(err){
        console.log(err)
        res.status(500).json({message: 'Internal Server Error'})
    }
}


const deleteUser = async(req,res)=>{
    const {id} = req.params
    if(!id){
        return res.status(400).json({message: 'User id is required'})
    }
    try{
        const user = await userModel.findByIdAndDelete(id)
        res.json(user)
    }catch(err){
        console.log(err)
        res.status(500).json({message: 'Internal Server Error'})
    }
}

module.exports = {
    allUsers,
    addUser,
    updateUser,
    deleteUser
}