import { createHash } from "crypto";

async function sha256Hash(data) {
  return createHash("sha256").update(JSON.stringify(data)).digest("hex");
}

export default sha256Hash;
