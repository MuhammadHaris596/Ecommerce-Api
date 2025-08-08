

const orderModel = require('../model/Order')



const BestSellingProduct = async (req,res)=>{

   const product = await orderModel.aggregate([

    {
      $lookup: {
        from: "carts", 
        localField: "cartData",
        foreignField: "_id",
        as: "cartData"
      }
    },

    {$unwind : "$cartData"},

    {$unwind : "$cartData.items"},

    {
        $group : {

        _id : "$cartData.items.product",
        totalQuantity : {$sum : "$cartData.items.quantity"},
       
    }

    },

     {$sort : {totalQuantity : -1}},
    {$limit:1},

    {  $lookup : {

            from : "products",
            localField : "_id",
            foreignField : "_id",
            as : "product"
    }
    },

    {$unwind : "$product"},



   ])         
   

   res.json(product)
}

module.exports = BestSellingProduct