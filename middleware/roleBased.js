const roleBasedPower = (req,res,next)=>{
    if(req.role === 'admin'){
       //redirect to admin dashoard
    }
    if(req.role === 'vendor'){
        //redirect to vendor dashbaord
    }
    
    else{
        // redirect to user dashbaord
    }

    // a fontend engineer can send the user to its dahboard accoridng to its role other , just send next o
    // and pass the control to route and check the role on route so user can access each route accoriding to its role

//    next()
}

module.exports = roleBasedPower;
