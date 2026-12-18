import includesString from './includesString'

describe('includesString', () => {
    describe('should be true', () => {
        it('use the same cases', () => {
            expect(includesString('hello', 'hello world')).toBe(true)
            expect(includesString('hello', 'demo hello world')).toBe(true)
            expect(includesString('hello', 'demo hello')).toBe(true)
            expect(includesString('hello', 'helloworld')).toBe(true)
            expect(includesString('hello', 'helloworld123')).toBe(true)
            expect(includesString('hello123', 'hello123world')).toBe(true)
        })

        it('ignoring different cases in query', () => {
            expect(includesString('hEllO', 'hello world')).toBe(true)
            expect(includesString('hEllO', 'demo hello world')).toBe(true)
            expect(includesString('hEllO', 'demo hello')).toBe(true)
            expect(includesString('hEllO', 'helloworld')).toBe(true)
            expect(includesString('hEllO', 'helloworld123')).toBe(true)
            expect(includesString('hEllO', 'hello123world')).toBe(true)
        })

        it('ignoring different cases in text', () => {
            expect(includesString('hello', 'hEllO WoRlD')).toBe(true)
            expect(includesString('hello', 'DeMo hEllO WoRlD')).toBe(true)
            expect(includesString('hello', 'demo hEllo')).toBe(true)
            expect(includesString('hello', 'hEllOwOrLd')).toBe(true)
            expect(includesString('hello', 'hEllOwOrLd123')).toBe(true)
            expect(includesString('hello123', 'hEllo123wOrLd')).toBe(true)
        })

        it('ignoring different cases in query and text', () => {
            expect(includesString('hEllO', 'hEllO WoRlD')).toBe(true)
            expect(includesString('hEllO', 'DeMo hEllO WoRlD')).toBe(true)
            expect(includesString('hEllO', 'demo hEllo')).toBe(true)
            expect(includesString('hEllO', 'hEllOwOrLd')).toBe(true)
            expect(includesString('hEllO', 'hEllOwOrLd123')).toBe(true)
            expect(includesString('hEllO123', 'hEllo123wOrLd')).toBe(true)
        })
    })

    describe('should be false', () => {
        it('use the same cases', () => {
            expect(includesString('username', 'hello world')).toBe(false)
            expect(includesString('username', 'demo hello world')).toBe(false)
            expect(includesString('username', 'demo hello')).toBe(false)
            expect(includesString('username', 'helloworld')).toBe(false)
            expect(includesString('username', 'helloworld123')).toBe(false)
            expect(includesString('username123', 'hello123world')).toBe(false)
        })

        it('ignoring different cases in query', () => {
            expect(includesString('uSeRnAmE', 'hello world')).toBe(false)
            expect(includesString('uSeRnAmE', 'demo hello world')).toBe(false)
            expect(includesString('uSeRnAmE', 'demo hello')).toBe(false)
            expect(includesString('uSeRnAmE', 'helloworld')).toBe(false)
            expect(includesString('uSeRnAmE', 'helloworld123')).toBe(false)
            expect(includesString('uSeRnAmE123', 'hello123world')).toBe(false)
        })

        it('ignoring different cases in text', () => {
            expect(includesString('username', 'hEllO WoRlD')).toBe(false)
            expect(includesString('username', 'DeMo hEllO WoRlD')).toBe(false)
            expect(includesString('username', 'demo hEllo')).toBe(false)
            expect(includesString('username', 'hEllOwOrLd')).toBe(false)
            expect(includesString('username', 'hEllOwOrLd123')).toBe(false)
            expect(includesString('username123', 'hEllo123wOrLd')).toBe(false)
        })

        it('ignoring different cases in query and text', () => {
            expect(includesString('uSeRnAmE', 'hEllO WoRlD')).toBe(false)
            expect(includesString('uSeRnAmE', 'DeMo hEllO WoRlD')).toBe(false)
            expect(includesString('uSeRnAmE', 'demo hEllo')).toBe(false)
            expect(includesString('uSeRnAmE', 'hEllOwOrLd')).toBe(false)
            expect(includesString('uSeRnAmE', 'hEllOwOrLd123')).toBe(false)
            expect(includesString('uSeRnAmE123', 'hEllo123wOrLd')).toBe(false)
        })
    })
})
