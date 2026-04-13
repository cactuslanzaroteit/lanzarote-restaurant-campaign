#!/usr/bin/env node
// Download screenshot from Stitch generated project via REST API
import { StitchProxy } from "/home/node/.npm/_npx/829c6278c197c365/node_modules/@google/stitch-sdk/dist/src/index.js";

async function main() {
  const projectId = process.argv[2] || "projects/15018478727760075693";
  
  console.log(`Project ID: ${projectId}`);
  console.log();

  const proxy = new StitchProxy({
    apiKey: process.env.STITCH_API_KEY,
    name: "restaurant-screenshot",
    version: "1.0.0",
  });

  // 1. Get the project to find screens
  console.log("Fetching project...");
  const projectResp = await proxy.server.server.callTool("get_project", {
    projectId: projectId
  });
  
  console.log("Project response keys:", Object.keys(projectResp));
  console.log(JSON.stringify(projectResp, null, 2).substring(0, 2000));
  console.log("...");
  
  // 2. Try to get screen image
  // Extract screenId from project response
  if (projectResp.design && projectResp.design.screens && projectResp.design.screens.length > 0) {
    const screen = projectResp.design.screens[0];
    const screenId = screen.id || screen.name?.split('/').pop();
    
    console.log("\nFound screen:", screenId);
    console.log("Screen keys:", Object.keys(screen));
    
    if (screen.screenshot) {
      console.log("Screenshot info:", JSON.stringify(screen.screenshot, null, 2).substring(0, 500));
    }
    
    // Try get_screen_image
    console.log("\nFetching screen image...");
    const imageResp = await proxy.server.server.callTool("get_screen_image", {
      projectId: projectId,
      screenId: screenId
    });
    
    console.log("Image response type:", typeof imageResp);
    console.log("Image response keys:", Object.keys(imageResp));
    
    if (imageResp.imageContent && imageResp.imageContent.length > 1000) {
      // Save the image
      const fs = await import('fs');
      const imageBuffer = Buffer.from(imageResp.imageContent, 'base64');
      const outPath = `/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/Berrugo_stitch_screenshot.png`;
      fs.writeFileSync(outPath, imageBuffer);
      console.log(`\nSaved screenshot to: ${outPath}`);
      console.log(`Size: ${imageBuffer.length} bytes`);
      
      // Verify it's a real PNG
      const { execSync } = await import('child_process');
      try {
        const info = execSync(`file "${outPath}" && ls -la "${outPath}"`).toString();
        console.log(`File info: ${info}`);
      } catch (e) {
        console.log(`Could not verify: ${e.message}`);
      }
    } else {
      console.log("No valid image content in response (too short or missing)");
      console.log("Image content length:", imageResp.imageContent?.length || 0);
    }
  }
  
  await proxy.close();
}

main().catch(err => {
  console.error("Fatal error:", err.message);
  if (err.stack?.includes('404') || err.stack?.includes('NOT_FOUND')) {
    console.error("\nProject may not exist or screenId format is wrong.");
    console.error("Try using just the numeric project ID without 'projects/' prefix.");
  }
  process.exit(1);
});
