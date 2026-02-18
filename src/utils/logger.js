import fs from "fs";
import path from "path";
import pino from "pino";

const logDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const today = new Date().toISOString().split("T")[0];
const logFile = path.join(logDir, `app-${today}.log`);

export const logger = pino(
  {
    level: "error",
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  pino.transport({
    targets: [
      // ✅ Console (colored + single line)
      {
        target: "pino-pretty",
        level: "error",
        options: {
          colorize: true,
          singleLine: true,
          translateTime: "yyyy-mm-dd HH:MM:ss",
          ignore: "pid,hostname",
          messageFormat: '"{method} - {url}"',
        },
      },

      // ✅ File (same format, no color, multiline)
      {
        target: "pino-pretty",
        level: "error",
        options: {
          colorize: false, // remove ANSI codes
          singleLine: false, // multiline for stack traces
          translateTime: "yyyy-mm-dd HH:MM:ss",
          destination: logFile,
        },
      },
    ],
  }),
);
