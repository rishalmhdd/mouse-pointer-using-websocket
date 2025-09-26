const express = require('express')
const http = require('http')
const { Server } = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static("public"))

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html")  
})

io.on("connection", (socket) => {
    console.log("Connected",socket.id)

    socket.on("new-user",(data)=>{
        socket.broadcast.emit("new-user")
        
    })

    socket.on("mousemove",cordinates=>{
        socket.broadcast.emit("mousemove",{cordinates, id:socket.id})
    })



})

const PORT = process.env.PORT || 3000
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))
