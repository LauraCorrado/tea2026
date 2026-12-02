import { createContext } from "react";

import type { AccessibilitySettings } from "./accessibility.types";
import type { AccessibilityPresetName } from "./accessibility.presets";

interface AccessibilityContextValue {
  settings: AccessibilitySettings;

  activePreset: AccessibilityPresetName | null;

  updateSetting: <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K],
  ) => void;

  resetSettings: () => void;

  togglePreset: (preset: AccessibilityPresetName) => void;
}

export const AccessibilityContext =
  createContext<AccessibilityContextValue | null>(null);