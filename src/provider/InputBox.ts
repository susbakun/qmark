import { window } from "vscode";

type Result = undefined | string;

export async function showQuickPick(items: string[]) {
  const result: Result = await window.showQuickPick(items, {
    placeHolder: "Select a file",
  });
  let i: number = -1;
  if (result) {
    i = items.indexOf(result);
  }
  const item: [Result, number] = [result, i];
  return item;
}
