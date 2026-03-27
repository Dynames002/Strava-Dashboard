import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { exchangeToken } from "../utils/strava";

export default function Callback() {
  const navigate = useNavigate();

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    if (code) {
      exchangeToken(code).then((data) => {
        localStorage.setItem("strava_token", data.access_token);
        localStorage.setItem("strava_athlete", JSON.stringify(data.athlete));
        navigate("/dashboard");
      });
    }
  }, []);

  return <p className="text-center mt-20 text-stone-500">Connecting to Strava...</p>;
}