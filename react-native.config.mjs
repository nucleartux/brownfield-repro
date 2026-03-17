import { join } from "path";

const androidCustomAppPath = join("android", "example");

const project = {
  android: {
    sourceDir: androidCustomAppPath,
    packageName: "com.example.repro",
  },
};

export default { project };
