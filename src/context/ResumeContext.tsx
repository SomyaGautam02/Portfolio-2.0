"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { siteConfig } from "@/config/site";

interface ResumeContextData {
  cvLink: string;
  arsenal: typeof siteConfig.arsenal;
}

const defaultData: ResumeContextData = {
  cvLink: siteConfig.cvLink,
  arsenal: siteConfig.arsenal,
};

const ResumeContext = createContext<ResumeContextData>(defaultData);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeContextData>(defaultData);

  useEffect(() => {
    fetch("/config.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load config.json");
        }
        return res.json();
      })
      .then((jsonData) => {
        if (jsonData.cvLink && jsonData.arsenal) {
          setData({
            cvLink: jsonData.cvLink,
            arsenal: jsonData.arsenal,
          });
        }
      })
      .catch((err) => {
        console.warn("ResumeContext: Loading config.json failed, falling back to static config.", err);
      });
  }, []);

  return (
    <ResumeContext.Provider value={data}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  return useContext(ResumeContext);
}
