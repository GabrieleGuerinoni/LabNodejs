const net = require("net");

const server = net.createServer((socket) => {
  console.log("Client connesso");

  socket.on("data", (data) => {
    console.log("Messaggio:", data.toString());

    socket.write("Messaggio ricevuto");
  });

  socket.on("end", () => {
    console.log("Client disconnesso");
  });
});

server.listen(3000, () => {
  console.log("Server in ascolto sulla porta 3000");
});
