import { useEffect, useState } from "react";
import { fetchActivities } from "../utils/strava";

export default function Dashboard() {
  const [activities, setActivities] = useState([]);
  const token = localStorage.getItem("strava_token");
  const athlete = JSON.parse(localStorage.getItem("strava_athlete"));

  useEffect(() => {
    fetchActivities(token).then(setActivities);
  }, []);

  return (
    <div className="p-8 bg-orange-50 min-h-screen">
      <h1 className="text-2xl font-bold text-stone-800">
        Welcome, {athlete?.firstname} 👋
      </h1>
      <p className="text-stone-500 mt-1">{activities.length} activities loaded</p>
      <pre className="mt-4 text-xs text-stone-600 bg-white p-4 rounded-xl overflow-auto">
        {JSON.stringify(activities[0], null, 2)}
      </pre>
    </div>
  );
}