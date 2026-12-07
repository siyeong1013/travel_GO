import { describe, expect, it } from 'vitest';
import { splitChecklistInput } from '@/features/checklist/checklistDisplay';

describe('splitChecklistInput', () => {
  it('splits at commas and line breaks, trimmed, without empty parts', () => {
    expect(splitChecklistInput(' 여권 ')).toEqual(['여권']);
    expect(splitChecklistInput('여권, 선크림,,  ，샌들\n모자')).toEqual(['여권', '선크림', '샌들', '모자']);
    expect(splitChecklistInput(' , ')).toEqual([]);
  });
});
