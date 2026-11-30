import { describe, expect, it } from 'vitest';
import { pathsToRecord, pendingCommitMessage } from './pending-commit.js';

describe('pending commit', () => {
  it('feat for a story, fix for a report, and the issue is closed', () => {
    expect(pendingCommitMessage({ number: 30, title: 'Bouton Imprimer', type: 'story' })).toBe('feat: Bouton Imprimer\n\nCloses #30');
    expect(pendingCommitMessage({ number: 8, title: 'Le total est faux', type: 'bug' })).toMatch(/^fix: Le total est faux/);
  });
  it('a long title is shortened on one line', () => {
    const message = pendingCommitMessage({ number: 1, title: `${'mot '.repeat(40)}\nfin`, type: 'story' });
    expect(message.split('\n')[0].length).toBeLessThanOrEqual(80);
  });
  it('package-lock.json is left out unless package.json changed', () => {
    expect(pathsToRecord(['src/a.ts', 'package-lock.json'])).toEqual(['src/a.ts']);
    expect(pathsToRecord(['package.json', 'package-lock.json'])).toEqual(['package.json', 'package-lock.json']);
  });
});
