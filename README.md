# CAD Converter API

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
