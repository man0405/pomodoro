import type { Route } from "./+types/home";
import { PomodoroTimer } from "../components/pomodoro";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Pomodoro Timer" },
		{
			name: "description",
			content: "A productivity-focused Pomodoro timer app",
		},
	];
}

export default function Home() {
	return (
		<div className="min-h-screen bg-background">
			<div className="container mx-auto pt-safe-top px-4 pb-8">
				<div className="text-center mb-8 mt-4">
					<h1 className="text-4xl font-bold tracking-tight mb-2">
						Pomodoro Timer
					</h1>
					<p className="text-muted-foreground text-lg">
						Boost your productivity with focused work sessions
					</p>
				</div>
				<PomodoroTimer />
			</div>
		</div>
	);
}
