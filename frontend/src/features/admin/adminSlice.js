import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api.js";

// ─── Async Thunks ─────────────────────────────────────────────────────────────

export const getDashboardStats = createAsyncThunk(
    "admin/getDashboardStats",
    async (_, thunkAPI) => {
        try {
            const res = await api.get("/admin/dashboard-stats");
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const addStudent = createAsyncThunk(
    "admin/addStudent",
    async (studentData, thunkAPI) => {
        try {
            const res = await api.post("/admin/students", studentData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const addSubject = createAsyncThunk(
    "admin/addSubject",
    async (subjectData, thunkAPI) => {
        try {
            const res = await api.post("/admin/subjects", subjectData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const addStaff = createAsyncThunk(
    "admin/addStaff",
    async (staffData, thunkAPI) => {
        try {
            const res = await api.post("/admin/staff", staffData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const updatePreviousStats = createAsyncThunk(
    "admin/updatePreviousStats",
    async (statsData, thunkAPI) => {
        try {
            const res = await api.put("/admin/previous-stats", statsData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const updateAdminProfile = createAsyncThunk(
    "admin/updateProfile",
    async (profileData, thunkAPI) => {
        try {
            const res = await api.put("/admin/profile/update", profileData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const changeAdminPassword = createAsyncThunk(
    "admin/changePassword",
    async (passwordData, thunkAPI) => {
        try {
            const res = await api.put("/admin/change-password", passwordData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const getAdminSettings = createAsyncThunk(
    "admin/getSettings",
    async (_, thunkAPI) => {
        try {
            const res = await api.get("/admin/settings");
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const updateAdminSettings = createAsyncThunk(
    "admin/updateSettings",
    async (settingsData, thunkAPI) => {
        try {
            const res = await api.put("/admin/settings/update", settingsData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const getAllTeachers = createAsyncThunk(
    "admin/getAllTeachers",
    async (_, thunkAPI) => {
        try {
            const res = await api.get("/admin/teacher");
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const createTeacher = createAsyncThunk(
    "admin/createTeacher",
    async (teacherData, thunkAPI) => {
        try {
            const res = await api.post("/admin/teacher/", teacherData);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const assignTeacher = createAsyncThunk(
    "admin/assignTeacher",
    async ({ id, assignedClass, subjects }, thunkAPI) => {
        try {
            const res = await api.patch(`/admin/teacher/${id}/assign`, { assignedClass, subjects });
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const updateTeacher = createAsyncThunk(
    "admin/updateTeacher",
    async ({ id, ...updates }, thunkAPI) => {
        try {
            const res = await api.patch(`/admin/teacher/${id}`, updates);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

export const deleteTeacher = createAsyncThunk(
    "admin/deleteTeacher",
    async (id, thunkAPI) => {
        try {
            const res = await api.delete(`/admin/teacher/${id}`);
            return { ...res.data, id };
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState = {
    dashboardStats: null,
    students: [],
    subjects: [],
    staff: [],
    previousStats: null,
    profile: null,
    settings: null,
    teachers: [],
    message: null,

    loading: {
        dashboardStats: false,
        addStudent: false,
        addSubject: false,
        addStaff: false,
        previousStats: false,
        updateProfile: false,
        changePassword: false,
        settings: false,
        getAllTeachers: false,
        createTeacher: false,
        assignTeacher: false,
        updateTeacher: false,
        deleteTeacher: false,
    },

    error: {
        dashboardStats: null,
        addStudent: null,
        addSubject: null,
        addStaff: null,
        previousStats: null,
        updateProfile: null,
        changePassword: null,
        settings: null,
        getAllTeachers: null,
        createTeacher: null,
        assignTeacher: null,
        updateTeacher: null,
        deleteTeacher: null,
    },
};

// ─── Slice ────────────────────────────────────────────────────────────────────

const adminSlice = createSlice({
    name: "admin",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = { ...initialState.error };
        },
        clearMessage: (state) => {
            state.message = null;
        },
    },
    extraReducers: (builder) => {
        builder

            // ── Dashboard Stats ───────────────────────────────────────────
            .addCase(getDashboardStats.pending, (state) => {
                state.loading.dashboardStats = true;
                state.error.dashboardStats = null;
            })
            .addCase(getDashboardStats.fulfilled, (state, action) => {
                state.loading.dashboardStats = false;
                state.dashboardStats = action.payload.data;
            })
            .addCase(getDashboardStats.rejected, (state, action) => {
                state.loading.dashboardStats = false;
                state.error.dashboardStats = action.payload?.message;
            })

            // ── Add Student ───────────────────────────────────────────────
            .addCase(addStudent.pending, (state) => {
                state.loading.addStudent = true;
                state.error.addStudent = null;
            })
            .addCase(addStudent.fulfilled, (state, action) => {
                state.loading.addStudent = false;
                if (action.payload.data) state.students.push(action.payload.data);
                state.message = action.payload.message;
            })
            .addCase(addStudent.rejected, (state, action) => {
                state.loading.addStudent = false;
                state.error.addStudent = action.payload?.message;
            })

            // ── Add Subject ───────────────────────────────────────────────
            .addCase(addSubject.pending, (state) => {
                state.loading.addSubject = true;
                state.error.addSubject = null;
            })
            .addCase(addSubject.fulfilled, (state, action) => {
                state.loading.addSubject = false;
                if (action.payload.data) state.subjects.push(action.payload.data);
                state.message = action.payload.message;
            })
            .addCase(addSubject.rejected, (state, action) => {
                state.loading.addSubject = false;
                state.error.addSubject = action.payload?.message;
            })

            // ── Add Staff ─────────────────────────────────────────────────
            .addCase(addStaff.pending, (state) => {
                state.loading.addStaff = true;
                state.error.addStaff = null;
            })
            .addCase(addStaff.fulfilled, (state, action) => {
                state.loading.addStaff = false;
                if (action.payload.data) state.staff.push(action.payload.data);
                state.message = action.payload.message;
            })
            .addCase(addStaff.rejected, (state, action) => {
                state.loading.addStaff = false;
                state.error.addStaff = action.payload?.message;
            })

            // ── Update Previous Stats ─────────────────────────────────────
            .addCase(updatePreviousStats.pending, (state) => {
                state.loading.previousStats = true;
                state.error.previousStats = null;
            })
            .addCase(updatePreviousStats.fulfilled, (state, action) => {
                state.loading.previousStats = false;
                state.previousStats = action.payload.data;
                state.message = action.payload.message;
            })
            .addCase(updatePreviousStats.rejected, (state, action) => {
                state.loading.previousStats = false;
                state.error.previousStats = action.payload?.message;
            })

            // ── Update Profile ────────────────────────────────────────────
            .addCase(updateAdminProfile.pending, (state) => {
                state.loading.updateProfile = true;
                state.error.updateProfile = null;
            })
            .addCase(updateAdminProfile.fulfilled, (state, action) => {
                state.loading.updateProfile = false;
                state.profile = action.payload.data;
                state.message = action.payload.message;
            })
            .addCase(updateAdminProfile.rejected, (state, action) => {
                state.loading.updateProfile = false;
                state.error.updateProfile = action.payload?.message;
            })

            // ── Change Password ───────────────────────────────────────────
            .addCase(changeAdminPassword.pending, (state) => {
                state.loading.changePassword = true;
                state.error.changePassword = null;
            })
            .addCase(changeAdminPassword.fulfilled, (state, action) => {
                state.loading.changePassword = false;
                state.message = action.payload.message;
            })
            .addCase(changeAdminPassword.rejected, (state, action) => {
                state.loading.changePassword = false;
                state.error.changePassword = action.payload?.message;
            })

            // ── Get Settings ──────────────────────────────────────────────
            .addCase(getAdminSettings.pending, (state) => {
                state.loading.settings = true;
                state.error.settings = null;
            })
            .addCase(getAdminSettings.fulfilled, (state, action) => {
                state.loading.settings = false;
                state.settings = action.payload.data;
            })
            .addCase(getAdminSettings.rejected, (state, action) => {
                state.loading.settings = false;
                state.error.settings = action.payload?.message;
            })

            // ── Update Settings ───────────────────────────────────────────
            .addCase(updateAdminSettings.pending, (state) => {
                state.loading.settings = true;
                state.error.settings = null;
            })
            .addCase(updateAdminSettings.fulfilled, (state, action) => {
                state.loading.settings = false;
                state.settings = action.payload.data;
                state.message = action.payload.message;
            })
            .addCase(updateAdminSettings.rejected, (state, action) => {
                state.loading.settings = false;
                state.error.settings = action.payload?.message;
            })

            // ── Get All Teachers ──────────────────────────────────────────
            .addCase(getAllTeachers.pending, (state) => {
                state.loading.getAllTeachers = true;
                state.error.getAllTeachers = null;
            })
            .addCase(getAllTeachers.fulfilled, (state, action) => {
                state.loading.getAllTeachers = false;
                state.teachers = action.payload.teachers;
            })
            .addCase(getAllTeachers.rejected, (state, action) => {
                state.loading.getAllTeachers = false;
                state.error.getAllTeachers = action.payload?.message;
            })

            // ── Create Teacher ────────────────────────────────────────────
            .addCase(createTeacher.pending, (state) => {
                state.loading.createTeacher = true;
                state.error.createTeacher = null;
            })
            .addCase(createTeacher.fulfilled, (state, action) => {
                state.loading.createTeacher = false;
                state.teachers.unshift(action.payload.teacher);
                state.message = action.payload.message;
            })
            .addCase(createTeacher.rejected, (state, action) => {
                state.loading.createTeacher = false;
                state.error.createTeacher = action.payload?.message;
            })

            // ── Assign Teacher ────────────────────────────────────────────
            .addCase(assignTeacher.pending, (state) => {
                state.loading.assignTeacher = true;
                state.error.assignTeacher = null;
            })
            .addCase(assignTeacher.fulfilled, (state, action) => {
                state.loading.assignTeacher = false;
                const updated = action.payload.teacher;
                const index = state.teachers.findIndex(t => t._id === updated._id);
                if (index !== -1) state.teachers[index] = updated;
                state.message = action.payload.message;
            })
            .addCase(assignTeacher.rejected, (state, action) => {
                state.loading.assignTeacher = false;
                state.error.assignTeacher = action.payload?.message;
            })

            // ── Update Teacher ────────────────────────────────────────────
            .addCase(updateTeacher.pending, (state) => {
                state.loading.updateTeacher = true;
                state.error.updateTeacher = null;
            })
            .addCase(updateTeacher.fulfilled, (state, action) => {
                state.loading.updateTeacher = false;
                const updated = action.payload.teacher;
                const index = state.teachers.findIndex(t => t._id === updated._id);
                if (index !== -1) state.teachers[index] = updated;
                state.message = action.payload.message;
            })
            .addCase(updateTeacher.rejected, (state, action) => {
                state.loading.updateTeacher = false;
                state.error.updateTeacher = action.payload?.message;
            })

            // ── Delete Teacher ────────────────────────────────────────────
            .addCase(deleteTeacher.pending, (state) => {
                state.loading.deleteTeacher = true;
                state.error.deleteTeacher = null;
            })
            .addCase(deleteTeacher.fulfilled, (state, action) => {
                state.loading.deleteTeacher = false;
                state.teachers = state.teachers.filter(t => t._id !== action.payload.id);
                state.message = action.payload.message;
            })
            .addCase(deleteTeacher.rejected, (state, action) => {
                state.loading.deleteTeacher = false;
                state.error.deleteTeacher = action.payload?.message;
            });
    },
});

export const { clearError, clearMessage } = adminSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectAdminLoading = (state) => state.admin.loading;
export const selectAdminError = (state) => state.admin.error;
export const selectAdminMessage = (state) => state.admin.message;
export const selectDashboardStats = (state) => state.admin.dashboardStats;
export const selectTeachers = (state) => state.admin.teachers;
export const selectAdminProfile = (state) => state.admin.profile;
export const selectAdminSettings = (state) => state.admin.settings;
export const selectStudents = (state) => state.admin.students;
export const selectSubjects = (state) => state.admin.subjects;
export const selectStaff = (state) => state.admin.staff;

export default adminSlice.reducer;