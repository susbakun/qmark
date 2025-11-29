"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showQuickPick = void 0;
const vscode_1 = require("vscode");
async function showQuickPick(items) {
    const result = await vscode_1.window.showQuickPick(items, {
        placeHolder: "Select a file",
    });
    let i = -1;
    if (result) {
        i = items.indexOf(result);
    }
    const item = [result, i];
    return item;
}
exports.showQuickPick = showQuickPick;
//# sourceMappingURL=InputBox.js.map