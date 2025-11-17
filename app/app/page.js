"use client";

import { useState, useMemo } from "react";

export default function Home() {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  function onSelectFile(e) {
    const file = e.target.files?.[0];
    setVideoUrl("");
    setError("");
    setImageFile(file || null);
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  }

  async function onGenerate() {
    if (!imageFile) {
      setError("Please choose an image first.");
      return;
    }
    setLoading(true);
    setError("");
    setVideoUrl("");
    try {
      const form = new FormData();
      form.append("image", imageFile);
      const res = await fetch("/api/generate", {
        method: "POST",
        body: form,
      });
      if (!res.ok) {
        const msg = await res.json().catch(() => ({}));
        throw new Error(msg?.error || `Request failed (${res.status})`);
      }
      const data = await res.json();
      setVideoUrl(data.videoUrl || "");
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  }

  function resetAll() {
    setImageFile(null);
    setImagePreview(null);
    setVideoUrl("");
    setError("");
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Genetic Brushes</h1>
        <p className="muted">AI-generated video from an input image (dummy demo)</p>
      </header>

      <main className="grid">
        <section className="panel">
          <h2>1. Upload Image</h2>
          <input
            type="file"
            accept="image/*"
            onChange={onSelectFile}
          />
          {imagePreview && (
            <div className="preview">
              <img src={imagePreview} alt="Selected preview" />
            </div>
          )}
          <div className="actions">
            <button onClick={onGenerate} disabled={!imageFile || loading}>
              {loading ? "Generating…" : "Generate Video"}
            </button>
            <button className="secondary" onClick={resetAll} disabled={loading && !imageFile}>
              Reset
            </button>
          </div>
          {error && <p className="error">{error}</p>}
        </section>

        <section className="panel">
          <h2>2. Result</h2>
          {!videoUrl && <p className="muted">Video will appear here after generation.</p>}
          {videoUrl && (
            <video className="video" src={videoUrl} controls playsInline loop />
          )}
        </section>
      </main>

      <footer className="footer">
        <a href="/api/generate" target="_blank" rel="noreferrer">API health</a>
      </footer>
    </div>
  );
}
