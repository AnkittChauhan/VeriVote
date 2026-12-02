const host = typeof window !== "undefined" ? window.location.hostname : "localhost";

export const serverLink = `http://${host}:1322/api/auth/`;
export const clientLink = `http://${host}:3000/`;
export const phases = ["init", "voting", "result"];
export const isFaceRecognitionEnable = true;
//false: No camera access
//true: Camera access
