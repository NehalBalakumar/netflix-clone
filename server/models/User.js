import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    default: "User"
  }
});

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    profiles: [profileSchema]
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
