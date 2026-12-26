const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)
  : require("./serviceAccountKey.json");

initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

const app = express();

app.use(cors());
app.use(express.json());

// Backend test
app.get("/", (req, res) => {
  res.json({
    message: "Food Waste Backend Running!",
    firebase: "Connected"
  });
});

// Firestore test
app.get("/test-db", async (req, res) => {
  try {
    await db.collection("connectionTest").add({
      message: "Firestore connected",
      createdAt: new Date()
    });

    res.json({ success: true, message: "Firestore connected!" });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});
// Add food donation
app.post("/api/donations", async (req, res) => {
  try {
    const {
      foodName,
      quantity,
      donorName,
      location,
      expiryTime
    } = req.body;

    if (!foodName || !quantity || !donorName || !location) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const donation = await db.collection("donations").add({
      foodName,
      quantity,
      donorName,
      location,
      expiryTime: expiryTime || "",
      status: "Available",
      createdAt: new Date()
    });

    res.json({
      success: true,
      message: "Food donation added!",
      id: donation.id
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
app.get("/api/donations", async (req, res) => {
  try {
    const snapshot = await db.collection("donations").get();

    const donations = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.json({ success: true, donations });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
app.patch("/api/donations/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Available", "Collected", "Expired"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    await db.collection("donations").doc(req.params.id).update({
      status
    });

    res.json({
      success: true,
      message: "Donation status updated!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Firebase Admin connected!");
  });
}

module.exports = app;