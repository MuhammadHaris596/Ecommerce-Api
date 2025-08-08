const cartModel = require('../model/Cart')
const ReCalculate = require('../utility/ReCalculate')
const productModel = require('../model/Product')


const Cart = async (req,res)=>{

        
    const cart = await cartModel.findOne({user :  req.body.user})
                    .populate('user',{fullname:1 , username:1})
                    .populate('items.product',{name:1 , price:1})
    res.json(cart)
}

const addToCart = async (req,res)=>{

    const {user,product,quantity} = req.body    
     
    try{
        const productData = await productModel.findById(product)

       
        if(!productData){
            return res.status(400).json({message : 'Invalid Product Id'})
        }   

         if(quantity > productData.stock){
            return res.status(400).json({message : 'Product out of stock'})
        }



        let cart = await  cartModel.findOne({user })
        // console.log('cart',cart)

        

        if(cart){
          const  existing =  cart.items.find((item) => item.product.toString() == product)

            
        if(existing){
            existing.quantity += quantity
            // cart.subTotal += quantity * productData.price
        }
      
        else  {
            cart.items.push({
                product : product,
                quantity : quantity
            })

          }

              
              cart.subTotal = await ReCalculate(cart)

           await cart.save()
        }
             
        else {
              cart = new cartModel({
            user,
            items:[
                {
                    product : product,
                    quantity : quantity,
                   
                }
            ],
           subTotal : quantity * productData.price
        })

         await cart.save()
        }      
        
        return res.status(201).json({ success : true ,message : 'Product added to cart'} , cart)
       
    }
    catch(error){
        console.log(error)
        return res.status(500).json({ success : false ,message : 'Product not added to cart' })
    }

}



const deleteCart = async (req,res)=>{

    try{
       const {user, product} = req.body

       const cart = await cartModel.findOne({user})
        if(!cart){
            return res.status(400).json({message : 'Cart not found'})
        }


        const existing = cart.items.find((item) => item.product.toString() == product)
        if(!existing){
            return res.status(400).json({message : 'Product not found in cart'})
        }

        cart.items = cart.items.filter((item) => item.product.toString() !== product)
        cart.subTotal = await ReCalculate(cart)
       

        if (cart.items.length === 0) {
            await cartModel.findByIdAndDelete(cart._id)
        }
        
        else{
            await cart.save()
        }
    

    
        return res.status(200).json({message : 'Product removed from cart'})


    }

    catch(error){
        res.status(500).send(error)
    }
}


module.exports = {Cart,addToCart,deleteCart}