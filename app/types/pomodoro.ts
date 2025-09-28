export interface PomodoroSession {
	id: string;
	type: "work" | "break";
	duration: number;
	completedAt: Date;
	completed: boolean;
}

export interface PomodoroSettings {
	workDuration: number; // in minutes
	shortBreakDuration: number; // in minutes
	longBreakDuration: number; // in minutes
	longBreakInterval: number; // every N sessions
	autoStart: boolean;
	soundEnabled: boolean;
	soundType: string;
	notificationsEnabled: boolean;
	hapticsEnabled: boolean;
}

export type SessionType = "work" | "break";

export interface TimerState {
	timeLeft: number;
	isRunning: boolean;
	currentSession: SessionType;
	completedSessions: number;
	initialTime: number;
}

export interface PomodoroStats {
	completed: number;
	focusTime: string;
	longBreaks: number;
	totalSessions: number;
}
