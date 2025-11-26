const submitHandler = (e)=>{ 
    e.preventDefault();
    console.log('submit function called')

    const product = e.target.productName.value;

    const obj = {
        'productName': product
    }
    axios.post('http://localhost:4000'+'/products', obj).then((res)=>{
        console.log('value returned from post:', res.data.value)
    })
}