import { configureStore } from "@reduxjs/toolkit";

import superAuthReducer from "../features/auth/superAuthSlice.js";
import adminAuthReducer from "../features/auth/adminAuthSlice.js"
import teacherAuthReducer from "../features/auth/teacherAuthSlice.js"
import principalAuthReducer from "../features/auth/principalAuthSlice.js"
import accountantAuthReducer from "../features/auth/accountantAuthSlice.js";
import graphuraAuthReducer from "../features/auth/graphuraAuthSlice.js";

import superAdminReducer from "../features/superAdmin/superAdminSlice.js"
import adminReducer from "../features/admin/adminSlice.js"

//store for redux toolkit
export const store = configureStore({
  reducer: {
    superAuth: superAuthReducer,
    adminAuth: adminAuthReducer,
    teacherAuth: teacherAuthReducer,
    principalAuth: principalAuthReducer,
    accountantAuth: accountantAuthReducer,
    graphuraAuth: graphuraAuthReducer,
    
    superAdmin: superAdminReducer,
    admin: adminReducer,
  },
});