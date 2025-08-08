const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./lib/swagger-output.json')

require('dotenv').config();



//MongoDB Connection
mongoose.connect(process.env.MONGODB)
        .then(()=> console.log('Database Connected'))


//middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

//swagger route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

 //admin route
 app.use('/admin', require('./routes/admin'))      
 
 //frontend route
 app.use('/frontend', require('./routes/frontend'))

 //auth route
 app.use('/auth', require('./routes/auth'))


 


app.listen(process.env.PORT, () => {
    console.log('Server is running on port ' , process.env.PORT);
});