import { useState } from 'react';

export const Tabs = ({ children }) => <div>{children}</div>;
export const TabsList = ({ children }) => <div className="flex">{children}</div>;
export const TabsTrigger = ({ value, children }) => (
  <button className="data-[state=active]:bg-background data-[state=active]:text-foreground">
    {children}
  </button>
);