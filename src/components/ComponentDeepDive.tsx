"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Eye, Settings, Info } from "lucide-react";

interface ComponentDeepDiveProps {
  title: string;
  description?: string;
  component: React.ReactNode;
  code?: string;
  props?: Array<{
    name: string;
    type: string;
    description: string;
    required?: boolean;
    defaultValue?: string;
  }>;
  variants?: Array<{
    name: string;
    component: React.ReactNode;
  }>;
  usage?: string;
}

export function ComponentDeepDive({
  title,
  description,
  component,
  code,
  props = [],
  variants = [],
  usage,
}: ComponentDeepDiveProps) {
  const [activeTab, setActiveTab] = useState("preview");

  return (
    <div className="w-full max-w-6xl mx-auto p-8 space-y-6 h-[477px] h-[210px] h-[146px]">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-4xl text-[#1A1A1A]">
          {title}
        </h1>
        {description && <p className="text-[#717171] text-lg">{description}</p>}
      </div>
      {/* Main Content */}
      <Card className="overflow-hidden border border-[#EBEBEB] shadow-sm">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="border-b border-[#EBEBEB] bg-[#FDFBF7] px-6 py-3">
            <TabsList className="bg-white">
              <TabsTrigger value="preview" className="gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </TabsTrigger>
              {code && (
                <TabsTrigger value="code" className="gap-2">
                  <Code className="w-4 h-4" />
                  Code
                </TabsTrigger>
              )}
              {props.length > 0 && (
                <TabsTrigger value="props" className="gap-2">
                  <Settings className="w-4 h-4" />
                  Props
                </TabsTrigger>
              )}
              {usage && (
                <TabsTrigger value="usage" className="gap-2">
                  <Info className="w-4 h-4" />
                  Usage
                </TabsTrigger>
              )}
            </TabsList>
          </div>

          {/* Preview Tab */}
          <TabsContent value="preview" className="p-8 bg-white">
            <div className="space-y-8">
              <div className="flex items-center justify-center min-h-[300px] p-8 bg-[#FDFBF7] rounded-lg border border-[#EBEBEB]">
                {component}
              </div>

              {/* Variants */}
              {variants.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display font-semibold text-xl text-[#1A1A1A]">
                    Variants
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {variants.map((variant, index) => (
                      <div
                        key={index}
                        className="p-6 bg-[#FDFBF7] rounded-lg border border-[#EBEBEB]"
                      >
                        <p className="text-sm font-medium text-[#484848] mb-4">
                          {variant.name}
                        </p>
                        <div className="flex items-center justify-center">
                          {variant.component}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Code Tab */}
          {code && (
            <TabsContent value="code" className="p-0">
              <div className="bg-[#1A1A1A] text-white p-6 overflow-x-auto">
                <pre className="text-sm font-mono">
                  <code>{code}</code>
                </pre>
              </div>
            </TabsContent>
          )}

          {/* Props Tab */}
          {props.length > 0 && (
            <TabsContent value="props" className="p-8 bg-white">
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-xl text-[#1A1A1A] mb-4">
                  Component Props
                </h3>
                <div className="space-y-4">
                  {props.map((prop, index) => (
                    <div
                      key={index}
                      className="p-4 border border-[#EBEBEB] rounded-lg space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono text-[#FF385C] bg-[#FDFBF7] px-2 py-1 rounded">
                          {prop.name}
                        </code>
                        <Badge
                          variant="outline"
                          className="text-xs text-[#484848]"
                        >
                          {prop.type}
                        </Badge>
                        {prop.required && (
                          <Badge className="text-xs bg-[#FF385C] text-white">
                            Required
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-[#717171]">
                        {prop.description}
                      </p>
                      {prop.defaultValue && (
                        <p className="text-xs text-[#484848]">
                          Default:{" "}
                          <code className="bg-[#FDFBF7] px-2 py-1 rounded">
                            {prop.defaultValue}
                          </code>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          )}

          {/* Usage Tab */}
          {usage && (
            <TabsContent value="usage" className="p-8 bg-white">
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-xl text-[#1A1A1A] mb-4">
                  Usage Guide
                </h3>
                <div className="prose prose-sm max-w-none">
                  <div className="text-[#484848] whitespace-pre-wrap">
                    {usage}
                  </div>
                </div>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </Card>
    </div>
  );
}
