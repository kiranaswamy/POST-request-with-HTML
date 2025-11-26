const express = require('express');

const app = express();
app.use(express.json()); 

const usersRouter = require('./routes/usersRoutes')
const productsRouter = require('./routes/productRoutes')
const cartsRouter = require('./routes/cartsRoutes')

app.use('/users',usersRouter);
app.use('/products',productsRouter);
app.use('/carts',cartsRouter);

app.use(express.static('public'))

app.listen(4000,()=>{
   console.log('server is running on port 4000')
})