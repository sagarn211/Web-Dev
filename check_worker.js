const metroConfig = require("@expo/metro-config");
console.log("unstable_transformerPath:", metroConfig.unstable_transformerPath);

try {
    const worker = require(metroConfig.unstable_transformerPath);
    console.log("Worker loaded successfully!");
} catch (e) {
    console.error("FAILED to load worker:");
    console.error(e);
}
