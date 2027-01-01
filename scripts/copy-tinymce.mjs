import { cpSync } from "node:fs";

cpSync("node_modules/tinymce", "public/tinymce", { recursive: true });
console.log("Copied tinymce assets to public/tinymce");
