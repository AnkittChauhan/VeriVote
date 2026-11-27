import { PythonShell } from "python-shell";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import User from "../Models/User.js";
import Election from "../Models/Election.js";
import Candidate from "../Models/Candidate.js";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "Faces");
  },
  filename: function (req, file, cb) {
    cb(null, req.body.username + "." + file.originalname.split(".").pop());
  },
});
var upload = multer({ storage: storage }).single("profile");
export const register = {
  validator: async (req, res, next) => {
    next();
  },
  controller: async (req, res) => {
    upload(req, res, async function (err) {
      if (err instanceof multer.MulterError) {
        return res.status(500).json(err);
      } else if (err) {
        return res.status(500).json(err);
      }
      try {
        const newUser = await User.create(req.body);

        const mailContent = "Thank You For Joining the Voting System";

        const mailSubject = "Welcome Mail";

        const findUser = await User.findOne({ email: req.body.email });
        //Try to use newUser

        if (sendMail(mailContent, mailSubject, findUser)) {
          return res.status(201).send("Email Sent");
        } else {
          return res.status(301).send("Email Sending Failed");
        }
      } catch (e) {
        console.log(e);
        return res.status(500).send("Registeration Failed");
      }
    });
  },
};

export const login = {
  validator: async (req, res, next) => {
    next();
  },
  controller: async (req, res) => {
    try {
      const findUser = await User.findOne({
        username: req.body.username,
      });

      if (!findUser) {
        return res.status(202).send("Invalid Username");
      }

      if (findUser.password !== req.body.password) {
        return res.status(202).send("Invalid Password");
      }

      return res.status(201).send(findUser);
    } catch (e) {
      return res.status(500).send("Server Error");
    }
  },
};

export const users = {
  deleteUserProfile: (user) => {
    const filePath = `Faces/${user.avatar}`;

    fs.unlink(filePath, (err) => {
      if (err) {
        console.log(err);
        return false;
      } else {
        return true;
      }
    });
    return true;
  },
  getUsers: async (req, res) => {
    try {
      const tmp = await User.find();
      return res.status(201).send(tmp);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  getUser: async (req, res) => {
    try {
      const tmp = await User.findById(req.params.id);
      return res.status(201).send(tmp);
    } catch (e) {
      console.log(e);
      return res.status(500).send("Error!");
    }
  },
  getUserByName: async (req, res) => {
    try {
      const tmp = await User.find({ username: req.params.id });
      return res.status(201).send(tmp);
    } catch (e) {
      console.log(e);
      return res.status(500).send("Error!");
    }
  },
  delete: async (req, res) => {
    try {
      const tmp = await User.findByIdAndDelete(req.params.id);
      const isPhotoDeleted = users.deleteUserProfile(tmp);
      if (isPhotoDeleted) {
        return res
          .status(201)
          .send("Election and photo file deleted successfully");
      } else {
        return res.status(500).send("Error deleting photo file");
      }
    } catch (e) {
      console.log(e);
      return res.status(500).send("Error!");
    }
  },

  edit: async (req, res) => {
    const tmp = await User.findById(req.params.id);
    const isPhotoDeleted = users.deleteUserProfile(tmp);
    if (!isPhotoDeleted) {
      return res.status(500).send("Error updating User");
    }
    upload(req, res, async function (err) {
      if (err instanceof multer.MulterError) {
        return res.status(500).json(err);
      } else if (err) {
        return res.status(500).json(err);
      }
      try {
        const user = {
          username: req.body.username,
          email: req.body.email,
          mobile: req.body.mobile,
          fname: req.body.fname,
          lname: req.body.lname,
        };
        const tmp = await User.findByIdAndUpdate(req.params.id, user);
        return res.status(201).send("User Updated Successfully");
      } catch (e) {
        console.log(e);
        return res.status(500).send("error");
      }
    });
  },
};

//Candidate
export const candidateRegister = {
  validator: async (req, res, next) => {
    next();
  },
  controller: async (req, res) => {
    const candidate = await Candidate.create({
      username: req.body.username,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      dob: req.body.dob,
      qualification: req.body.qualification,
      join: req.body.join,
      location: req.body.location,
      description: req.body.description,
    });
    return res.status(201).send("Candidate Added");
  },
};

export const candidates = {
  getCandidates: async (req, res) => {
    try {
      const data = await Candidate.find();
      return res.status(201).send(data);
    } catch (e) {
      return res.status(500).send("Error fetching candidates: " + e.message);
    }
  },
  register: async (req, res) => {
    try {
      if (!req.body.username) {
        return res.status(400).send("Username is required.");
      }
      const existing = await Candidate.findOne({ username: req.body.username });
      if (existing) {
        return res
          .status(409)
          .send(`Candidate with username '${req.body.username}' already exists.`);
      }

      const candidate = await Candidate.create({
        username: req.body.username,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        dob: req.body.dob,
        qualification: req.body.qualification,
        join: req.body.join,
        location: req.body.location,
        description: req.body.description,
      });
      return res.status(201).send("Candidate Added");
    } catch (err) {
      console.error("Candidate creation error:", err);
      return res.status(500).send("Candidate registration failed: " + (err.message || err));
    }
  },
  getCandidate: async (req, res) => {
    try {
      const data = await Candidate.findOne({ username: req.params.username });
      if (data == null) {
        return res.status(404).send("Candidate Not Found");
      }
      return res.status(201).send(data);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  delete: async (req, res) => {
    try {
      const data = await Candidate.findByIdAndDelete(req.params.id);
      return res.status(201).send("Candidate Deleted Successfully");
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
};

export const phase = {
  controller: async (req, res) => {
    const data = await Election.findByIdAndUpdate(req.params.id, {
      currentPhase: req.body.currentPhase,
    });
    // console.log(data);
    return res.status(201).send(data);
  },
};

//Election

export const elections = {
  controller: async (req, res) => {
    try {
      const tmp = await Election.find();
      return res.status(201).send(tmp);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  register: async (req, res) => {
    try {
      if (!req.body.name) {
        return res.status(400).send("Election name is required.");
      }
      const existing = await Election.findOne({ name: req.body.name });
      if (existing) {
        return res
          .status(409)
          .send(`Election with name '${req.body.name}' already exists.`);
      }

      const newElection = await Election.create({
        name: req.body.name,
        candidates: req.body.candidates || [],
        currentPhase: req.body.currentPhase || "voting",
      });
      return res.status(201).send("Election Successfully Added");
    } catch (e) {
      console.error("Election creation error:", e);
      return res.status(500).send("Internal Error: " + (e.message || e));
    }
  },
  getElection: async (req, res) => {
    try {
      const data = await Election.findById(req.params.id);
      return res.status(201).send(data);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  voting: async (req, res) => {
    try {
      const tmp = await Election.find({ currentPhase: "voting" });
      return res.status(201).send(tmp);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  result: async (req, res) => {
    try {
      const tmp = await Election.find({ currentPhase: "result" });
      return res.status(201).send(tmp);
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
  delete: async (req, res) => {
    try {
      const tmp = await Election.findByIdAndDelete(req.params.id);
      return res.status(201).send("Election Deleted Successfully");
    } catch (e) {
      return res.status(500).send("Error");
    }
  },
};

const sendMail = async (mailContent, mailSubject, user) => {
  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAILPASSWORD,
    },
  });

  var mailOptions = {
    from: process.env.EMAIL,
    to: user.email,
    subject: mailSubject,
    text: mailContent,
  };

  await transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      return false;
    } else {
      return true;
    }
  });
};

export const a = {
  sc: async (req, res) => {
    try {
      const serverDir = path.resolve(__dirname, "..");
      let pythonPath = "python3";

      if (process.platform === "darwin") {
        const macCandidates = [
          path.resolve(serverDir, "venv-mac", "bin", "python3"),
          path.resolve(serverDir, "venv-mac", "bin", "python"),
          path.resolve(serverDir, "venv", "bin", "python3"),
          path.resolve(serverDir, "venv", "bin", "python"),
          "/opt/homebrew/bin/python3",
          "/usr/local/bin/python3",
        ];
        for (const p of macCandidates) {
          if (fs.existsSync(p)) {
            pythonPath = p;
            break;
          }
        }
      } else if (process.platform === "win32") {
        const winCandidates = [
          path.resolve(serverDir, "venv", "Scripts", "python.exe"),
          path.resolve(serverDir, "venv-mac", "Scripts", "python.exe"),
          "python",
        ];
        for (const p of winCandidates) {
          if (fs.existsSync(p)) {
            pythonPath = p;
            break;
          }
        }
      } else {
        // Linux / Docker container runtime
        const linuxCandidates = [
          path.resolve(serverDir, "venv", "bin", "python3"),
          path.resolve(serverDir, "venv", "bin", "python"),
          "/usr/bin/python3",
          "/usr/local/bin/python3",
        ];
        for (const p of linuxCandidates) {
          if (fs.existsSync(p)) {
            pythonPath = p;
            break;
          }
        }
      }

      const options = {
        pythonPath: pythonPath,
        scriptPath: __dirname,
      };

      const shell = new PythonShell("fr.py", options);
      let responded = false;
      let outputLines = [];

      // Protect against unhandled child_process error events which crash Node
      shell.on("error", function (err) {
        console.error("PythonShell process error:", err);
        if (!responded) {
          responded = true;
          const errStr = (err.message || "") + " " + (err.stack || "");
          if (
            errStr.includes("Camera access has been denied") ||
            errStr.includes("Could not open video device") ||
            errStr.includes("tccutil")
          ) {
            return res
              .status(403)
              .send(
                "Camera access denied. Please grant Camera permission in macOS System Settings > Privacy & Security > Camera."
              );
          }
          if (
            errStr.includes("No module named 'cv2'") ||
            errStr.includes("No module named 'face_recognition'")
          ) {
            return res
              .status(500)
              .send(
                "Python biometric dependencies (OpenCV/face_recognition) not found in this environment. Run the backend directly on host macOS with venv-mac or disable biometric recognition in client/src/Data/Variables.jsx."
              );
          }
          return res
            .status(500)
            .send("Biometric verification error: " + (err.message || "Failed to execute Python process"));
        }
      });

      shell.on("message", function (message) {
        outputLines.push(message);
      });

      shell.end(function (err) {
        if (responded) return;
        responded = true;

        if (err) {
          console.error("PythonShell End Error:", err);
          const errStr = (err.message || "") + " " + (err.stack || "");
          if (
            errStr.includes("Camera access has been denied") ||
            errStr.includes("Could not open video device") ||
            errStr.includes("tccutil")
          ) {
            return res
              .status(403)
              .send(
                "Camera access denied. Please grant Camera permission in macOS System Settings > Privacy & Security > Camera for the application running the server (e.g., Terminal, VS Code, iTerm)."
              );
          }
          if (
            errStr.includes("No module named 'cv2'") ||
            errStr.includes("No module named 'face_recognition'")
          ) {
            return res
              .status(500)
              .send(
                "Python biometric dependencies (OpenCV/face_recognition) not found in this container environment. Run the backend directly on host macOS with venv-mac or set isFaceRecognitionEnable = false in client/src/Data/Variables.jsx."
              );
          }
          return res
            .status(500)
            .send("Biometric verification error: " + (err.message || "Failed to execute Python recognition script"));
        }

        let matchedUser = null;
        for (const line of outputLines) {
          if (line.startsWith("RESULT:")) {
            matchedUser = line.replace("RESULT:", "").trim();
            break;
          }
        }
        if (!matchedUser) {
          for (const line of outputLines) {
            const match = line.match(/Most common detected face:\s*([^\s]+)/);
            if (match) {
              matchedUser = match[1];
              break;
            }
          }
        }

        if (matchedUser === "ERROR_CAMERA_ACCESS_DENIED") {
          return res
            .status(403)
            .send(
              "Camera access denied or webcam not detected. Please grant Camera permission in macOS System Settings > Privacy & Security > Camera for your Terminal / IDE."
            );
        }

        if (matchedUser === "ERROR_NO_REGISTERED_FACES") {
          return res
            .status(400)
            .send("No registered voter facial profiles found. Please register a voter profile first.");
        }

        if (matchedUser && matchedUser !== "No face detected") {
          return res.status(201).send(matchedUser);
        } else {
          return res
            .status(404)
            .send("No face Match Found. Please position your face clearly in front of the webcam.");
        }
      });
    } catch (outerErr) {
      console.error("Controller Error:", outerErr);
      return res.status(500).send("Biometric Server Error: " + (outerErr.message || outerErr));
    }
  },
};

//Voting Mail

export const votingMail = {
  send: async (req, res) => {
    const mailContent =
      "Thank You For The Voting but if it's not you contact admin@votingsystem.com";

    const mailSubject = "Voting Success";

    const findUser = await User.findOne({ _id: req.body.id });

    if (sendMail(mailContent, mailSubject, findUser)) {
      return res.status(201).send("Email Sent");
    } else {
      return res.status(301).send("Email Sending Failed");
    }
  },
};
