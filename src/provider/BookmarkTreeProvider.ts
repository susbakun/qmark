import * as vscode from "vscode";
import { FileSystemObject } from "./FileSystemObject";
import fs = require("fs");
import * as path from "path";

export class BookmarkTreeProvider
  implements vscode.TreeDataProvider<FileSystemObject>
{
  public items: vscode.Uri[] = [];
  
  private _onDidChangeTreeData: vscode.EventEmitter<
    FileSystemObject | undefined | null | void
  > = new vscode.EventEmitter<FileSystemObject | undefined | null | void>();

  readonly onDidChangeTreeData: vscode.Event<
    FileSystemObject | undefined | null | void
  > = this._onDidChangeTreeData.event;

  constructor(private context: vscode.ExtensionContext) {
    this.getSettings();

    if (this.items.length > 0) this.refresh();
  }

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  async addItem(elementAddress: vscode.Uri) {
    if (
      this.items.some(
        (item) =>
          path.basename(item.path) === path.basename(elementAddress.path)
      )
    ) {
      const selectionResponse = await vscode.commands.executeCommand(
        "notifications-sample.showError"
      );
      if (selectionResponse) {
        this.items.push(elementAddress);
        this.refresh();
        this.saveWorkSpace();
      }
    } else if (this.items.findIndex((item) => item === elementAddress) === -1) {
      this.items.push(elementAddress);
      this.refresh();
      this.saveWorkSpace();
    }
  }

  async removeItem(elementAddress: vscode.Uri) {
    const ind = this.items.findIndex(
      (item) => item.path === elementAddress.path
    );
    if (ind !== -1) this.items.splice(ind, 1);
    this.refresh();
    this.saveWorkSpace();
  }

  async removeAllItems() {
    this.items = [];
    this.refresh();
    this.saveWorkSpace();
  }

  private getSettings(): void {
    this.items = this.context.workspaceState.get("savedWorkSpaceItems") || [];
  }

  saveWorkSpace(): void {
    this.context.workspaceState.update("savedWorkSpaceItems", this.items);
  }

  getFilesName(): string[] {
    const files = this.items.filter((item) => !this.isFolder(item.path));
    const fileNames = files.map((file) => path.basename(file.path));
    return fileNames;
  }

  getTreeItem(
    element: FileSystemObject
  ): FileSystemObject | Thenable<FileSystemObject> {
    return element;
  }

  getChildren(
    element?: FileSystemObject | undefined
  ): Promise<FileSystemObject[]> {
    if (element) {
      return this.directorySearch(element.resourceUri);
    } else {
      return this.items.length > 0
        ? this.createEntries(this.items)
        : Promise.resolve([]);
    }
  }

  private async createEntries(selectedFSObjects: vscode.Uri[]) {
    let folderSystem: FileSystemObject[] = [];

    for (const fsItem of selectedFSObjects) {
      const { path: filePath } = fsItem;
      const file = vscode.Uri.file(filePath);
      const isDirectory = this.isFolder(filePath)
        ? vscode.TreeItemCollapsibleState.Collapsed
        : vscode.TreeItemCollapsibleState.None;

      const isDuplicateFile = folderSystem.some(
        (fs) => fs.label === path.basename(filePath)
      );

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

      let fileObject = new FileSystemObject(
        `${path.basename(filePath)}`,
        file,
        isDirectory,
        isDuplicateFile ? this.getParentName(filePath) : undefined
      );

      // using ./ for just added duplicate file located on root
      const parentName = this.getParentName(fileObject.resourceUri.path);
      if (isDuplicateFile && this.isInRootDir(parentName)) {
        fileObject.description = "./";
      }

      folderSystem.push(fileObject);
    }

    return folderSystem;
  }

  private async directorySearch(uri: vscode.Uri) {
    const folders = await vscode.workspace.fs.readDirectory(uri);
    return folders
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map((item) => {
        const [name] = item;
        const filePath = `${uri.path}/${name}`;
        const isDirectory = this.isFolder(filePath)
          ? vscode.TreeItemCollapsibleState.Collapsed
          : vscode.TreeItemCollapsibleState.None;

        return new FileSystemObject(
          name,
          vscode.Uri.file(`${uri.path}/${name}`),
          isDirectory
        );
      });
  }
  public isFolder(path: string) {
    return fs.lstatSync(path).isDirectory();
  }
  private getParentName(filePath: string) {
    return path.basename(path.dirname(filePath));
  }

  private isInRootDir(fileName: string) {
    const workspaceName = this.getWorkspaceName();
    if (!workspaceName) return false;

    
    if (workspaceName === fileName) {
      return true;
    }
  }

  private getWorkspaceName() {
    return vscode.workspace.name;
  }
}
