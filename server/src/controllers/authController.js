// server/src/controllers/authController.js
export const register = async (req, res) => {
  try {
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    res.status(200).json({ message: "Login successful", token: "dummy-token" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    res.status(200).json({ message: "Profile fetched successfully", user: req.user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
