
const { capitalizeWords, filterActiveUsers, logAction } = require('../index');

describe('capitalizeWords()', () => {
    test('capitalizes the first letter of each word', () => {
        expect(capitalizeWords('hello world')).toBe('Hello World');
    });

    test('preserves spacing and capitalizes after punctuation like hyphens', () => {
        expect(capitalizeWords('multiple   words')).toBe('Multiple   Words');
        expect(capitalizeWords('hello-world')).toBe('Hello-World');
    });

    test('returns empty string unchanged', () => {
        expect(capitalizeWords('')).toBe('');
    });
});

describe('filterActiveUsers()', () => {
    test('returns only users with isActive === true', () => {
        const users = [
            { name: 'Alice', isActive: true },
            { name: 'Bob', isActive: false },
            { name: 'Carol', isActive: true },
        ];

        expect(filterActiveUsers(users)).toEqual([
            { name: 'Alice', isActive: true },
            { name: 'Carol', isActive: true },
        ]);
    });

    test('returns empty array when no users are active', () => {
        expect(filterActiveUsers([{ name: 'X', isActive: false }])).toEqual([]);
        expect(filterActiveUsers([])).toEqual([]);
    });
});

describe('logAction()', () => {
    test('includes username and action and a valid ISO timestamp', () => {
        const out = logAction('login', 'Alice');
        expect(out).toMatch(/^User Alice performed login at \d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/);
    });

    test('returns deterministic message when Date is mocked', () => {
        const RealDate = Date;
        const fixed = new RealDate('2024-11-27T12:00:00Z');

        global.Date = class extends RealDate {
            constructor(...args) {
                if (args.length === 0) return new RealDate(fixed.toISOString());
                return new RealDate(...args);
            }

            static now() {
                return fixed.getTime();
            }
        };

        const out = logAction('login', 'Alice');
        expect(out).toBe('User Alice performed login at 2024-11-27T12:00:00.000Z');

        // restore Date
        global.Date = RealDate;
    });
});

