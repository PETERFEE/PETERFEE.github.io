import payload from "@/data/private-content.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json(payload);
}
