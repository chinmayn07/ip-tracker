import { useEffect, useState } from "react";

export default function Home() {
  const [ip, setIp] = useState<string>("");

  useEffect(() => {
    // Fetch public IP from ipify
    fetch("https://api.ipify.org?format=json")
      .then((res) => res.json())
      .then((data) => {
        // logging in to browsers console
        console.log("User's Public IP:", data.ip);
        setIp(data.ip);
      })
      .catch((err) => console.error("Failed to fetch IP:", err));
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">IP Tracker</h1>
        {ip ? (
          <p className="text-lg">
            Your public IP: <span className="font-mono text-blue-600">{ip}</span>
          </p>
        ) : (
          <p className="text-gray-500">Trying to fetch your IP...</p>
        )}
      </div>
    </main>
  );
}
