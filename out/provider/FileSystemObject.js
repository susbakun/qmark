"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileSystemObject = void 0;
const vscode = require("vscode");
class FileSystemObject extends vscode.TreeItem {
    constructor(label, uri, collapsibleState, parentName) {
        super(label, collapsibleState);
        this.label = label;
        this.collapsibleState = collapsibleState;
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
exports.FileSystemObject = FileSystemObject;
//# sourceMappingURL=FileSystemObject.js.map