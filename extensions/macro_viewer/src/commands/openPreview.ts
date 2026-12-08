import * as vscode from "vscode";
import { isPreviewEnabled } from "../config.js";
import type { PreviewResult } from "../utils/types.js";

export async function runOpenPreview(): Promise<void> {
  if (!isPreviewEnabled()) {
    vscode.window.showInformationMessage("Preview feature is currently disabled.");
    return;
  }

  const result: PreviewResult = {
    title: "Macro Preview",
    summary: "TypeScript extension skeleton is running."
  };

  vscode.window.showInformationMessage(`${result.title}: ${result.summary}`);
}