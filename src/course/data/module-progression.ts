import { COURSE_MODULE_META } from "./module-meta.ts";

export function isModuleUnlocked(moduleId: string, completedModuleIds: string[]) {
  const index = COURSE_MODULE_META.findIndex((module) => module.id === moduleId);
  if (index < 0) return false;
  if (index === 0) return true;
  const previous = COURSE_MODULE_META[index - 1];
  return completedModuleIds.includes(previous.id);
}

export function isFinalUnlocked(completedModuleIds: string[]) {
  return COURSE_MODULE_META.every((module) => completedModuleIds.includes(module.id));
}
