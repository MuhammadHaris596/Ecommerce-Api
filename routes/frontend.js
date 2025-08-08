const express= require('express');
const Router = express.Router();
const verifyToken = require('../middleware/isLoggedIn')

const {addToCart,deleteCart,Cart} = require('../controller/cart')

const {addOrder} = require('../controller/order')


//only user can add the order 

// //add order
Router.post('/add-order',verifyToken, addOrder);



//cart    made this api just to check the cart data

Router.get('/cart',verifyToken, Cart);


//add to cart
Router.post('/add-to-cart',verifyToken, addToCart);


/// delete cart
Router.delete('/delete-cart/:id',verifyToken, deleteCart);



module.exports = Router

