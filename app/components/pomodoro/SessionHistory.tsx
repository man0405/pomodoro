import React from "react";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "../ui/card";
import { Clock, Coffee } from "lucide-react";
import type { PomodoroSession } from "../../types/pomodoro";

interface SessionHistoryProps {
	sessions: PomodoroSession[];
}

export const SessionHistory: React.FC<SessionHistoryProps> = ({ sessions }) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Session History</CardTitle>
				<CardDescription>Your completed Pomodoro sessions</CardDescription>
			</CardHeader>
			<CardContent>
				{sessions.length === 0 ? (
					<div className="text-center py-8 text-muted-foreground">
						No sessions completed yet. Start your first Pomodoro!
					</div>
				) : (
					<div className="space-y-2 max-h-96 overflow-y-auto">
						{sessions.map((session) => (
							<div
								key={session.id}
								className="flex items-center justify-between p-3 border rounded-lg"
							>
								<div className="flex items-center gap-3">
									{session.type === "work" ? (
										<Clock className="w-4 h-4 text-blue-500" />
									) : (
										<Coffee className="w-4 h-4 text-green-500" />
									)}
									<div>
										<div className="font-medium">
											{session.type === "work" ? "Work Session" : "Break"}
										</div>
										<div className="text-sm text-muted-foreground">
											{session.duration} minutes •{" "}
											{session.completedAt.toLocaleDateString()} at{" "}
											{session.completedAt.toLocaleTimeString()}
										</div>
									</div>
								</div>
								<div className="text-sm text-muted-foreground">
									{session.completed ? "Completed" : "Skipped"}
								</div>
							</div>
						))}
					</div>
				)}
			</CardContent>
		</Card>
	);
};
