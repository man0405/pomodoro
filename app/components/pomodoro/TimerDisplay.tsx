import React from "react";
import { Button } from "../ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "../ui/card";
import { Progress } from "../ui/progress";
import { Play, Pause, Square, RotateCcw, Clock, Coffee } from "lucide-react";
import {
	formatTime,
	getProgress,
	getCurrentSessionLabel,
	getNextSessionType,
} from "../../lib/pomodoroUtils";
import type { SessionType } from "../../types/pomodoro";

interface TimerDisplayProps {
	timeLeft: number;
	isRunning: boolean;
	currentSession: SessionType;
	completedSessions: number;
	longBreakInterval: number;
	initialTime: number;
	onStart: () => void;
	onPause: () => void;
	onReset: () => void;
	onSkip: () => void;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
	timeLeft,
	isRunning,
	currentSession,
	completedSessions,
	longBreakInterval,
	initialTime,
	onStart,
	onPause,
	onReset,
	onSkip,
}) => {
	const progress = getProgress(timeLeft, initialTime);
	const sessionLabel = getCurrentSessionLabel(
		currentSession,
		completedSessions,
		longBreakInterval
	);
	const nextSession = getNextSessionType(
		currentSession,
		completedSessions,
		longBreakInterval
	);

	return (
		<Card className="w-full">
			<CardHeader className="text-center">
				<CardTitle className="text-2xl flex items-center justify-center gap-2">
					{currentSession === "work" ? (
						<Clock className="w-6 h-6" />
					) : (
						<Coffee className="w-6 h-6" />
					)}
					{sessionLabel}
				</CardTitle>
				<CardDescription>
					Session {completedSessions + 1} • Next: {nextSession}
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				<div className="text-center">
					<div className="text-6xl md:text-8xl font-mono font-bold mb-4">
						{formatTime(timeLeft)}
					</div>
					<Progress value={progress} className="w-full h-3" />
				</div>

				<div className="flex justify-center gap-2 flex-wrap">
					<Button
						onClick={isRunning ? onPause : onStart}
						size="lg"
						className="min-w-24"
					>
						{isRunning ? (
							<>
								<Pause className="w-4 h-4 mr-2" />
								Pause
							</>
						) : (
							<>
								<Play className="w-4 h-4 mr-2" />
								Start
							</>
						)}
					</Button>
					<Button onClick={onReset} variant="outline" size="lg">
						<RotateCcw className="w-4 h-4 mr-2" />
						Reset
					</Button>
					<Button onClick={onSkip} variant="outline" size="lg">
						<Square className="w-4 h-4 mr-2" />
						Skip
					</Button>
				</div>
			</CardContent>
		</Card>
	);
};
