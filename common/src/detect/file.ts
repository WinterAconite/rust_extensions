import * as vscode from "vscode";


export function saved_file(
  context: vscode.ExtensionContext,
  language: string,
  process: (document: vscode.TextDocument) => void
) {
  const changedFiles = new Set<string>();

  //------------------------------------------------
  // 変更された [言語] ファイルの検出
  //------------------------------------------------
  //-----------------------------
  // 変更されたとき
  //-----------------------------
  const changeListener = vscode.workspace.onDidChangeTextDocument((event) => {
    const doc = event.document;

    if (
      // ファイルであること
      doc.uri.scheme !== "file"
      // [言語] ファイルであること
      || doc.languageId !== language
      // 変更されたこと
      || event.contentChanges.length <= 0
    ) {
      return;
    }

    changedFiles.add(doc.uri.toString());
  });


  //-----------------------------
  // 保存されたとき
  //-----------------------------
  const saveListener = vscode.workspace.onDidSaveTextDocument((document) => {
    if (
      // ファイルである
      document.uri.scheme !== "file"
      // [言語] ファイルである
      || document.languageId !== language
    ){
      return;
    }

    const uriStr = document.uri.toString();

    // このファイルは変更済みの [言語]ファイル か
    if (!changedFiles.has(uriStr)) {
      return;
    }

    // フラグ消去( =保存完了 )
    changedFiles.delete(uriStr);

    process(document);

  });

  context.subscriptions.push(changeListener, saveListener);

}