import app from "./src/app.js"
import dotenv from "dotenv"
dotenv.config()
import connectDB from "./src/db/db.js"


/*dotenv.config({
    path:"./src/.env"
})*/

connectDB();



app.listen(3000,()=>{
    console.log('server running at port 3000')
}) 