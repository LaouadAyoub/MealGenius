// src/hooks/auth/useIsDemo.ts
"use client";

import { useState, useEffect } from 'react';

export const useIsDemo = () => {
  const [isDemo, setIsDemo] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const demoStatus = localStorage.getItem('isDemo');
    setIsDemo(demoStatus === 'true');
    setIsLoading(false);
  }, []);

  return { isDemo, isLoading };
};