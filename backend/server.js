import 'dotenv/config';

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/database.js";
import { checkMaintenanceMode } from "./middleware/maintenanceMiddleware.js";

import superAdminRoutes from "./routes/superAdmin/superAdminRoutes.js";
import financeRoutes from "./routes/superAdmin/financeRoutes.js";
import pendingDuesRoutes from "./routes/superAdmin/pendingDuesRoutes.js";
import feeStructureRoutes from "./routes/superAdmin/feeStructureRoutes.js";
import feeWaiverRoutes from "./routes/superAdmin/feeWaiverRoutes.js";

import schoolRequestRoutes from "./routes/school/schoolRoutes.js";
import adminRoutes from "./routes/admin/adminRoutes.js";
import examRoutes from "./routes/admin/examRoutes.js";
import classRoutes from "./routes/admin/classRoutes.js";
import subjectRoutes from "./routes/admin/subjectRoutes.js";
import teacherRoutes from "./routes/teacher/teacherRoutes.js";
import testRoutes from "./test/testMailRoute.js"
import noticeRoutes from "./routes/admin/noticeRoutes.js";
import taskRoutes from "./routes/admin/taskRoutes.js";
import principalRoutes from "./routes/principal/principalRoutes.js"
import graphuraRoutes from "./routes/graphura/graphuraRoute.js"

//importing auth routers
import superAuthRoutes from "./routes/auth/superRoute.js"
import adminAuthRoutes from "./routes/auth/adminRoute.js"
import principalAuthRoutes from "./routes/auth/principalRoute.js"
import teacherAuthRoutes from "./routes/auth/teacherRoute.js";
import accountantAuthRoutes from "./routes/auth/accountantRoute.js"
import graphuraAuthRoutes from "./routes/auth/graphuraRoutes.js"

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));


// Cookie parser
app.use(cookieParser());

// Global system maintenance check (blocks non-admin traffic if maintenance is actively engaged via Graphura Admin System Settings)
app.use(checkMaintenanceMode);

// Enable CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  credentials: true
}));

//public routes
app.use('/api/school', schoolRequestRoutes);

// auth routers
app.use('/api/auth/super-admin', superAuthRoutes);
app.use('/api/auth/admin', adminAuthRoutes);
app.use('/api/auth/teacher', teacherAuthRoutes);
app.use('/api/auth/principal', principalAuthRoutes);
app.use('/api/auth/accountant', accountantAuthRoutes);
app.use('/api/auth/graphura', graphuraAuthRoutes);

app.use('/api/super-admin', superAdminRoutes);

// Super Admin Explicit Finance Routes
app.use('/api/super-admin/finance', financeRoutes);
app.use('/api/super-admin/finance/pending-dues', pendingDuesRoutes);
app.use('/api/super-admin/finance/fee-structures', feeStructureRoutes);
app.use('/api/super-admin/finance/waiver-policies', feeWaiverRoutes);
// Mount class and subject routes BEFORE admin routes to ensure they take precedence
app.use("/api/admin/classes", classRoutes);
app.use("/api/admin/subjects", subjectRoutes);
app.use("/api/admin/exam", examRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/notice", noticeRoutes);
app.use("/api/admin/task", taskRoutes);

app.use("/api/principal", principalRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/test", testRoutes);
app.use("/api/graphura", graphuraRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'School Management System API',
    version: '1.0.0',
    endpoints: {
      register: '/api/superadmin/register',
      login: '/api/superadmin/login',
      logout: '/api/superadmin/logout',
      profile: '/api/superadmin/me',
      updatePassword: '/api/superadmin/updatepassword',
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Handle 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port ${PORT}`);
});

process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close(() => process.exit(1));
});