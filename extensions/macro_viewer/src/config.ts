import * as vscode from "vscode";

export function isPreviewEnabled(): boolean {
  const config = vscode.workspace.getConfiguration('macroViewer');
  return config.get<boolean>('features.preview.enabled', true);
}