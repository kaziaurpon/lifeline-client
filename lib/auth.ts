import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

// The client connects lazily, so the build works without a database.
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017");

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.MONGODB_DB || "lifeline")),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    modelName: "users", // the API reads the same collection
    additionalFields: {
      bloodGroup: { type: "string", required: true },
      district: { type: "string", required: true },
      upazila: { type: "string", required: true },
      // input: false stops anyone choosing their own role or status
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
    },
  },
  plugins: [jwt(), nextCookies()],
});
