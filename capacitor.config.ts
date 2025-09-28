import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
	appId: "com.example.pomodoro",
	appName: "Pomodoro Timer",
	webDir: "build/client",
	plugins: {
		LocalNotifications: {
			smallIcon: "ic_stat_icon_config_sample",
			iconColor: "#488AFF",
			sound: "beep.wav",
		},
	},
};

export default config;
