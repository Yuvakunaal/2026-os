import { YEAR } from '../../data/year';

/* The two stories that live inside the Inbox, as attachments on mails. One with no words yet is hidden. */
export type Kind = 'memory' | 'january';
export const ATTACHMENTS: Record<Kind, { title: string; has: boolean }> = {
  memory: { title: 'Broken files', has: YEAR.memories.length > 0 },
  january: { title: 'January you', has: YEAR.january.length > 0 },
};
