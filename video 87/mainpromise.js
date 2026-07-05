import fs from "fs/promises"

let a = await fs.readFile("Sagar.txt")

console.log(a.toString())
