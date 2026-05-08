import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api.js"

// Get School Requests
export const getSchoolRequests = createAsyncThunk(
    "superAdmin/getSchoolRequests",
    async (status = "all", thunkAPI) => {
        try {
            const res = await api.get(`/super-admin/requests?status=${status}`);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// Accept School Request
export const acceptSchoolRequest = createAsyncThunk(
    "superAdmin/acceptSchoolRequest",
    async (id, thunkAPI) => {
        try {
            const res = await api.post(`/super-admin/requests/${id}/accept`);
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// Reject School Request
export const rejectSchoolRequest = createAsyncThunk(
    "superAdmin/rejectSchoolRequest",
    async ({ id, reason }, thunkAPI) => {
        try {
            const res = await api.post(`/super-admin/requests/${id}/reject`, { reason });
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// Update Profile (name + photo)
export const updateSuperAdminProfile = createAsyncThunk(
    "superAdmin/updateProfile",
    async (formData, thunkAPI) => {
        try {
            const res = await api.patch("/super-admin/profile", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// Get Dashboard Analytics
export const getDashboardAnalytics = createAsyncThunk(
    "superAdmin/getDashboardAnalytics",
    async (_, thunkAPI) => {
        try {
            const res = await api.get("/super-admin/dashboard");
            return res.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data);
        }
    }
);

// -------------------- SLICE -------------------- //

const superAdminSlice = createSlice({
    name: "superAdmin",
    initialState: {
        requests: [],
        loading: false,
        error: null,
        message: null,
        dashboard: null,
    },
    reducers: {
        clearError: (state) => { state.error = null; },
        clearMessage: (state) => { state.message = null; },
    },
    extraReducers: (builder) => {
        builder
            // -------- GET REQUESTS --------
            .addCase(getSchoolRequests.fulfilled, (state, action) => {
                state.requests = action.payload.data;
            })

            // -------- ACCEPT REQUEST --------
            .addCase(acceptSchoolRequest.fulfilled, (state, action) => {
                const { loginId } = action.payload;
                state.requests = state.requests.map((r) =>
                    r.loginId === loginId ? { ...r, status: "accepted" } : r
                );
                state.message = action.payload.message;
            })

            // -------- REJECT REQUEST --------
            .addCase(rejectSchoolRequest.fulfilled, (state, action) => {
                state.requests = state.requests.map((r) =>
                    r._id === action.meta.arg.id ? { ...r, status: "rejected" } : r
                );
                state.message = action.payload.message;
            })

            // -------- UPDATE PROFILE --------
            .addCase(updateSuperAdminProfile.fulfilled, (state, action) => {
                state.message = action.payload.message;
            })

            // -------- GET DASHBOARD ANALYTICS --------
            .addCase(getDashboardAnalytics.fulfilled, (state, action) => {
                state.dashboard = action.payload.data;
            })

            // -------- GLOBAL LOADING --------
            .addMatcher(
                (action) => action.type.startsWith("superAdmin/") && action.type.endsWith("/pending"),
                (state) => {
                    state.loading = true;
                    state.error = null;
                    state.message = null;
                }
            )

            // -------- GLOBAL ERROR --------
            .addMatcher(
                (action) => action.type.startsWith("superAdmin/") && action.type.endsWith("/rejected"),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload?.message || "Something went wrong";
                }
            )

            // -------- GLOBAL FULFILLED --------
            .addMatcher(
                (action) => action.type.startsWith("superAdmin/") && action.type.endsWith("/fulfilled"),
                (state) => { state.loading = false; }
            );
    },
});

export const { clearError, clearMessage } = superAdminSlice.actions;
export default superAdminSlice.reducer;