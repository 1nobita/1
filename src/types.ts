/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ShoppableItem {
  id: string;
  name: string;
  price: string;
  matchScore: number; // percentage (e.g., 95)
  image: string;
  link: string;
  category: "Furniture" | "Lighting" | "Textiles" | "Decor";
  description: string;
}

export interface DesignStyle {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  colorPalette: string[];
  suggestedProducts: Omit<ShoppableItem, 'id'>[];
}

export interface Message {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  shoppableItems?: ShoppableItem[];
  suggestedPrompts?: string[];
}

export interface PresetRoom {
  id: string;
  name: string;
  description: string;
  originalImage: string;
  styles: {
    [styleId: string]: {
      imageUrl: string;
      description: string;
      analysis: string[];
      shoppableItems: ShoppableItem[];
    };
  };
}

export interface CustomGenerationResponse {
  imageUrl: string;
  styleId: string;
  analysis: string[];
  description: string;
  shoppableItems: ShoppableItem[];
}
