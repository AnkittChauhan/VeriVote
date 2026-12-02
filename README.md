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
├── start.sh                                            # Unified one-liner startup (macOS/Linux)
├── stop.sh                                             # Unified one-liner graceful shutdown (macOS/Linux)
├── dev.sh                                              # Interactive foreground runner with live logs & Ctrl+C trap
├── status.sh                                           # Full-stack health audit & inspection script (macOS/Linux)
├── start.ps1                                           # Unified one-liner startup (Windows PowerShell)
├── stop.ps1                                            # Unified one-liner graceful shutdown (Windows PowerShell)
├── status.ps1                                          # Full-stack health audit & inspection script (Windows PowerShell)
├── package.json                                        # Root task runner scripts (npm start, npm run stop)
├── Makefile                                            # Root make targets (make start, make stop, make dev)
├── docker-compose.yml                                  # Root Docker Compose orchestrating infrastructure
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

VeriVote utilizes a **hybrid architecture** engineered for both convenience and physical hardware access:
- **Docker Infrastructure:** Persistent MongoDB, Ganache Ethereum blockchain, automatic Truffle contract compiler & deployer, and the Vite frontend with Hot Module Replacement (HMR).
- **Host macOS Biometric API:** Node.js Express server running with the pre-compiled `venv-mac` environment directly on macOS to obtain zero-latency, direct access to the Mac's physical webcam hardware via native **AVFoundation** (bypassing hypervisor containerization limitations).

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- [Node.js 18+](https://nodejs.org/) installed on your host machine.
- **macOS:** Local Python 3.11 virtual environment (`venv-mac`) inside the `server/` directory.
- **Windows:** [Python 3.8+](https://www.python.org/downloads/) (Python 3.12 recommended) if using webcam facial recognition — `.\start.ps1` automatically creates `server\venv` and installs `dlib-bin` / `face_recognition` / `opencv-python` on first run.

---

### 1. Start All Services (One-Liner)

From the root directory of the repository, execute:

```bash
./start.sh
# or: npm start
# or: make start
```

On **Windows (PowerShell)**, run:

```powershell
.\start.ps1
```

*(If PowerShell blocks script execution, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or run `powershell -ExecutionPolicy Bypass -File .\start.ps1`.)*

> **Automated Lifecycle Sequence:**
> 1. Checks Docker daemon health and frees port `1322` if previously bound.
> 2. Boots Docker services (`evoting-mongo`, `evoting-ganache`, `evoting-contracts-deployer`, `evoting-client`).
> 3. Polls until MongoDB and Ganache are fully ready.
> 4. Launches the Express biometric server (`npm run dev`) on host macOS in the background with `server.log` redirection and registers its process PID in `.server.pid`.
> 5. Verifies REST API responsiveness on `localhost:1322` and prints the service dashboard.

---

### 2. Interactive Development Mode (Live Logs + Graceful Ctrl+C)

To run the entire ecosystem in your foreground terminal:

```bash
./dev.sh
# or: npm run dev
# or: make dev
```

* Streams real-time biometric and server logs directly to your screen.
* **Pressing `Ctrl+C`** triggers a built-in teardown trap that automatically terminates the host Express server and runs `docker compose down`.

---

### 3. Check System Health & Status

Inspect all running containers, host server PID, blockchain node, and database connectivity:

```bash
./status.sh
# or: npm run status
# or: make status
```

On **Windows (PowerShell)**:
```powershell
.\status.ps1
```

---

### 4. Stop All Services (One-Liner)

To gracefully shut down both the host Express server and all Docker containers:

```bash
./stop.sh
# or: npm run stop
# or: make stop
```

On **Windows (PowerShell)**:
```powershell
.\stop.ps1
```

---

### 5. Service Endpoints

Once initialized, access the services on your local machine:

| Service | URL / Port | Description |
| :--- | :--- | :--- |
| **Frontend Web App** | [http://localhost:3000](http://localhost:3000) | Vite + React voter & admin portal with instant HMR |
| **Biometric REST API** | [http://localhost:1322](http://localhost:1322) | Express.js API server (Host with AVFoundation Webcam access) |
| **Ganache Blockchain** | `http://localhost:7545` | Local Ethereum node (Network ID: `5777`, Chain ID: `1337`) |
| **MongoDB Database** | `mongodb://localhost:27017` | Persistent NoSQL database (`e_voting_system`) |

---

### 6. Biometric Fallback & Direct Password Verification

If you are running in an environment without physical webcam access, or want to bypass biometric facial verification:
1. **Interactive UI Option:** On any candidate card, click **"Or vote via Direct Password Verification →"**, or click **"Proceed with Direct Voter Verification →"** if the optical sensor is unavailable.
2. **Permanent Config Default:** Set `isFaceRecognitionEnable = false` in `Blockchain based E-voting system using Facial Recgonition/client/src/Data/Variables.jsx`.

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
