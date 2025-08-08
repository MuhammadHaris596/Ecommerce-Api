const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
      
    items : [
      {
         product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },

       quantity: {
    type: Number,
    required: true,
    min : 1 ,
    default: 1
        
    },

     }

    ],

    subTotal : {
        type : Number,
        required : true
    },

    update: {
        type: Date,
        default: Date.now
    }

  
});

module.exports = mongoose.model('Cart', cartSchema);
