import "../index.css";
import "../App.css";
import "../MobileShell.css";
import "../LoginPage.css";
import "../ChangePasswordPage.css";
import "../CoachesPage.css";
import "../CoachWorkspace.css";
import "../DashboardWidgets.css";
import "../MatchesPage.css";
import "../AttendancePage.css";
import "../PlayerWorkspace.css";
import "../ScoutWorkspace.css";
import "../TrialReadinessPage.css";
import "../LandingPage.css";
import "../IceTheme.css";

export const metadata = {
  title: "SportSync — Sports Academy Manager",
  description: "Sports academy management platform",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
