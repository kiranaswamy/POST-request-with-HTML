const  getCart = (req,res)=>{
    res.send(`Fetching cart for user with ID: ${req.params.id}`);
}

const postCart = (req,res)=>{
      res.send(`Adding product to cart for user with ID: ${req.params.id}`);
}

module.exports = {getCart,postCart}