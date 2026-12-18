FileUpload — dashed dropzone + file list with progress.

**You provide:** nothing required; every prop is optional.

| Prop | Type | Notes |
| --- | --- | --- |
| `files` | `UploadFile[]` |  |
| `hint` | `string` |  |
| `onSelect` | `(files: FileList) => void` |  |
| `onRemove` | `(index: number) => void` |  |

```jsx
<div style={{maxWidth:520}}><FileUpload files={[{name:"Birth certificate.pdf",size:"1.2 MB",status:"done",progress:100},{name:"Diploma.pdf",size:"3.4 MB",status:"uploading",progress:45}]} /></div>
```

Family guidelines and related components: `components/Input/README.md`.
Types: `components/FileUpload/FileUpload.d.ts`. Source: `components/src/components/forms/FileUpload.jsx`.
