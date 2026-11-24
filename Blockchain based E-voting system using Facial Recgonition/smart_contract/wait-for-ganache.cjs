const net = require("net");

const host = process.env.GANACHE_HOST || "ganache";
const port = parseInt(process.env.GANACHE_PORT || "7545", 10);
const maxRetries = 30;
let attempts = 0;

function check() {
  attempts++;
  const socket = new net.Socket();
  socket.setTimeout(2000);

  socket.on("connect", () => {
    console.log(`[Wait-For-Ganache] Connected to Ganache at ${host}:${port}!`);
    socket.destroy();
    process.exit(0);
  });

  socket.on("error", () => {
    socket.destroy();
    if (attempts >= maxRetries) {
      console.error(`[Wait-For-Ganache] Timed out waiting for Ganache at ${host}:${port}`);
      process.exit(1);
    }
    setTimeout(check, 1000);
  });

  socket.on("timeout", () => {
    socket.destroy();
    if (attempts >= maxRetries) {
      console.error(`[Wait-For-Ganache] Timed out waiting for Ganache at ${host}:${port}`);
      process.exit(1);
    }
    setTimeout(check, 1000);
  });

  socket.connect(port, host);
}

console.log(`[Wait-For-Ganache] Checking Ganache availability at ${host}:${port}...`);
check();
