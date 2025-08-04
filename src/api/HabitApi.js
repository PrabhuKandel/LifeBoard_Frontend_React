import axiosInstance from "./axiosInstance";

export const fetchHabits = ()=>axiosInstance.get( "Habit");

export const fetchHabitCategories = ()=>axiosInstance.get("HabitCategory");

export const postHabit = (payload)=>axiosInstance.post("Habit",payload);

export const putHabit = (id, payload)=>axiosInstance.put(`/Habit/${id}`, payload);