import { getTranscript } from "youtube-transcript";

export default async function handler(req, res) {
  const { videoId } = req.query;
  if (!videoId) {
    return res.status(400).json({ error: "Missing videoId" });
  }

  try {
    const transcript = await getTranscript(videoId);
    const normalized = transcript.map(p => ({
      text: p.text || "",
      start: parseFloat(p.start || 0),
      duration: parseFloat(p.duration || 0),
    }));
    res.status(200).json(normalized);
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to fetch transcript" });
  }
}
