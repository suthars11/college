import api from "../api";

// ─── Organization Requests ────────────────────────────────────────────────────

export const fetchOrganizationRequests = (params = {}) =>
    api.get("/graphura/organization-requests", { params });

export const fetchOrganizationRequestById = (id) =>
    api.get(`/graphura/organization-requests/${id}`);

export const fetchOrganizationRequestStats = () =>
    api.get("/graphura/organization-requests/stats");

export const fetchPlatformAnalytics = () =>
    api.get("/graphura/analytics");

export const approveOrganizationRequest = (id) =>
    api.patch(`/graphura/organization-requests/${id}/accept`);

export const rejectOrganizationRequest = (id, reason) =>
    api.patch(`/graphura/organization-requests/${id}/reject`, { reason });

// ─── Organizations List ───────────────────────────────────────────────────────

export const fetchAllOrganizations = (params = {}) =>
    api.get("/graphura/organizations", { params });

export const fetchOrganizationById = (id) =>
    api.get(`/graphura/organizations/${id}`);

export const updateOrganizationDetails = (id, data) =>
    api.patch(`/graphura/organizations/${id}`, data);

export const updateOrganizationStatus = (id, status) =>
    api.patch(`/graphura/organizations/${id}/status`, { status });

// ─── Users List ───────────────────────────────────────────────────────────────

export const fetchAllUsers = (params = {}) =>
    api.get("/graphura/users", { params });

export const updateUserStatus = (id, status) =>
    api.patch(`/graphura/users/${id}/status`, { status });

// ─── Notifications ────────────────────────────────────────────────────────────

export const fetchSystemNotifications = () =>
    api.get("/graphura/notifications");

export const markNotificationRead = (id) =>
    api.patch(`/graphura/notifications/${id}/read`);

export const deleteNotification = (id) =>
    api.delete(`/graphura/notifications/${id}`);

// ─── Subscriptions ────────────────────────────────────────────────────────────

export const fetchAllSubscriptions = () =>
    api.get("/graphura/subscriptions");

export const updateSubscription = (id, data) =>
    api.patch(`/graphura/subscriptions/${id}`, data);

// ─── Support ────────────────────────────────────────────────────────────

export const fetchSupportTickets = () =>
    api.get("/graphura/support/tickets");

export const createSupportTicket = (data) =>
    api.post("/graphura/support/tickets", data);

export const addTicketMessage = (ticketId, data) =>
    api.post(`/graphura/support/tickets/${ticketId}/messages`, data);

export const fetchSupportFAQs = () =>
    api.get("/graphura/support/faqs");

export const submitFAQFeedback = (faqId, data) =>
    api.patch(`/graphura/support/faqs/${faqId}/feedback`, data);

export const fetchSupportVideos = () =>
    api.get("/graphura/support/videos");

export const fetchSupportResources = () =>
    api.get("/graphura/support/resources");

// ─── Settings ─────────────────────────────────────────────────────────────────

export const fetchSystemSettings = () =>
    api.get("/graphura/settings");

export const updateSystemSettings = (data) =>
    api.patch("/graphura/settings", data);

export const exportDatabaseBackup = () =>
    api.post("/graphura/settings/backup", {}, { responseType: 'blob' });