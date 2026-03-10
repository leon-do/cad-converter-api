import { NextRequest, NextResponse } from "next/server";
import { CadApi, UploadFileRequest, ConvertRequest, DeleteFileRequest } from "@asposecloud/aspose-cad-cloud";

const cadApi = new CadApi(process.env.CLIENT_SECRET as string, process.env.CLIENT_ID as string);

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const outputFormat = (formData.get("outputFormat") as string) ?? "png";

  const apiKey = req.headers.get("x-api-key");
  if (apiKey !== process.env.CLIENT_SECRET) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!file) {
    return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
  }

  const filename = file.name;
  const drawingData = Buffer.from(await file.arrayBuffer());

  // Step 1: Upload
  await cadApi.uploadFile(new UploadFileRequest({ path: filename, file: drawingData }));

  let result: Buffer;
  try {
    // Step 2: Convert
    result = await cadApi.convert(new ConvertRequest({ drawingData, outputFormat }));
  } finally {
    // Step 3: Delete uploaded file
    await cadApi.deleteFile(new DeleteFileRequest({ path: filename }));
  }

  return new NextResponse(new Uint8Array(result!), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="output.${outputFormat}"`,
    },
  });
}
