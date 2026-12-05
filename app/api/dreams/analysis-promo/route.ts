import { analysisPromo } from "../_lib/analysisPromo";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return analysisPromo(request);
}
