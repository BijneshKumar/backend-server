// const express = require('express')
// const axios = require('axios')
// const PORT = 3000
// const app = express()

// app.get('/posts', async(req,res)=>{
//     const responce = await axios.get('https://jsonplaceholder.typicode.com/posts')
    
//     const firstfive = responce.data.slice(0,5)

//     res.json(firstfive)
// })

// app.listen(port,()=>{
//     console.log('the app is running on port 3000')
// })

// app.get('/', async (req, res) => {

    
//     const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    

//     const firstFive = response.data.slice(0, 5);
    
    
//     res.json(firstFive);
 
// });


// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });











// const port = 3000;

// app.get('/',(req,res)=>{
//     res.send('hello , the server is running see in the port 3000')
// })

// app.listen(port,()=>{
//     console.log('the server is running on the port 3000')
// })



const http = require('http')
 const server = http.createServer
console.log(http)