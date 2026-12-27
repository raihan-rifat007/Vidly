const { downloadVideo, getInfo } = require("./index");

async function test() {
  try {
    console.log("Testing vidly with untube...\n");

    const url = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

    const info = await getInfo(url);
    console.log("Metadata:");
    console.log("  Title:", info.title);
    console.log("  High quality:", info.highQuality);
    console.log("  Low quality:", info.lowQuality);
    console.log("");

    if (typeof info.title !== "string" || !info.title) {
      throw new Error("getInfo did not return a title");
    }
    if (!info.highQuality && !info.lowQuality) {
      throw new Error("getInfo did not return a downloadable URL");
    }

    const videoResult = await downloadVideo(url, "./test_video.mp4", {
      progress: true
    });
    console.log("Video downloaded:", videoResult.filePath, "\n");
    console.log("  Title:", videoResult.title);
    console.log("  Size:", videoResult.size, "bytes");
    console.log("");

    if (typeof videoResult.filePath !== "string" || !videoResult.filePath) {
      throw new Error("downloadVideo did not return a filePath");
    }
    if (typeof videoResult.size !== "number" || videoResult.size <= 0) {
      throw new Error("downloadVideo did not return a valid size");
    }

    console.log("\n All tests passed!");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

test();
