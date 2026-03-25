const express =require("express")

const app=express()

const TODORoutes=require("./routes/TODO.routes")

app.use(express.json())

app.use("/api/todos",TODORoutes)

module.export=app;

