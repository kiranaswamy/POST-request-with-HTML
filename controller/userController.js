const  getuser = (req,res)=>{
    res.send('Fetching all users')
}

const postUser = (req,res)=>{
      res.send(`Adding a new user`)
}

const getallUsersById = (req,res)=>{
    res.send(`Fetching product with ID: ${req.params.id}`)
}

module.exports = {getuser,postUser,getallUsersById}