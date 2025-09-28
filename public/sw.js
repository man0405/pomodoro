// Service Worker for background timer functionality
let timerState = {
	isRunning: false,
	timeLeft: 0,
	sessionType: "work",
	startTime: 0,
	duration: 0,
};

// Listen for messages from the main thread
self.addEventListener("message", (event) => {
	const { type, data } = event.data;

	switch (type) {
		case "START_TIMER":
			timerState = {
				isRunning: true,
				timeLeft: data.timeLeft,
				sessionType: data.sessionType,
				startTime: Date.now(),
				duration: data.duration,
			};
			startBackgroundTimer();
			break;

		case "PAUSE_TIMER":
			timerState.isRunning = false;
			break;

		case "RESET_TIMER":
			timerState = {
				isRunning: false,
				timeLeft: data.timeLeft,
				sessionType: data.sessionType,
				startTime: 0,
				duration: data.duration,
			};
			break;

		case "GET_TIMER_STATE":
			if (timerState.isRunning && timerState.startTime > 0) {
				const elapsed = Math.floor((Date.now() - timerState.startTime) / 1000);
				timerState.timeLeft = Math.max(0, timerState.duration - elapsed);
			}

			// Send current state back to main thread
			self.postMessage({
				type: "TIMER_STATE_UPDATE",
				data: timerState,
			});
			break;
	}
});

function startBackgroundTimer() {
	if (!timerState.isRunning) return;

	const interval = setInterval(() => {
		if (!timerState.isRunning) {
			clearInterval(interval);
			return;
		}

		const elapsed = Math.floor((Date.now() - timerState.startTime) / 1000);
		timerState.timeLeft = Math.max(0, timerState.duration - elapsed);

		// Send update to main thread
		self.postMessage({
			type: "TIMER_TICK",
			data: {
				timeLeft: timerState.timeLeft,
				sessionType: timerState.sessionType,
			},
		});

		// Check if timer is complete
		if (timerState.timeLeft <= 0) {
			timerState.isRunning = false;
			clearInterval(interval);

			self.postMessage({
				type: "TIMER_COMPLETE",
				data: {
					sessionType: timerState.sessionType,
				},
			});
		}
	}, 1000);
}

// Handle background sync for notifications
self.addEventListener("sync", (event) => {
	if (event.tag === "pomodoro-notification") {
		event.waitUntil(handleBackgroundSync());
	}
});

async function handleBackgroundSync() {
	// This function can be used to send notifications even when the app is closed
	// The actual notification scheduling is handled in the main app
	console.log("Background sync triggered for pomodoro notifications");
}

// Install event
self.addEventListener("install", (event) => {
	console.log("Pomodoro Service Worker installed");
	self.skipWaiting();
});

// Activate event
self.addEventListener("activate", (event) => {
	console.log("Pomodoro Service Worker activated");
	event.waitUntil(self.clients.claim());
});
