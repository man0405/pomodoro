import React from "react";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "../ui/card";
import { Switch } from "../ui/switch";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../ui/select";
import { Bell, Volume2, VolumeX } from "lucide-react";
import type { PomodoroSettings } from "../../types/pomodoro";

interface PomodoroSettingsProps {
	settings: PomodoroSettings;
	onUpdateSettings: (newSettings: Partial<PomodoroSettings>) => void;
}

export const PomodoroSettingsComponent: React.FC<PomodoroSettingsProps> = ({
	settings,
	onUpdateSettings,
}) => {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Timer Settings</CardTitle>
				<CardDescription>Customize your Pomodoro experience</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="space-y-2">
						<label className="text-sm font-medium">
							Work Duration (minutes)
						</label>
						<Select
							value={settings.workDuration.toString()}
							onValueChange={(value) =>
								onUpdateSettings({ workDuration: parseInt(value) })
							}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{[15, 20, 25, 30, 45, 60].map((minutes) => (
									<SelectItem key={minutes} value={minutes.toString()}>
										{minutes} minutes
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">
							Short Break Duration (minutes)
						</label>
						<Select
							value={settings.shortBreakDuration.toString()}
							onValueChange={(value) =>
								onUpdateSettings({ shortBreakDuration: parseInt(value) })
							}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{[3, 5, 10, 15].map((minutes) => (
									<SelectItem key={minutes} value={minutes.toString()}>
										{minutes} minutes
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">
							Long Break Duration (minutes)
						</label>
						<Select
							value={settings.longBreakDuration.toString()}
							onValueChange={(value) =>
								onUpdateSettings({ longBreakDuration: parseInt(value) })
							}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{[15, 20, 30, 45].map((minutes) => (
									<SelectItem key={minutes} value={minutes.toString()}>
										{minutes} minutes
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">
							Long Break Interval (sessions)
						</label>
						<Select
							value={settings.longBreakInterval.toString()}
							onValueChange={(value) =>
								onUpdateSettings({ longBreakInterval: parseInt(value) })
							}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{[2, 3, 4, 5, 6].map((interval) => (
									<SelectItem key={interval} value={interval.toString()}>
										Every {interval} sessions
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>

				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<label className="text-sm font-medium">
								Auto Start Next Session
							</label>
							<div className="text-sm text-muted-foreground">
								Automatically start the next session after completion
							</div>
						</div>
						<Switch
							checked={settings.autoStart}
							onCheckedChange={(checked) =>
								onUpdateSettings({ autoStart: checked })
							}
						/>
					</div>

					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<div className="flex items-center gap-2">
								<Bell className="w-4 h-4" />
								<label className="text-sm font-medium">Notifications</label>
							</div>
							<div className="text-sm text-muted-foreground">
								Get notified when sessions complete
							</div>
						</div>
						<Switch
							checked={settings.notificationsEnabled}
							onCheckedChange={(checked) =>
								onUpdateSettings({ notificationsEnabled: checked })
							}
						/>
					</div>

					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<div className="flex items-center gap-2">
								{settings.soundEnabled ? (
									<Volume2 className="w-4 h-4" />
								) : (
									<VolumeX className="w-4 h-4" />
								)}
								<label className="text-sm font-medium">Sound</label>
							</div>
							<div className="text-sm text-muted-foreground">
								Play sound notifications
							</div>
						</div>
						<Switch
							checked={settings.soundEnabled}
							onCheckedChange={(checked) =>
								onUpdateSettings({ soundEnabled: checked })
							}
						/>
					</div>

					{settings.soundEnabled && (
						<div className="space-y-2 ml-6">
							<label className="text-sm font-medium">Sound Type</label>
							<Select
								value={settings.soundType}
								onValueChange={(value) =>
									onUpdateSettings({ soundType: value })
								}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="bell">Bell</SelectItem>
									<SelectItem value="chime">Chime</SelectItem>
									<SelectItem value="notification">Notification</SelectItem>
								</SelectContent>
							</Select>
						</div>
					)}

					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<label className="text-sm font-medium">Haptic Feedback</label>
							<div className="text-sm text-muted-foreground">
								Vibrate on session completion
							</div>
						</div>
						<Switch
							checked={settings.hapticsEnabled}
							onCheckedChange={(checked) =>
								onUpdateSettings({ hapticsEnabled: checked })
							}
						/>
					</div>
				</div>
			</CardContent>
		</Card>
	);
};
