import { COPY_PART_1 } from './copyPart1';
import { COPY_PART_2 } from './copyPart2';
import { COPY_PART_3 } from './copyPart3';
import type { TemplateCopy } from './types';

export type { TemplateCopy, TemplateScreenCopy } from './types';

const TEMPLATE_COPY: Record<string, TemplateCopy> = {
  ...COPY_PART_1,
  ...COPY_PART_2,
  ...COPY_PART_3,
};

export function getTemplateCopy(templateId: string): TemplateCopy | undefined {
  return TEMPLATE_COPY[templateId];
}

export function listTemplateCopyIds(): string[] {
  return Object.keys(TEMPLATE_COPY);
}
