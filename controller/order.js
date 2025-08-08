const orderModel = require('../model/Order')
const makePayment = require('../lib/makePayment')


//all order will be shown in admin panel
const allOrders = async (req,res)=>{
    const order = await orderModel.find()
                            .populate('user',{fullname:1 , username:1})
                            .populate('product')
    res.json(order)

}

//user will place the order
const addOrder = async (req,res)=>{
    const {cartData,status,paymentMethod} = req.body

    if(!cartData && !paymentMethod ){
        return res.status(400).json({message : "cartDataID and paymentMethod are required"})
    }

    try {

        //stripe integration
        const myCart = await cartModel.findById(cartData,{subTotal:1})
        const payment = await makePayment(paymentMethod,myCart.subTotal)
        console.log(payment)

        const order = new orderModel({
         
            cartData,
            status : payment.status,
            paymentMethod,
            PaymentID : payment.id

        })

        console.log("order",order)

        await order.save()

        res.status(201).json({message : "Order Added Successfully", order})
    } catch (error) {
        console.log(error)
      res.status(500).json({message : " Unsuccessful", error : error.message})
    }
}

//only admin can update the order status
const updateOrder = async (req,res)=>{

    const {id} = req.params
    const {cartData,status} = req.body

    if(!id){
        return res.status(400).json({message: 'Order id is required'})
    }

    try {
        const order = await orderModel.findById(id)
       
        if(!order){
            return res.status(404).json({message: 'Order not found'})
        }

        if (order.PaymentID) {
        
            const paymentIntent = await stripe.paymentIntents.retrieve(order.PaymentID);

                if (paymentIntent.status === 'succeeded') {
                if (status === 'cancelled') {

                await stripe.refunds.create({
               
                    payment_intent: order.PaymentID
                
                });

                order.status = 'refunded';
                } else {

                order.status = status || order.status;
                }
                } else {

                order.status = status || order.status;
                }
                }

        

           
    
        await order.save()
        res.status(201).json({ message: 'Order updated successfully', order})
   
    } catch(error){
        console.log(error)
        res.status(500).json({message: 'Internal Server Error', error: error.message});
    }

    }


 //user can't delete the order , only admin can  



 const deleteOrder = async (req,res)=>{

    const {id} = req.params
       
    try {

                if(!id){
                    return res.status(400).json({message: 'Order id is required'})
                }
            const order = await orderModel.findByIdAndDelete(id);
            res.json(order);
        } catch (error) {
            res.status(500).json({ message: 'Internal Server Error', error: error.message });
        }

   
}

module.exports = {allOrders,addOrder,updateOrder,deleteOrder}