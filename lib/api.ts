export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const session = await fetch("/api/auth/token");
  if (!session.ok) throw new Error("Please log in again.");
  const { token } = await session.json();
  const res = await fetch("/api" + path, {
    method,
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Request failed.");
  return json as T;
}
