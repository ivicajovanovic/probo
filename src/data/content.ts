import raw from '../../content.md?raw';
import { parseContent } from './parseContent';

export const content = parseContent(raw);
export type { SiteContent } from './types';
