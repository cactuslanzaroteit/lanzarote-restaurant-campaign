#!/usr/bin/env node
import { StitchProxy } from "/home/node/.npm/_npx/829c6278c197c365/node_modules/@google/stitch-sdk/dist/src/index.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

async function main() {
  const projectId = process.argv[2] || "15018478727760075693";
  const restaurantName = process.argv[3] || "Berrugo Tapas Bar";
  
  console.log(`Project ID: ${projectId}`);
  console.log(`Restaurant: ${restaurantName}`);
  console.log();

  const proxy = new StitchProxy({
    apiKey: process.env.STITCH_API_KEY,
    name: "restaurant-generator",
    version: "1.0.0",
  });

  // Create client connection
  const client = new Client(
    { name: "restaurant-client", version: "1.0.0" },
    { capabilities: {} }
  );

  console.log("Connecting to Stitch API...");
  
  // Get available tools
  console.log("Requesting tools list...");
  const toolsResp = await proxy.server.server.listTools();
  console.log("Available tools:", toolsResp.tools.map(t => t.name));
  
  console.log("\nGenerating design...");
  
  const prompt = `Design a modern, elegant restaurant homepage for Berrugo Tapas Bar, a premium tapas restaurant in Marina Rubicon, Puerto del Carmen, Lanzarote.

Create a complete single-page restaurant landing with:
- Hero section with restaurant name "Berrugo Tapas Bar", tagline "Sabores Tradicionales en el Corazon de Lanzarote", and prominent "Reservar Mesa" CTA button
- Warm earth tones with terracotta and olive green color scheme
- Featured dishes section with Pulpo a la Gallega, Jamon Iberico, Croquetas Caseras
- Customer testimonials with star ratings  
- Opening hours and location info for Marina Rubicon, Puerto del Carmen
- Footer with phone +34 928 34 92 34 and social media links
- Modern typography, rounded corners, professional food photography placeholders
- Mobile-first responsive design in Spanish language`;

  // Call generate_screen_from_text via proxy
  const generateResp = await proxy.server.server.callTool("generate_screen_from_text", {
    projectId: projectId,
    prompt: prompt,
    deviceType: "DESKTOP"
  });
  
  console.log("\nGeneration response:");
  console.log(JSON.stringify(generateResp, null, 2));
  
  await proxy.close();
}

main().catch(err => {
  console.error("Failed:", err.message);
  console.error(err.stack);
  process.exit(1);
});
