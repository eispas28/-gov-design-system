import * as React from "react";

export interface UploadFile {
  name: string;
  size?: string;
  progress?: number;
  status?: "uploading" | "done" | "error";
}

/** FileUpload — dashed dropzone + file list with progress. */
export interface FileUploadProps {
  files?: UploadFile[];
  hint?: string;
  onSelect?: (files: FileList) => void;
  onRemove?: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FileUpload(props: FileUploadProps): JSX.Element;
