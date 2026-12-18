import isEqual from './isEqual'

describe('isEqual helper', () => {
    describe('should be equal', () => {
        test('simple objects', () => {
            const objOne = { a: 'a', b: 'b' }
            const objTwo = { a: 'a', b: 'b' }

            expect(isEqual(objOne, objTwo)).toBeTruthy()
        })

        test('objects with array values', () => {
            const objOne = { users: ['user1', 'user2', 'user3'] }
            const objTwo = { users: ['user1', 'user2', 'user3'] }

            expect(isEqual(objOne, objTwo)).toBeTruthy()
        })

        test('objects with boolean values', () => {
            const objOne = { hasAudio: true, hasVideo: false }
            const objTwo = { hasAudio: true, hasVideo: false }

            expect(isEqual(objOne, objTwo)).toBeTruthy()
        })

        test('objects with mixed values', () => {
            const objOne = {
                a: 'a',
                b: 'b',
                ids: ['idOne', 'idTwo', 'idThree'],
                isActive: true,
            }
            const objTwo = {
                a: 'a',
                b: 'b',
                ids: ['idOne', 'idTwo', 'idThree'],
                isActive: true,
            }

            expect(isEqual(objOne, objTwo)).toBeTruthy()
        })
    })

    describe('should NOT be equal', () => {
        test('simple objects', () => {
            const objOne = { a: 'a', b: 'b' } as Record<string, string>
            const objTwo = { a: 'a', c: 'c' } as Record<string, string>

            expect(isEqual(objOne, objTwo)).toBeFalsy()
        })

        test('objects with array values', () => {
            const objOne = { users: ['user1', 'user2', 'user3'] }
            const objTwo = { users: ['user1', 'user4', 'user5'] }

            expect(isEqual(objOne, objTwo)).toBeFalsy()
        })

        test('objects with boolean values', () => {
            const objOne = { hasAudio: true, hasVideo: true }
            const objTwo = { hasAudio: false, hasVideo: false }

            expect(isEqual(objOne, objTwo)).toBeFalsy()
        })

        test('objects with mixed values', () => {
            const objOne = {
                a: 'a',
                b: 'b',
                ids: ['idOne', 'idTwo', 'idThree'],
                isActive: true,
            }
            const objTwo = {
                a: 'a',
                b: 'b',
                ids: ['idOne', 'idFour', 'idFive'],
                isActive: false,
            }

            expect(isEqual(objOne, objTwo)).toBeFalsy()
        })
    })
})
