// client/eventService.js
const API_URL = "http://localhost:4000/api/register";

export async function registerEvent(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
}