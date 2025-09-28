import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Clock, Settings, History } from "lucide-react";
import { TimerDisplay } from "./pomodoro/TimerDisplay";
import { ProgressStats } from "./pomodoro/ProgressStats";
import { PomodoroSettingsComponent } from "./pomodoro/PomodoroSettings";
import { SessionHistory } from "./pomodoro/SessionHistory";
import { usePomodoro } from "../hooks/usePomodoro";

export const PomodoroTimer: React.FC = () => {
	const {
		timerState,
		settings,
		sessions,
		startTimer,
		pauseTimer,
		resetTimer,
		skipSession,
		updateSettings,
	} = usePomodoro();

	return (
		<div className="w-full max-w-4xl mx-auto p-4 space-y-6">
			<Tabs defaultValue="timer" className="w-full">
				<TabsList className="grid w-full grid-cols-3">
					<TabsTrigger value="timer">
						<Clock className="w-4 h-4 mr-2" />
						Timer
					</TabsTrigger>
					<TabsTrigger value="settings">
						<Settings className="w-4 h-4 mr-2" />
						Settings
					</TabsTrigger>
					<TabsTrigger value="history">
						<History className="w-4 h-4 mr-2" />
						History
					</TabsTrigger>
				</TabsList>

				<TabsContent value="timer" className="space-y-6">
					{/* Main Timer Card */}
					<TimerDisplay
						timeLeft={timerState.timeLeft}
						isRunning={timerState.isRunning}
						currentSession={timerState.currentSession}
						completedSessions={timerState.completedSessions}
						longBreakInterval={settings.longBreakInterval}
						initialTime={timerState.initialTime}
						onStart={startTimer}
						onPause={pauseTimer}
						onReset={resetTimer}
						onSkip={skipSession}
					/>

					{/* Stats Card */}
					<ProgressStats
						completedSessions={timerState.completedSessions}
						workDuration={settings.workDuration}
						longBreakInterval={settings.longBreakInterval}
						sessions={sessions}
					/>
				</TabsContent>

				<TabsContent value="settings" className="space-y-6">
					<PomodoroSettingsComponent
						settings={settings}
						onUpdateSettings={updateSettings}
					/>
				</TabsContent>

				<TabsContent value="history" className="space-y-6">
					<SessionHistory sessions={sessions} />
				</TabsContent>
			</Tabs>
		</div>
	);
};