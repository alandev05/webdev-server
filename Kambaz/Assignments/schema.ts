import mongoose from "mongoose";
// Assignments belong to one course (collection plus course foreign key).
// Dates stay strings (YYYY-MM-DD) because the editor binds them to
// <input type="date">, which needs exactly that format.
const schema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    course: String,
    description: String,
    points: Number,
    due: String,
    available: String,
    until: String,
  },
  { collection: "assignments" },
);
export default schema;
