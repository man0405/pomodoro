import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { calculateFocusTime } from "../../lib/pomodoroUtils";
import type { PomodoroSession } from "../../types/pomodoro";

interface ProgressStatsProps {
	completedSessions: number;
	workDuration: number;
	longBreakInterval: number;
	sessions: PomodoroSession[];
}

export const ProgressStats: React.FC<ProgressStatsProps> = ({
	completedSessions,
	workDuration,
	longBreakInterval,
	sessions,
}) => {
	const { hours, minutes } = calculateFocusTime(
		completedSessions,
		workDuration
	);
	const longBreaksCount =
		completedSessions > 0
			? Math.floor(completedSessions / longBreakInterval)
			: 0;
	const todaySessions = sessions.filter(
		(s) => s.completedAt.toDateString() === new Date().toDateString()
	).length;

	return (
		<Card>
			<CardHeader>
				<CardTitle>Today's Progress</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
					<div>
						<div className="text-2xl font-bold">{completedSessions}</div>
						<div className="text-sm text-muted-foreground">Completed</div>
					</div>
					<div>
						<div className="text-2xl font-bold">
							{hours}h {minutes}m
						</div>
						<div className="text-sm text-muted-foreground">Focus Time</div>
					</div>
					<div>
						<div className="text-2xl font-bold">{longBreaksCount}</div>
						<div className="text-sm text-muted-foreground">Long Breaks</div>
					</div>
					<div>
						<div className="text-2xl font-bold">{todaySessions}</div>
						<div className="text-sm text-muted-foreground">Total Sessions</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
};
