"use client";

import React from "react";

interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

export function Test({ children, className = "" }: TestProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

export default Test;
