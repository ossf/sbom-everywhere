import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { logoPath } from '../src/global/global';

describe('Catalog logos', () => {
    const files = fs.readdirSync('public/logos');

    it('keeps filenames unique on case-insensitive filesystems', () => {
        const seen = new Set();
        for (const file of files) {
            const key = file.toLowerCase();
            expect(seen.has(key), file).toBe(false);
            seen.add(key);
        }
    });

    it('distinguishes the SPDX standard from the spdx publisher', () => {
        expect(logoPath('SPDX')).toBe('logos/SPDX-standard.png');
        expect(logoPath('spdx')).toBe('logos/spdx.png');
        expect(files).toContain('SPDX-standard.png');
        expect(files).toContain('spdx.png');
    });
});
