import { singup } from "../models/singUp.js";

const singUp = async (req, res) => {
  const { email, name, password } = req.body;
  try {
    const newSingup = new singup({ name, email, password });

    const checkingUniqueEmail = await singup.findOne({ email });

    if (checkingUniqueEmail)
      return res.status(400).json({ msg: "email alreay exist" });

    await newSingup.save();
    res.json({ msg: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default singUp;
