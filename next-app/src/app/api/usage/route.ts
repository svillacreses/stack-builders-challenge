import { z } from "zod";
import { usageQuerySchema } from "@/lib/validations/usage.schema";
import { getUsageHistory } from "@/modules/usage/usage.service";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const validation = usageQuerySchema.safeParse(
      Object.fromEntries(searchParams.entries())
    );

    if (!validation.success) {
      return Response.json(
        {
          error: "Invalid query parameters",
          details: z.treeifyError(validation.error),
        },
        { status: 400 }
      );
    }

    const result = await getUsageHistory(validation.data);

    return Response.json(result);
  } catch (error) {
    console.error("Usage API error:", error);

    return Response.json(
      { error: "Failed to retrieve usage history" },
      { status: 500 }
    );
  }
}
