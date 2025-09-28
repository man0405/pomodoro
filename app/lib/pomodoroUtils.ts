import type { PomodoroSettings } from "../types/pomodoro";

export const defaultSettings: PomodoroSettings = {
	workDuration: 25,
	shortBreakDuration: 5,
	longBreakDuration: 15,
	longBreakInterval: 4,
	autoStart: false,
	soundEnabled: true,
	soundType: "bell",
	notificationsEnabled: true,
	hapticsEnabled: true,
};

export const formatTime = (seconds: number): string => {
	const minutes = Math.floor(seconds / 60);
	const remainingSeconds = seconds % 60;
	return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
		.toString()
		.padStart(2, "0")}`;
};

export const getProgress = (timeLeft: number, initialTime: number): number => {
	return initialTime > 0 ? ((initialTime - timeLeft) / initialTime) * 100 : 0;
};

export const getCurrentSessionLabel = (
	currentSession: "work" | "break",
	completedSessions: number,
	longBreakInterval: number
): string => {
	if (currentSession === "work") return "Work Session";
	const isLongBreak = completedSessions % longBreakInterval === 0;
	return isLongBreak ? "Long Break" : "Short Break";
};

export const getNextSessionType = (
	currentSession: "work" | "break",
	completedSessions: number,
	longBreakInterval: number
): string => {
	if (currentSession === "work") {
		const isLongBreak =
			completedSessions % longBreakInterval === longBreakInterval - 1;
		return isLongBreak ? "Long Break" : "Short Break";
	}
	return "Work";
};

export const calculateFocusTime = (
	completedSessions: number,
	workDuration: number
): { hours: number; minutes: number } => {
	const totalMinutes = completedSessions * workDuration;
	return {
		hours: Math.floor(totalMinutes / 60),
		minutes: totalMinutes % 60,
	};
};
