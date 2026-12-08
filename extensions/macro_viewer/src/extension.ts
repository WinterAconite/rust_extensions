import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { spawn } from "child_process";
import { saved_file } from "common/detect/file";

/*
【目的】
　・指定したstruct, enumについているマクロの生成物を見れるようにすること
　・ 1. macro_output で 特定の構造体を指定
　　　・cargo rustc で展開結果を抽出
　　　・syn で対照型に関連する部分を抽出

【条件】
  ・セーブしたこと
  ・新しく更新されたこと
  ・UIでつけた マーク が付与されていること
*/

const markedRustMacro = new Map<string, Set<number>>();

export function activate(context: vscode.ExtensionContext) {
  //----------------------------------
  // rust がセーブされたとき
  //----------------------------------
  saved_file(
    context,
    "rust",
    (document) => {
       vscode.window.showInformationMessage('成功');
    }
  );


}

export function deactivate() {}