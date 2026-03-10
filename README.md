# CAD Converter API

## Test

```bash
curl -X POST http://localhost:3000/api/convert -H "x-api-key: c66f9031dc3b8f424edfe5fe9258ef90" -F "file=@/Users/leondo/Desktop/inputDrawing.dxf" -F "outputFormat=png" --output output.png
```

## Docs

https://www.npmjs.com/package/@asposecloud/aspose-cad-cloud

```js
// Get your ClientId and ClientSecret from https://dashboard.aspose.cloud (free registration required).
const cadApi = new CadApi(process.env.CLIENT_SECRET, process.env.CLIENT_ID);

const request: GetDrawingSaveAsRequest = new GetDrawingSaveAsRequest(
{
    name: "inputDrawing.dxf",
    outputFormat: "png",
    folder: "InputFolder",
    storage: "My_Storage_Name",
    outPath: "output.png"
});

await cadApi.getDrawingSaveAs(request);
```
