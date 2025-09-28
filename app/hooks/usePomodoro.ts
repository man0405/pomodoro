import { useState, useEffect, useCallback } from "react";
import { LocalNotifications } from "@capacitor/local-notifications";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { Dialog } from "@capacitor/dialog";
import { useBackgroundTimer } from "./useBackgroundTimer";
import { defaultSettings } from "../lib/pomodoroUtils";
import type {
	PomodoroSession,
	PomodoroSettings,
	SessionType,
	TimerState,
} from "../types/pomodoro";

export const usePomodoro = () => {
	const [timeLeft, setTimeLeft] = useState(defaultSettings.workDuration * 60);
	const [isRunning, setIsRunning] = useState(false);
	const [currentSession, setCurrentSession] = useState<SessionType>("work");
	const [completedSessions, setCompletedSessions] = useState(0);
	const [settings, setSettings] = useState<PomodoroSettings>(defaultSettings);
	const [sessions, setSessions] = useState<PomodoroSession[]>([]);
	const [initialTime, setInitialTime] = useState(
		defaultSettings.workDuration * 60
	);

	// Load settings and sessions from localStorage on mount
	useEffect(() => {
		const savedSettings = localStorage.getItem("pomodoro-settings");
		const savedSessions = localStorage.getItem("pomodoro-sessions");
		const savedCompletedSessions = localStorage.getItem(
			"pomodoro-completed-sessions"
		);

		if (savedSettings) {
			const parsedSettings = JSON.parse(savedSettings);
			setSettings(parsedSettings);
			setTimeLeft(parsedSettings.workDuration * 60);
			setInitialTime(parsedSettings.workDuration * 60);
		}

		if (savedSessions) {
			setSessions(JSON.parse(savedSessions));
		}

		if (savedCompletedSessions) {
			setCompletedSessions(parseInt(savedCompletedSessions, 10));
		}

		// Request notification permissions
		requestPermissions();
	}, []);

	// Save settings and sessions to localStorage
	useEffect(() => {
		localStorage.setItem("pomodoro-settings", JSON.stringify(settings));
	}, [settings]);

	useEffect(() => {
		localStorage.setItem("pomodoro-sessions", JSON.stringify(sessions));
	}, [sessions]);

	useEffect(() => {
		localStorage.setItem(
			"pomodoro-completed-sessions",
			completedSessions.toString()
		);
	}, [completedSessions]);

	const requestPermissions = async () => {
		try {
			await LocalNotifications.requestPermissions();
		} catch (error) {
			console.error("Error requesting permissions:", error);
		}
	};

	const scheduleNotification = async (title: string, body: string) => {
		if (!settings.notificationsEnabled) return;

		try {
			await LocalNotifications.schedule({
				notifications: [
					{
						title,
						body,
						id: Date.now(),
						schedule: { at: new Date(Date.now() + 1000) }, // 1 second from now
						sound: settings.soundEnabled
							? `${settings.soundType}.wav`
							: undefined,
					},
				],
			});
		} catch (error) {
			console.error("Error scheduling notification:", error);
		}
	};

	const triggerHaptics = async () => {
		if (!settings.hapticsEnabled) return;

		try {
			await Haptics.impact({ style: ImpactStyle.Heavy });
		} catch (error) {
			console.error("Error triggering haptics:", error);
		}
	};

	const showCompletionDialog = async (sessionType: SessionType) => {
		const title =
			sessionType === "work" ? "Work Session Complete!" : "Break Time Over!";
		const message =
			sessionType === "work"
				? "Great job! Time for a break."
				: "Break time is over. Ready to get back to work?";

		try {
			await Dialog.alert({
				title,
				message,
			});
		} catch (error) {
			console.error("Error showing dialog:", error);
		}
	};

	const completeSession = useCallback(async () => {
		const sessionId = Date.now().toString();
		const newSession: PomodoroSession = {
			id: sessionId,
			type: currentSession,
			duration:
				currentSession === "work"
					? settings.workDuration
					: completedSessions > 0 &&
						  completedSessions % settings.longBreakInterval === 0
						? settings.longBreakDuration
						: settings.shortBreakDuration,
			completedAt: new Date(),
			completed: true,
		};

		setSessions((prev) => [newSession, ...prev]);

		// Trigger notifications and haptics
		await triggerHaptics();

		const title =
			currentSession === "work" ? "Work Session Complete!" : "Break Time Over!";
		const body =
			currentSession === "work"
				? "Time for a break!"
				: "Ready to get back to work?";
		await scheduleNotification(title, body);

		await showCompletionDialog(currentSession);

		if (currentSession === "work") {
			setCompletedSessions((prev) => prev + 1);
			// Switch to break
			const isLongBreak =
				(completedSessions + 1) % settings.longBreakInterval === 0;
			const breakDuration = isLongBreak
				? settings.longBreakDuration
				: settings.shortBreakDuration;
			setCurrentSession("break");
			setTimeLeft(breakDuration * 60);
			setInitialTime(breakDuration * 60);
		} else {
			// Switch to work
			setCurrentSession("work");
			setTimeLeft(settings.workDuration * 60);
			setInitialTime(settings.workDuration * 60);
		}

		if (settings.autoStart) {
			// Keep running
		} else {
			setIsRunning(false);
		}
	}, [currentSession, completedSessions, settings]);

	// Background timer integration
	const {
		startBackgroundTimer,
		pauseBackgroundTimer,
		resetBackgroundTimer,
		syncTimerState,
	} = useBackgroundTimer({
		onTimerComplete: completeSession,
		onTimerTick: setTimeLeft,
	});

	// Sync timer state when app becomes visible
	useEffect(() => {
		const handleVisibilityChange = () => {
			if (!document.hidden && isRunning) {
				syncTimerState();
			}
		};

		document.addEventListener("visibilitychange", handleVisibilityChange);

		return () => {
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		};
	}, [isRunning, syncTimerState]);

	// Timer effect
	useEffect(() => {
		let interval: NodeJS.Timeout;

		if (isRunning && timeLeft > 0) {
			interval = setInterval(() => {
				setTimeLeft((prev) => {
					if (prev <= 1) {
						completeSession();
						return 0;
					}
					return prev - 1;
				});
			}, 1000);
		}

		return () => {
			if (interval) {
				clearInterval(interval);
			}
		};
	}, [isRunning, timeLeft, completeSession]);

	const startTimer = () => {
		setIsRunning(true);
		startBackgroundTimer(timeLeft, currentSession, initialTime);
	};

	const pauseTimer = () => {
		setIsRunning(false);
		pauseBackgroundTimer();
	};

	const resetTimer = () => {
		setIsRunning(false);
		let newTimeLeft: number;
		let newInitialTime: number;

		if (currentSession === "work") {
			newTimeLeft = settings.workDuration * 60;
			newInitialTime = settings.workDuration * 60;
		} else {
			const isLongBreak = completedSessions % settings.longBreakInterval === 0;
			const breakDuration = isLongBreak
				? settings.longBreakDuration
				: settings.shortBreakDuration;
			newTimeLeft = breakDuration * 60;
			newInitialTime = breakDuration * 60;
		}

		setTimeLeft(newTimeLeft);
		setInitialTime(newInitialTime);
		resetBackgroundTimer(newTimeLeft, currentSession, newInitialTime);
	};

	const skipSession = () => {
		completeSession();
	};

	const updateSettings = (newSettings: Partial<PomodoroSettings>) => {
		const updatedSettings = { ...settings, ...newSettings };
		setSettings(updatedSettings);

		// Update timer if not running
		if (!isRunning) {
			if (currentSession === "work") {
				setTimeLeft(updatedSettings.workDuration * 60);
				setInitialTime(updatedSettings.workDuration * 60);
			} else {
				const isLongBreak =
					completedSessions % updatedSettings.longBreakInterval === 0;
				const breakDuration = isLongBreak
					? updatedSettings.longBreakDuration
					: updatedSettings.shortBreakDuration;
				setTimeLeft(breakDuration * 60);
				setInitialTime(breakDuration * 60);
			}
		}
	};

	const timerState: TimerState = {
		timeLeft,
		isRunning,
		currentSession,
		completedSessions,
		initialTime,
	};

	return {
		// State
		timerState,
		settings,
		sessions,
		// Actions
		startTimer,
		pauseTimer,
		resetTimer,
		skipSession,
		updateSettings,
	};
};
