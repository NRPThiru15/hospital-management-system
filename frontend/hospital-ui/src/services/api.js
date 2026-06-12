import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

// Returns Basic Auth header value from stored credentials
const getAuthHeader = () => {
  const credentials = localStorage.getItem('credentials');
  return credentials ? `Basic ${credentials}` : '';
};

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const auth = getAuthHeader();
  if (auth) config.headers.Authorization = auth;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('credentials');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Login: encode username:password in Base64, verify by calling a protected endpoint
export const login = async (username, password) => {
  const encoded = btoa(`${username}:${password}`);
  // Test credentials by hitting a real protected endpoint
  await axios.get(`${BASE_URL}/api/patients`, {
    headers: { Authorization: `Basic ${encoded}` },
  });
  localStorage.setItem('credentials', encoded);
};

// Patients
export const getPatients = () => api.get('/api/patients');
export const createPatient = (data) => api.post('/api/patients', data);
export const deletePatient = (id) => api.delete(`/api/patients/${id}`);

// Doctors
export const getDoctors = () => api.get('/api/doctors');
export const createDoctor = (data) => api.post('/api/doctors', data);
export const deleteDoctor = (id) => api.delete(`/api/doctors/${id}`);

// Appointments
export const getAppointments = () => api.get('/api/appointments');
export const createAppointment = (data) => api.post('/api/appointments', data);
export const deleteAppointment = (id) => api.delete(`/api/appointments/${id}`);

export default api;
