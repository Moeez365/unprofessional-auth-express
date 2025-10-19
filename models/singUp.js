import mongoose from "mongoose";

const SingUpSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
  password: String,
});

export const singup = mongoose.model("singup", SingUpSchema)