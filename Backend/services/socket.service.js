const { Server } = require("socket.io");

let io;

//Initialize socket
module.exports.initSocket = (server) =>{
    io = new Server(server, {
        cors: {origin: "*"},
    });

    io.on("connection", (socket) =>{
        console.log("User connected:", socket.id);

        socket.on("join", (userId) => {
            socket.join(userId);
        });

        socket.on("joinPlan", (planId) => {
            socket.join(planId);
        });

        socket.on("sendMessage", (data) => {
            io.to(data.planId).emit("reciveMessage", data);
        });

        socket.on("disconnect", ()=> {
            console.log("User disconnected");
        });
    });
};

//Get io instance
module.exports.getIO = () =>{
    if(!io){
        throw new Error("Socket not initialized");
    }
    return io;
};