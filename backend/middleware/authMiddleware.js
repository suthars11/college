import jwt from "jsonwebtoken";
import User from "../models/users/user.model.js";
import Organization from "../models/organization/Organization.js";
import GraphuraAdmin from "../models/graphura/GraphuraAdmin.js"; // add this
import SuperAdmin from "../models/superAdmin/SuperAdmin.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    if (req.cookies?.token) {
      token = req.cookies.token;
    } else if (req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not logged in"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.role = decoded?.role;

    let user;

    if (decoded.role === "graphura_admin") {           // add this block
      user = await GraphuraAdmin.findById(decoded.id);
    }
    else if (decoded.role === "superadmin") {
      user = await Organization.findById(decoded.id);
      if (user) {
        req.superAdminProfile = await SuperAdmin.findById(decoded.superAdminId);
      }
    } else {
      user = await User.findById(decoded.id).populate("school");
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    // Check if graphura_admin is active
    if (decoded.role === "graphura_admin" && !user.isActive) {  // add this
      return res.status(403).json({
        success: false,
        message: "Account is inactive"
      });
    }

    // Check if superadmin is active
    if (decoded.role === "superadmin" && user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: `Organization account is ${user.status}`
      });
    }

    // Check if user/admin account is active
    if (decoded.role !== "superadmin" && decoded.role !== "graphura_admin" && user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Account is inactive"
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    const role = req.role || req.user?.role;

    if (!role || !roles.includes(role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    next();
  };
};