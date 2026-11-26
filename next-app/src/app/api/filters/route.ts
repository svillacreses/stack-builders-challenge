import { z } from "zod";
import { filterRequestSchema } from "@/lib/validations/filters.schema";
import { executeFilter } from "@/modules/filters/filters.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validation = filterRequestSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          error: "Invalid filter",
          details: z.treeifyError(validation.error),
        },
        { status: 400 }
      );
    }

    const result = await executeFilter(validation.data.filter);

    return Response.json(result);
  } catch (error) {
    console.error("Filter API error:", error);

    return Response.json(
      { error: "Failed to process filter request" },
      { status: 500 }
    );
  }
}
