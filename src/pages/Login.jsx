import { getStravaAuthURL } from "../utils/strava";

export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-orange-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-stone-800 mb-2">My Running Dashboard</h1>
        <p className="text-stone-500 mb-8">Connect your Strava to get started</p>
        <a
          href={getStravaAuthURL()}
          className="bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
        >
          Connect with Strava
        </a>
      </div>
    </div>
  );
}