import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Caption & Hashtag Generator
app.post("/api/generate-caption", async (req, res) => {
  try {
    const { topic, tone, language, platformFocus } = req.body;
    
    if (!topic) {
      return res.status(400).json({ error: "Topic or draft description is required." });
    }

    const prompt = `You are a world-class social media strategist and viral copywriter.
Generate an engaging caption and relevant trending hashtags for a post about: "${topic}".
Language requested: ${language || "Gujarati and English mixed (or standard Gujarati/English as appropriate)"}.
Desired Tone: ${tone || "engaging & friendly"}.
Target Platforms: Instagram Feed, Instagram Story, Facebook Feed, Facebook Page, Twitter/X.

Format your output as a valid JSON object with the following fields:
1. "caption": A main compelling caption suitable for Instagram and Facebook.
2. "twitterCaption": A punchy concise version under 250 characters for Twitter/X.
3. "storyText": Short 1-2 line punchy overlay text for Instagram Story.
4. "hashtags": Array of 10-15 relevant trending hashtags (including Gujarati hashtags if context fits).
5. "gujaratiSummary": Brief Gujarati translation/explanation of the caption.

Ensure the output is pure JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "{}";
    let jsonResult;
    try {
      jsonResult = JSON.parse(text);
    } catch {
      jsonResult = {
        caption: text,
        twitterCaption: text.substring(0, 240),
        storyText: "Check out our latest update!",
        hashtags: ["#SocialMedia", "#Viral", "#Trending", "#Post"],
        gujaratiSummary: "નવી પોસ્ટ વિગત"
      };
    }

    res.json(jsonResult);
  } catch (error: any) {
    console.error("Error generating AI caption:", error);
    res.status(500).json({ 
      error: "Failed to generate AI caption", 
      details: error?.message || "Unknown error" 
    });
  }
});

// Multi-Platform Publish Simulation & Dispatch Handler
app.post("/api/publish", async (req, res) => {
  try {
    const { postData, selectedPlatforms, apiKeys } = req.body;

    if (!selectedPlatforms || !Array.isArray(selectedPlatforms) || selectedPlatforms.length === 0) {
      return res.status(400).json({ error: "Please select at least one platform to publish." });
    }

    const logs: Array<{
      platform: string;
      step: string;
      status: "success" | "pending" | "error";
      message: string;
      payloadSample?: any;
      postUrl?: string;
      id?: string;
    }> = [];

    const postId = "post_" + Math.random().toString(36).substring(2, 9);
    const timestamp = new Date().toISOString();

    // Process each target platform
    for (const platform of selectedPlatforms) {
      if (platform === "instagram_feed") {
        logs.push({
          platform: "Instagram Feed",
          step: "1. Media Container Creation",
          status: "success",
          message: "POST to Meta Graph API `/v19.0/{ig-user-id}/media` with image_url and caption",
          payloadSample: {
            image_url: postData.mediaUrl || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7",
            caption: `${postData.caption}\n\n${(postData.hashtags || []).join(" ")}`,
            access_token: apiKeys?.metaToken ? "[PROVIDED]" : "EAAG...[SIMULATED_GRAPH_TOKEN]"
          }
        });

        logs.push({
          platform: "Instagram Feed",
          step: "2. Publish Container",
          status: "success",
          message: "POST to `/v19.0/{ig-user-id}/media_publish` with creation_id",
          id: `ig_feed_${Date.now()}`,
          postUrl: `https://instagram.com/p/C${Math.random().toString(36).substring(2, 8)}`
        });
      }

      if (platform === "instagram_story") {
        logs.push({
          platform: "Instagram Story",
          step: "1. Story Container Creation",
          status: "success",
          message: "POST to Meta Graph API `/v19.0/{ig-user-id}/media` with media_type=STORIES",
          payloadSample: {
            media_type: "STORIES",
            image_url: postData.mediaUrl || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7",
            access_token: apiKeys?.metaToken ? "[PROVIDED]" : "EAAG...[SIMULATED_GRAPH_TOKEN]"
          }
        });

        logs.push({
          platform: "Instagram Story",
          step: "2. Story Publish",
          status: "success",
          message: "Story successfully pushed to Instagram Stories (Active 24h)",
          id: `ig_story_${Date.now()}`,
          postUrl: "https://instagram.com/stories/highlights"
        });
      }

      if (platform === "facebook_profile") {
        logs.push({
          platform: "Facebook Profile",
          step: "FB Feed Dispatch",
          status: "success",
          message: "POST to `/v19.0/me/photos` or `/v19.0/me/feed`",
          payloadSample: {
            message: `${postData.caption}\n\n${(postData.hashtags || []).join(" ")}`,
            url: postData.mediaUrl
          },
          id: `fb_prof_${Date.now()}`,
          postUrl: `https://facebook.com/posts/${Math.floor(Math.random() * 1000000000)}`
        });
      }

      if (platform === "facebook_page") {
        logs.push({
          platform: "Facebook Page",
          step: "FB Page Broadcast",
          status: "success",
          message: "POST to `/v19.0/{page-id}/photos` using Page Access Token",
          payloadSample: {
            page_id: apiKeys?.fbPageId || "1029384756102",
            caption: postData.caption,
            published: true
          },
          id: `fb_page_${Date.now()}`,
          postUrl: `https://facebook.com/pages/posts/${Math.floor(Math.random() * 1000000000)}`
        });
      }

      if (platform === "twitter") {
        logs.push({
          platform: "Twitter / X",
          step: "Twitter API v2 POST /2/tweets",
          status: "success",
          message: "POST payload with OAuth 2.0 User Context Bearer",
          payloadSample: {
            text: `${postData.twitterCaption || postData.caption.substring(0, 220)}\n\n${(postData.hashtags || []).slice(0, 3).join(" ")}`
          },
          id: `tweet_${Date.now()}`,
          postUrl: `https://x.com/user/status/${Math.floor(Math.random() * 100000000000000)}`
        });
      }
    }

    res.json({
      success: true,
      postId,
      timestamp,
      summary: `Successfully posted across ${selectedPlatforms.length} target platforms!`,
      logs
    });
  } catch (error: any) {
    console.error("Error publishing post:", error);
    res.status(500).json({ error: "Failed to process cross-platform dispatch.", details: error?.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
