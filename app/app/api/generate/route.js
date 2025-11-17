export async function POST(req) {
  try {
    // In a real implementation, you'd parse the image and call the backend in src/
    // Here we just simulate a delay and return a dummy video URL
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      // Access the uploaded file (not used, just to demonstrate handling)
      const form = await req.formData();
      const file = form.get("image");
      if (!file || typeof file === "string") {
        return Response.json({ error: "No image uploaded" }, { status: 400 });
      }
    } else if (contentType.includes("application/json")) {
      const body = await req.json().catch(() => ({}));
      if (!body || !body.image) {
        // still proceed as dummy
      }
    } else {
      // Accept empty or other content types as a no-op in dummy mode
    }

    // Simulate processing time (e.g., running genetic algorithm)
    await new Promise((r) => setTimeout(r, 1500));

    // Use an external tiny sample MP4 (public domain)
    const videoUrl =
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

    return Response.json({ videoUrl });
  } catch (e) {
    return Response.json({ error: "Unexpected error", details: String(e) }, { status: 500 });
  }
}

export async function GET() {
  // Simple health check endpoint
  return Response.json({ status: "ok" });
}
