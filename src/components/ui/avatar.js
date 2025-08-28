"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Avatar = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var Avatar = function (_a) {
    var className = _a.className, children = _a.children;
    return ((0, jsx_runtime_1.jsx)("div", { className: "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ".concat(className), children: children }));
};
exports.Avatar = Avatar;
