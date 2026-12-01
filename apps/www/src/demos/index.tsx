import type { ComponentType } from "react";
import { blocksDemos } from "./blocks";

export interface DemoItem {
  component: ComponentType;
  file: string;
}

export function getDemo(name: string): DemoItem | undefined {
  return blocksDemos[name];
}
