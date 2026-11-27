# 🗳️ VeriVote: Blockchain-Based E-Voting System using Facial Recognition

In a digital age where election integrity and voter verification are paramount, **VeriVote** presents a decentralized, secure, and verifiable **e-voting platform**. It combines **Ethereum blockchain smart contracts** for immutable vote casting with **AI-powered facial recognition** for biometric identity verification—ensuring each vote is legitimate, tamper-proof, and audit-ready.

The database is powered by **MongoDB** with three primary collections:
- `users`: Voter registration profiles and 128-dimensional facial biometric encodings.
- `candidates`: Registered candidates, party affiliations, and election associations.
- `elections`: Active and historical election schedules, candidate rosters, and voter turnout records.

📄 **[Read the Official Project Report](https://docs.google.com/document/d/1k7lf8o5dhVp0AC389TcDwiigGQ0nUTjB/edit?usp=sharing&ouid=115487462551101368253&rtpof=true&sd=true)**

---

## 📁 Repository Structure

```
Blockchain-Based-E-Voting-System-using-Facial-Recognition/
├── docker-compose.yml                                  # Root Docker Compose orchestrating all services
├── Blockchain based E-voting system using Facial Recgonition/
│   ├── client/                                         # Frontend SPA (Vite + React 18 + Tailwind CSS v4)
│   │   ├── src/
│   │   │   ├── Components/                             # Reusable UI & Layout components
│   │   │   ├── Pages/                                  # Voter & Admin view pages
│   │   │   ├── Routes/                                 # App routing definitions
│   │   │   └── utils/                                  # Smart contract ABIs, addresses & Web3 helpers
│   │   ├── vite.config.mjs                             # Vite configuration with Docker HMR polling
│   │   └── Dockerfile                                  # Multi-stage Client container definition
│   │
│   ├── server/                                         # Backend REST API (Node.js ES Modules + Express)
│   │   ├── Controller/                                 # Auth, Voting, and Python biometric runners
│   │   ├── Models/                                     # Mongoose schemas (User, Candidate, Election)
│   │   ├── Routes/                                     # Express route endpoints
│   │   ├── Faces/                                      # Biometric sample storage
│   │   └── Dockerfile                                  # Debian-based runtime with Python3 & numpy
│   │
│   └── smart_contract/                                 # Ethereum Solidity Contracts (Truffle & Ganache)
│       ├── contracts/                                  # Voting smart contract sources (.sol)
│       ├── migrations/                                 # Truffle deployment scripts
│       └── Dockerfile                                  # Automated contract compiler & Ganache deployer
```

---

## 🚀 Quick Start (Unified Host & Docker Orchestration)

VeriVote combines Docker infrastructure (MongoDB, Ganache blockchain, contract compiler/deployer, Vite frontend) with the native host Express biometric server (so the AI facial recognition model has direct, high-performance access to your macOS/host webcam).

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (macOS, Linux, or Windows) installed and running.
- Node.js 18+ and Python 3.11 with `venv-mac` (for biometric webcam scanning on macOS).

---

### 1. Start All Services (One-Liner)

From the root directory of the repository, run either:

```bash
# Using the root start script
./start.sh

# Or using npm
npm start

# Or using make
make start
```

> **What this does automatically:**
> 1. Verifies Docker daemon status and clears any stale port allocations.
> 2. Starts the Docker ecosystem (`mongodb`, `ganache`, `contracts-deployer`, `client`).
> 3. Automatically spins up the host Express biometric server (`npm run dev`) with AVFoundation webcam support and records its process lifecycle.

---

### 2. Interactive Dev Mode (With Live Logs & Ctrl+C Graceful Exit)

```bash
./dev.sh
# or: npm run dev
```
Streams live backend logs directly in your terminal. Pressing `Ctrl+C` will cleanly shut down both the host Express server and all Docker containers.

---

### 3. Check System Status

```bash
./status.sh
# or: npm run status
```

---

### 4. Stop All Services (One-Liner)

```bash
# Using the root stop script
./stop.sh

# Or using npm
npm run stop

# Or using make
make stop
```
Cleanly terminates the host Express server, releases port `1322`, and runs `docker compose down`.

---

### 5. Service Endpoints

Once initialized, access the services on your local machine:

| Service | URL / Port | Description |
| :--- | :--- | :--- |
| **Frontend Web App** | [http://localhost:3000](http://localhost:3000) | Vite + React voter and admin portal with instant HMR |
| **Biometric REST API** | [http://localhost:1322](http://localhost:1322) | Express.js API server (Host with AVFoundation Webcam access) |
| **Ganache Blockchain** | `http://localhost:7545` | Local Ethereum node (Network ID: `5777`) |
| **MongoDB Database** | `mongodb://localhost:27017` | Persistent NoSQL database (`e_voting_system`) |

---

### 3. Live Auto-Reloading During Development

Source directories for both `./client` and `./server` are bind-mounted into their respective containers:
- **Frontend changes:** Instant Hot Module Replacement (HMR) powered by Vite with active polling for macOS/Windows Docker filesystem events.
- **Backend changes:** Automatic server restarts managed via `nodemon`.

---

### 4. Monitoring Logs

```bash
# Stream combined logs from all running services
docker compose logs -f

# Stream logs from a specific service
docker compose logs -f client
docker compose logs -f server
docker compose logs -f ganache
docker compose logs -f contracts-deployer
```

---

### 5. Stopping the Stack

```bash
# Stop and remove containers & networks (preserves MongoDB data)
docker compose down

# Stop, remove containers, and wipe database volume (clean reset)
docker compose down -v
```

---

## 💻 Manual Local Development (Alternative)

If you prefer running services directly on your host machine without Docker:

### 1. Database (MongoDB)
Ensure a MongoDB instance is running locally on port `27017` or update `MONGO_URL` in `server/.env`:
```env
PORT=1322
MONGO_URL=mongodb://localhost:27017/e_voting_system
EMAIL=your-email@gmail.com
EMAILPASSWORD=your-app-password
```

### 2. Blockchain & Smart Contracts (Ganache & Truffle)
1. Start [Ganache](https://trufflesuite.com/ganache/) on port `7545` (Network ID: `5777`).
2. Deploy the smart contracts:
   ```bash
   cd "Blockchain based E-voting system using Facial Recgonition/smart_contract"
   npm install
   npx truffle compile
   npx truffle migrate --reset
   ```
3. Copy the contract address and ABI from `build/contracts/Transactions.json` into `client/src/utils/Constant.js` and `client/src/utils/Transactions.json`.

### 3. Backend Server
```bash
cd "Blockchain based E-voting system using Facial Recgonition/server"
npm install
npm run dev
```
Server will run on `http://localhost:1322` with Nodemon watching for changes.

### 4. Frontend Client
```bash
cd "Blockchain based E-voting system using Facial Recgonition/client"
npm install
npm run dev
```
Client will run on `http://localhost:3000` with Vite dev server.

---

## ✨ Features

- 🔐 **Ethereum Blockchain Smart Contracts:** Tamper-proof, decentralized ballot ledger ensuring verifiable and auditable election results.
- 👤 **AI Facial Recognition:** Real-time facial encoding verification preventing voter impersonation and double voting.
- 🗳️ **Sovereign Ballot Interface:** Modern responsive voting experience with live status badges, election search, and candidate bios.
- ⚡ **Vite 8 & Tailwind CSS v4:** High-performance frontend with glassmorphism UI, theme tokens, and cyber-civic styling.
- 🛡️ **Role-Based Admin Dashboard:** Secure management of elections, candidates, registered voters, and automated tabulation results.
- 📬 **Automated Email Notifications:** Instant cryptographic receipts sent to voters upon ballot submission.

---

## ⚙️ Technology Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 8, Tailwind CSS v4, Lucide Icons, Emotion / MUI, Ethers.js |
| **Backend** | Node.js (ES Modules), Express.js, Mongoose, Python Shell, Nodemon |
| **AI / Biometrics** | Python 3, OpenCV, Dlib, `face_recognition`, NumPy |
| **Blockchain** | Solidity, Truffle, Ganache (Ethereum JSON-RPC) |
| **DevOps / Infra** | Docker, Docker Compose, Multi-stage builds, Volume mounting HMR |

---

## 📝 License

This project is licensed under the **MIT License**. You are free to use, distribute, and modify this project with proper attribution.
