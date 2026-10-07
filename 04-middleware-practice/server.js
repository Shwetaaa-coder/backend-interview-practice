const express= require("express");
const app= express();
const logger = require("./middleware/loggerMiddleware");

const PORT=3000;
app.use(logger);

app.use("/",((req,res)=>{
res.send("Server is running");
}))

app.listen(PORT,()=>{
console.log(`app is running on ${PORT}`);
})
