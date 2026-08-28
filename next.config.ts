import type { NextConfig } from "next"

// standalone so the Docker runtime stage copies a self-contained server.
const config: NextConfig = { output: "standalone" }

export default config
