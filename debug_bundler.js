const { loadConfig } = require("metro-config");
const Bundler = require("metro/private/Bundler");

async function debug() {
    try {
        console.log("Loading Metro config...");
        const config = await loadConfig();
        
        console.log("Manually creating Bundler...");
        const BundlerClass = Bundler.default || Bundler;
        const bundler = new BundlerClass(config);
        
        console.log("Waiting for initialization...");
        await bundler._initializedPromise;
        
        if (!bundler._transformer) {
            fs.writeFileSync("debug_result.txt", "FATAL: transformer is UNDEFINED");
        } else {
            fs.writeFileSync("debug_result.txt", "SUCCESS: Bundler initialized.");
        }
    } catch (error) {
        fs.writeFileSync("debug_result.txt", "ERROR: " + error.stack);
    }
}
const fs = require("fs");
debug();
