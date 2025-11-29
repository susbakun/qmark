# QMark - Quera Bookmark Extension

A VS Code extension that provides a bookmark tree in the Explorer sidebar, allowing you to quickly access frequently used files and folders.

## Overview

QMark (Quera Bookmark) was developed as an assignment for [Quera College](https://quera.org/college/13017/chapter/52324/lesson/176651/). This extension enhances your VS Code workflow by providing a dedicated bookmark panel where you can save and quickly access your most important files and directories.

## Features

- **Bookmark Tree View**: A dedicated "Explorer Bookmark" panel in the VS Code Explorer sidebar
- **Add Files/Folders**: Right-click any file or folder in the Explorer to add it to your bookmarks
- **Quick Access Shortcuts**: 
  - `Cmd+Alt+1` - Open first bookmark
  - `Cmd+Alt+2` - Open second bookmark
  - `Cmd+Alt+3` - Open third bookmark
  - `Cmd+Alt+S` - Search through bookmarks
- **Search Functionality**: Quick search dialog to find and open any bookmarked file
- **Persistent Storage**: Bookmarks are saved across VS Code sessions
- **Folder Navigation**: Expand bookmarked folders to browse their contents
- **Duplicate Detection**: Smart handling of files with the same name by showing parent directory context

## Usage

### Adding Bookmarks

1. Right-click on any file or folder in the VS Code Explorer
2. Select "Add to Bookmark Tree" from the context menu
3. The item will appear in the "Explorer Bookmark" panel

### Removing Bookmarks

- Right-click on a bookmark in the "Explorer Bookmark" panel
- Select "Remove from Explorer Bookmark"
- Or use the "Remove All Items" button in the panel header to clear all bookmarks

### Quick Access

- Use keyboard shortcuts (`Cmd+Alt+1/2/3`) to instantly open your top three bookmarks
- Press `Cmd+Alt+S` to open a search dialog and quickly find any bookmarked file

## Installation

### Development Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the TypeScript code:
   ```bash
   npm run compile
   ```
4. Press `F5` in VS Code to open a new Extension Development Host window with the extension loaded

### Building

```bash
npm run compile
```

### Watch Mode

```bash
npm run watch
```

## Project Structure

```
src/
├── extension.ts              # Main extension entry point
└── provider/
    ├── BookmarkTreeProvider.ts  # Tree data provider implementation
    ├── FileSystemObject.ts      # File system object model
    └── InputBox.ts              # Quick pick input dialog
```

## Requirements

- VS Code version 1.75.0 or higher
- Node.js 16.x or higher

## Technologies Used

- TypeScript
- VS Code Extension API
- Node.js File System API

## License

This project was created as an assignment for Quera College.

