import { singup } from "../models/singUp.js";

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await singup.findOne({email});
    if (!user) return res.status(400).json({ msg: "user not found" });

    const isMatch = (await password) === user.password;

    if (!isMatch) return res.status(400).json({ msg: "invalid password" });

    res.json({user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default login;