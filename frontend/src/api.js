import axios from "axios";
const BASE_URL = "http://localhost:4000/api/habits";

export const getHabits = () => axios.get(BASE_URL);
export const createHabit = (habit, secret) => axios.post(BASE_URL, { ...habit, secret });
export const removeHabit = (id, secret) => axios.delete(`${BASE_URL}/${id}`, { data: { secret } });
export const setDayStatus = (id, date, status, secret) =>
  axios.post(`${BASE_URL}/${id}/day`, { date, status, secret });