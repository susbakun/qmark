import * as vscode from "vscode";
import { BookmarkTreeProvider } from "./provider/BookmarkTreeProvider";
import { showQuickPick } from "./provider/InputBox";

export function activate(context: vscode.ExtensionContext) {
  const bookmarkTree = new BookmarkTreeProvider(context);

  vscode.window.registerTreeDataProvider("qmark", bookmarkTree),
    context.subscriptions.push(
      ...[
        vscode.commands.registerCommand("qmark.refreshEntry", () => {
          bookmarkTree.refresh();
        }),

        vscode.commands.registerCommand("qmark.addItem", (args) => {
          let filePath: string = "";
          if (args?.path) {
            filePath = args.path;
          } else if (vscode.window.activeTextEditor) {
            filePath = vscode.window.activeTextEditor.document.uri.path;
          } else {
            return;
          }
          bookmarkTree.addItem(vscode.Uri.parse(filePath));
        }),

        vscode.commands.registerCommand("qmark.removeItem", (args) => {
          let filePath: string = "";
          if (args?.resourceUri) {
            filePath = args.resourceUri.path;
          } else if (vscode.window.activeTextEditor) {
            filePath = vscode.window.activeTextEditor.document.uri.path;
          } else {
            return;
          }
          bookmarkTree.removeItem(vscode.Uri.parse(filePath));
        }),
        vscode.commands.registerCommand("qmark.removeAllItems", () => {
          bookmarkTree.removeAllItems();
        }),

        vscode.commands.registerCommand("qmark.openFile", (file) => {
          vscode.commands.executeCommand(
            "vscode.open",
            vscode.Uri.parse(file.resourceUri.path)
          );
        }),

        vscode.commands.registerCommand("qmark.open1", () => {
          const item = bookmarkTree.items[0];
          const isFile = !bookmarkTree.isFolder(item.path);
          if (item && isFile) {
            vscode.commands.executeCommand(
              "vscode.open",
              vscode.Uri.parse(bookmarkTree.items[0].path)
            );
          }
        }),

        vscode.commands.registerCommand("qmark.open2", () => {
          const item = bookmarkTree.items[1];
          const isFile = !bookmarkTree.isFolder(item.path);
          if (item && isFile) {
            vscode.commands.executeCommand(
              "vscode.open",
              vscode.Uri.parse(bookmarkTree.items[1].path)
            );
          }
        }),

        vscode.commands.registerCommand("qmark.open3", () => {
          const item = bookmarkTree.items[2];
          const isFile = !bookmarkTree.isFolder(item.path);
          if (item && isFile) {
            vscode.commands.executeCommand(
              "vscode.open",
              vscode.Uri.parse(bookmarkTree.items[2].path)
            );
          }
        }),

        vscode.commands.registerCommand("qmark.search", async () => {
          const [result, i] = await showQuickPick(bookmarkTree.getFilesName());
          if (result && i > -1) {
            await vscode.commands.executeCommand(
              "vscode.open",
              vscode.Uri.parse(bookmarkTree.items[i].path)
            );
          }
        }),

        vscode.commands.registerCommand(
          "notifications-sample.showError",
          async () => {
            const selection = await vscode.window.showWarningMessage(
              `There is a file with this name in bookmark tree, by accepting this 
              message it will added with this name but it's recommended to change
              the name of the file for avoiding confusion.`,
              "Accept",
              "Cancel"
            );
            if (selection === "Accept") {
              return true;
            }
          }
        ),
      ]
    );
}

export function deactivate() {}
