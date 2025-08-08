const express= require('express');
const Router = express.Router()
const upload = require('../middleware/cloudinary')

const verifyToken = require('../middleware/isLoggedIn')

//user-controller
const {allUsers,addUser,updateUser,deleteUser} = require('../controller/user')

//product-controller
const {allProducts,addProducts,updateProducts,deleteProducts} = require('../controller/product')

//order-controller
const {allOrders,addOrder,updateOrder,deleteOrder} = require('../controller/order')

//report-controller
const BestSellingProduct = require('../controller/report')


//Best Selling Product

Router.get('/bestSellingProduct',BestSellingProduct);



//users
Router.get('/users',verifyToken, allUsers);

//add-user
Router.post('/add-user',verifyToken, addUser);


//update-user
Router.put('/update-user/:id',verifyToken, updateUser);


//delete-user
Router.delete('/delete-user/:id',verifyToken, deleteUser);




//Products
Router.get('/products',verifyToken, allProducts);

//add-product
Router.post('/add-product',upload.single('image'),verifyToken, addProducts);

//update-product
Router.put('/update-product/:id',upload.single('image'),verifyToken, updateProducts);

//delete-product
Router.delete('/delete-product/:id',verifyToken, deleteProducts);


// only admin can see all orders and update,delete the order whil user can  only add the order, order is a final place to add up the order

// //order
Router.get('/orders',verifyToken, allOrders);


// //update-order with status
Router.put('/update-order/:id',verifyToken, updateOrder);


// //delete-order
Router.delete('/delete-orders/:id',verifyToken, deleteOrder);





module.exports = Router