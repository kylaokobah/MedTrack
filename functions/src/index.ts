// functions/src/index.ts
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import express from "express";

functions.setGlobalOptions({ region: "us-east4" }); // <— default region
admin.initializeApp();

const app = express();

// Health check
app.get("/api/ping", (_req, res) => {
  res.status(200).send("Smart Package Logging backend is live!");
});

// Single HTTPS function serving all /api/* routes
export const server = functions.https.onRequest(app);

// (Optional) keep a simple ping function too, now in us-east4:
export const ping = functions.https.onRequest((req, res) => {
  res.status(200).send("ok");
});