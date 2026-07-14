import {startServer} from "./src/server.js"

startServer()
.catch((error)=>{
    console.log(error("Server failed : ",error))
    process.exit(1)
})