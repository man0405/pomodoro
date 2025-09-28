import { useEffect, useRef, useCallback } from "react";

export interface TimerState {
	isRunning: boolean;
	timeLeft: number;
	sessionType: "work" | "break";
	startTime: number;
	duration: number;
}

interface UseBackgroundTimerProps {
	onTimerComplete: (sessionType: "work" | "break") => void;
	onTimerTick: (timeLeft: number) => void;
}

export const useBackgroundTimer = ({
	onTimerComplete,
	onTimerTick,
}: UseBackgroundTimerProps) => {
	const serviceWorkerRef = useRef<ServiceWorker | null>(null);
	const registrationRef = useRef<ServiceWorkerRegistration | null>(null);

	// Initialize service worker
	useEffect(() => {
		if ("serviceWorker" in navigator) {
			navigator.serviceWorker
				.register("/sw.js")
				.then((registration) => {
					console.log("Service Worker registered:", registration);
					registrationRef.current = registration;

					if (registration.active) {
						serviceWorkerRef.current = registration.active;
					} else if (registration.waiting) {
						serviceWorkerRef.current = registration.waiting;
					} else if (registration.installing) {
						serviceWorkerRef.current = registration.installing;
					}
				})
				.catch((error) => {
					console.error("Service Worker registration failed:", error);
				});

			// Listen for messages from service worker
			navigator.serviceWorker.addEventListener(
				"message",
				handleServiceWorkerMessage
			);

			return () => {
				navigator.serviceWorker.removeEventListener(
					"message",
					handleServiceWorkerMessage
				);
			};
		}
	}, []);

	const handleServiceWorkerMessage = useCallback(
		(event: MessageEvent) => {
			const { type, data } = event.data;

			switch (type) {
				case "TIMER_TICK":
					onTimerTick(data.timeLeft);
					break;
				case "TIMER_COMPLETE":
					onTimerComplete(data.sessionType);
					break;
				case "TIMER_STATE_UPDATE":
					// Handle timer state synchronization
					console.log("Timer state updated:", data);
					break;
			}
		},
		[onTimerComplete, onTimerTick]
	);

	const startBackgroundTimer = useCallback(
		(timeLeft: number, sessionType: "work" | "break", duration: number) => {
			if (serviceWorkerRef.current) {
				serviceWorkerRef.current.postMessage({
					type: "START_TIMER",
					data: {
						timeLeft,
						sessionType,
						duration,
					},
				});
			}
		},
		[]
	);

	const pauseBackgroundTimer = useCallback(() => {
		if (serviceWorkerRef.current) {
			serviceWorkerRef.current.postMessage({
				type: "PAUSE_TIMER",
			});
		}
	}, []);

	const resetBackgroundTimer = useCallback(
		(timeLeft: number, sessionType: "work" | "break", duration: number) => {
			if (serviceWorkerRef.current) {
				serviceWorkerRef.current.postMessage({
					type: "RESET_TIMER",
					data: {
						timeLeft,
						sessionType,
						duration,
					},
				});
			}
		},
		[]
	);

	const syncTimerState = useCallback(() => {
		if (serviceWorkerRef.current) {
			serviceWorkerRef.current.postMessage({
				type: "GET_TIMER_STATE",
			});
		}
	}, []);

	return {
		startBackgroundTimer,
		pauseBackgroundTimer,
		resetBackgroundTimer,
		syncTimerState,
		isServiceWorkerReady: !!serviceWorkerRef.current,
	};
};
