// functions/src/index.ts

import {onUserCreate} from "firebase-functions/v2/auth";
import * as logger from "firebase-functions/logger";
import {initializeApp} from "firebase-admin/app";
import {getFirestore} from "firebase-admin/firestore";

// Initialize the Firebase Admin SDK
initializeApp();

// This is the v2 function that will trigger every time a new user is created.
export const createUserProfile = onUserCreate(async (user) => {
  const {uid, email} = user.data;
  logger.info(`New user signed up: ${uid}, Email: ${email}`);

  const newUserProfile = {
    email: email,
    companyName: "",
    gstin: "",
    verificationStatus: "Pending",
    createdAt: new Date(),
  };

  try {
    const db = getFirestore();
    await db.collection("users").doc(uid).set(newUserProfile);
    logger.info(`Successfully created profile for user: ${uid}`);
  } catch (error) {
    logger.error(`Error creating user profile for ${uid}:`, error);
  }
});