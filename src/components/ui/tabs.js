"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TabsTrigger = exports.TabsList = exports.Tabs = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var Tabs = function (_a) {
    var children = _a.children;
    return (0, jsx_runtime_1.jsx)("div", { children: children });
};
exports.Tabs = Tabs;
var TabsList = function (_a) {
    var children = _a.children;
    return (0, jsx_runtime_1.jsx)("div", { className: "flex", children: children });
};
exports.TabsList = TabsList;
var TabsTrigger = function (_a) {
    var value = _a.value, children = _a.children;
    return ((0, jsx_runtime_1.jsx)("button", { className: "data-[state=active]:bg-background data-[state=active]:text-foreground", children: children }));
};
exports.TabsTrigger = TabsTrigger;
