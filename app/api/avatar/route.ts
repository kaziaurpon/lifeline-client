export async function POST(req: Request) {
  const key = process.env.IMGBB_API_KEY;
  const file = (await req.formData()).get("image");
  if (!key) return Response.json({ error: "Image hosting is not configured." }, { status: 503 });
  if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 4 * 1024 * 1024)
    return Response.json({ error: "Choose an image under 4 MB." }, { status: 400 });
  const form = new FormData();
  form.set("image", Buffer.from(await file.arrayBuffer()).toString("base64"));
  const res = await fetch("https://api.imgbb.com/1/upload?key=" + encodeURIComponent(key), { method: "POST", body: form });
  const data = await res.json();
  if (!res.ok || !data?.data?.url) return Response.json({ error: "Avatar upload failed." }, { status: 502 });
  return Response.json({ url: data.data.url });
}
