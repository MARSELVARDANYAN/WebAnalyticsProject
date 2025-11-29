import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/sessions';

export const fetchSessions = async (limit = 20, offset = 0) => {
  const res = await axios.get(`${API_BASE}?limit=${limit}&offset=${offset}`);
  return res.data;
};

export const fetchSessionDetails = async (sessionId) => {
  const res = await axios.get(`${API_BASE}/${sessionId}`);
  return res.data;
};

export const fetchSessionReplay = async (sessionId) => {
  const res = await axios.get(`${API_BASE}/${sessionId}/replay`);
  return res.data;
};



