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


## Accessibility

**Built in**

- The drop zone is focusable (`role="button"`) and opens the file picker; the hint is linked with `aria-describedby`.
- Each file's remove button is named "Remove file"; icons are `aria-hidden`.

**You provide**

- Allowed types and size limit in the helper text.
- Announce upload errors in text, not color only.

**Keyboard**

- Tab to the drop zone and press Enter or Space to choose files; Tab to remove buttons.

Family guidelines and related components: `components/Input/README.md`.
Types: `components/FileUpload/FileUpload.d.ts`. Source: `components/src/components/forms/FileUpload.jsx`.
