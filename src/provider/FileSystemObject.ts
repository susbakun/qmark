import * as vscode from "vscode";

export class FileSystemObject extends vscode.TreeItem {
  resourceUri: vscode.Uri;
  command?: vscode.Command;

  constructor(
    public readonly label: string,
    uri: vscode.Uri,
    readonly collapsibleState: vscode.TreeItemCollapsibleState,
    parentName?: string
  ) {
    super(label, collapsibleState);
    this.tooltip = uri.fsPath;
    this.resourceUri = uri;
    this.description = parentName;
    this.command =
      collapsibleState === vscode.TreeItemCollapsibleState.None
        ? {
            arguments: [this],
            command: "qmark.openFile",
            title: this.label,
          }
        : undefined;
  }
}
