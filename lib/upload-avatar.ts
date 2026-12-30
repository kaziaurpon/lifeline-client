export async function uploadAvatar(file: File): Promise<string> {
  const body = new FormData();
  body.set("image", file);
  const res = await fetch("/api/avatar", { method: "POST", body });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.url;
}
