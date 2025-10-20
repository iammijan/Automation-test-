import * as fs from "fs";
import * as path from "path";

export function readProductsCsv(filePath: string) {
  const csv = fs.readFileSync(path.resolve(filePath), "utf-8");
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",");
  return lines.slice(1).map(line => {
    const values = line.split(",");
    return {
      [headers[0]]: values[0],
      [headers[1]]: values[1]
    };
  });
}