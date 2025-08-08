const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({

   cartData : {
       type : mongoose.Schema.Types.ObjectId,
       ref : 'Cart'
   },

    status: {
        type: String,
        required: true  
    },

    paymentMethod: {
        type: String,
        enum: ['cash', 'credit', 'paypal','stripe'],
        required : true
    },    

    PaymentID : {
        type : String ,
        required : true
    },
    
    createdAt: {
        type: Date,
        default: Date.now
    }


});

module.exports = mongoose.model('Order', orderSchema);
