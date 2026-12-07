// Optional helper: imports the Kambaz JSON files into the database named by
// DATABASE_CONNECTION_STRING, the same thing Compass "Import JSON" does.
// A collection that already has documents is left alone, so this never
// overwrites data. Run with: npm run seed
import "dotenv/config";
import mongoose from "mongoose";
import users from "../Kambaz/Database/users.json";
import courses from "../Kambaz/Database/courses.json";
import modules from "../Kambaz/Database/modules.json";
import assignments from "../Kambaz/Database/assignments.json";
import enrollments from "../Kambaz/Database/enrollments.json";

const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING || "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);
const db = mongoose.connection.db;
const files = { users, courses, modules, assignments, enrollments };
for (const [name, documents] of Object.entries(files)) {
  const collection = db.collection(name);
  const count = await collection.countDocuments();
  if (count > 0) {
    console.log(`${name}: already has ${count} documents, skipped`);
    continue;
  }
  await collection.insertMany(documents as never[]);
  console.log(`${name}: imported ${documents.length} documents`);
}
await mongoose.disconnect();
