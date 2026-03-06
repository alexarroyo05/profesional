import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.itmanager.pro",
  appName: "IT Manager Pro",
  webDir: "out",
  server: { androidScheme: "https" },
  plugins: {
    // Leaves status bar space to the web layer so CSS env() works correctly
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#ffffff",
    },
  },
};

export default config;
