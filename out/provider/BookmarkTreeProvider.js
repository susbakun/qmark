"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookmarkTreeProvider = void 0;
const vscode = require("vscode");
const FileSystemObject_1 = require("./FileSystemObject");
const fs = require("fs");
const path = require("path");
class BookmarkTreeProvider {
    constructor(context) {
        this.context = context;
        this.items = [];
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
        this.getSettings();
        if (this.items.length > 0)
            this.refresh();
    }
    refresh() {
        this._onDidChangeTreeData.fire();
    }
    async addItem(elementAddress) {
        if (this.items.some((item) => path.basename(item.path) === path.basename(elementAddress.path))) {
            const selectionResponse = await vscode.commands.executeCommand("notifications-sample.showError");
            if (selectionResponse) {
                this.items.push(elementAddress);
                this.refresh();
                this.saveWorkSpace();
            }
        }
        else if (this.items.findIndex((item) => item === elementAddress) === -1) {
            this.items.push(elementAddress);
            this.refresh();
            this.saveWorkSpace();
        }
    }
    async removeItem(elementAddress) {
        const ind = this.items.findIndex((item) => item.path === elementAddress.path);
        if (ind !== -1)
            this.items.splice(ind, 1);
        this.refresh();
        this.saveWorkSpace();
    }
    async removeAllItems() {
        this.items = [];
        this.refresh();
        this.saveWorkSpace();
    }
    getSettings() {
        this.items = this.context.workspaceState.get("savedWorkSpaceItems") || [];
    }
    saveWorkSpace() {
        this.context.workspaceState.update("savedWorkSpaceItems", this.items);
    }
    getFilesName() {
        const files = this.items.filter((item) => !this.isFolder(item.path));
        const fileNames = files.map((file) => path.basename(file.path));
        return fileNames;
    }
    getTreeItem(element) {
        return element;
    }
    getChildren(element) {
        if (element) {
            return this.directorySearch(element.resourceUri);
        }
        else {
            return this.items.length > 0
                ? this.createEntries(this.items)
                : Promise.resolve([]);
        }
    }
    async createEntries(selectedFSObjects) {
        let folderSystem = [];
        for (const fsItem of selectedFSObjects) {
            const { path: filePath } = fsItem;
            const file = vscode.Uri.file(filePath);
            const isDirectory = this.isFolder(filePath)
                ? vscode.TreeItemCollapsibleState.Collapsed
                : vscode.TreeItemCollapsibleState.None;
            const isDuplicateFile = folderSystem.some((fs) => fs.label === path.basename(filePath));
            if (isDuplicateFile) {
                folderSystem = folderSystem.map((fs) => {
                    if (fs.label === path.basename(filePath)) {
                        let parentName = this.getParentName(fs.resourceUri.path);
                        // using ./ for already existing duplicate file located 
                        // on root
                        if (this.isInRootDir(parentName)) {
                            parentName = "./";
                        }
                        return { ...fs, description: parentName };
                    }
                    return fs;
                });
            }
            let fileObject = new FileSystemObject_1.FileSystemObject(`${path.basename(filePath)}`, file, isDirectory, isDuplicateFile ? this.getParentName(filePath) : undefined);
            // using ./ for just added duplicate file located on root
            const parentName = this.getParentName(fileObject.resourceUri.path);
            if (isDuplicateFile && this.isInRootDir(parentName)) {
                fileObject.description = "./";
            }
            folderSystem.push(fileObject);
        }
        return folderSystem;
    }
    async directorySearch(uri) {
        const folders = await vscode.workspace.fs.readDirectory(uri);
        return folders
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map((item) => {
            const [name] = item;
            const filePath = `${uri.path}/${name}`;
            const isDirectory = this.isFolder(filePath)
                ? vscode.TreeItemCollapsibleState.Collapsed
                : vscode.TreeItemCollapsibleState.None;
            return new FileSystemObject_1.FileSystemObject(name, vscode.Uri.file(`${uri.path}/${name}`), isDirectory);
        });
    }
    isFolder(path) {
        return fs.lstatSync(path).isDirectory();
    }
    getParentName(filePath) {
        return path.basename(path.dirname(filePath));
    }
    isInRootDir(fileName) {
        const workspaceName = this.getWorkspaceName();
        if (!workspaceName)
            return false;
        if (workspaceName === fileName) {
            return true;
        }
    }
    getWorkspaceName() {
        return vscode.workspace.name;
    }
}
exports.BookmarkTreeProvider = BookmarkTreeProvider;
//# sourceMappingURL=BookmarkTreeProvider.js.map