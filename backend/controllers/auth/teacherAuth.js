import User from "../../models/users/user.model.js";

export const loginTeacher = async (req, res) => {
  try {
    const { loginId, password } = req.body;

    const user = await User.findByLogin(loginId);

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid Login ID" });
    }

    if (user.role !== "teacher") {
      return res.status(403).json({ success: false, message: "Access denied. Not a teacher." });
    }

    if (!user.isActiveUser()) {
      return res.status(403).json({ success: false, message: "Account is inactive. Contact your administrator." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid Password" });
    }

    const token = user.generateToken();

    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.status(200).json({
      success: true,
      role: "teacher",
      token,
      user: {
        id: user._id,
        name: user.name,
        loginId: user.loginId,
        role: user.role,
        school: user.school,
        profileId: user.profileId
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logoutTeacher = async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });
  res.status(200).json({ success: true, message: "Logged out successfully" });
};

export const getTeacher = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const userData = req.user.toObject ? req.user.toObject() : { ...req.user };
    delete userData.password;

    res.status(200).json({ success: true, data: userData });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};