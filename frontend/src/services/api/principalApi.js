import api from "../api";

export const getAdmissionRequests = async (params = {}) => {
  const response = await api.get('/principal/admission-requests', { params });
  return response.data;
};

export const getAdmissionRequestById = async (id) => {
  const response = await api.get(`/principal/admission-requests/${id}`);
  return response.data;
};

export const getAdmissionStatistics = async () => {
  const response = await api.get('/principal/admission-statistics');
  return response.data;
};

export const approveAdmissionRequest = async (id, remarks = '') => {
  const response = await api.put(`/principal/admission-requests/${id}/approve`, { remarks });
  return response.data;
};

export const rejectAdmissionRequest = async (id, reason) => {
  const response = await api.put(`/principal/admission-requests/${id}/reject`, { reason });
  return response.data;
};

export const bulkUpdateAdmissionStatus = async (ids, status, remarks = '') => {
  const response = await api.put('/principal/admission-requests/bulk-update', { ids, status, remarks });
  return response.data;
};