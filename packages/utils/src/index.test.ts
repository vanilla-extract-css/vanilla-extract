import { describe, expect, it } from 'vitest';
import { calc } from './';

describe('utils', () => {
  describe('calc', () => {
    it('standard usage', () => {
      expect(calc('10px').add('20px').toString()).toMatchInlineSnapshot(
        `"calc(10px + 20px)"`,
      );
      expect(calc('10px').add('20px', '30px').toString()).toMatchInlineSnapshot(
        `"calc(10px + 20px + 30px)"`,
      );
      expect(calc('20px').subtract('10px').toString()).toMatchInlineSnapshot(
        `"calc(20px - 10px)"`,
      );
      expect(
        calc('20px').subtract('5px', '5px').toString(),
      ).toMatchInlineSnapshot(`"calc(20px - 5px - 5px)"`);
      expect(calc('10px').multiply(10).toString()).toMatchInlineSnapshot(
        `"calc(10px * 10)"`,
      );
      expect(calc('10px').multiply(10, 2).toString()).toMatchInlineSnapshot(
        `"calc(10px * 10 * 2)"`,
      );
      expect(calc('10px').divide(10).toString()).toMatchInlineSnapshot(
        `"calc(10px / 10)"`,
      );
      expect(calc('10px').divide(10, 2).toString()).toMatchInlineSnapshot(
        `"calc(10px / 10 / 2)"`,
      );
      expect(
        calc('10px').add('20px').multiply(2).toString(),
      ).toMatchInlineSnapshot(`"calc((10px + 20px) * 2)"`);
      expect(
        calc('10px').add('20px').divide(2).toString(),
      ).toMatchInlineSnapshot(`"calc((10px + 20px) / 2)"`);
      expect(
        calc('20px').subtract('10px').negate().toString(),
      ).toMatchInlineSnapshot(`"calc((20px - 10px) * -1)"`);
      expect(
        calc('10px').multiply(100).divide(2).negate().toString(),
      ).toMatchInlineSnapshot(`"calc(((10px * 100) / 2) * -1)"`);
      expect(
        calc('10px')
          .add('50px')
          .subtract('20px')
          .multiply(100)
          .divide(2)
          .negate()
          .toString(),
      ).toMatchInlineSnapshot(
        `"calc(((((10px + 50px) - 20px) * 100) / 2) * -1)"`,
      );
    });

    it('keeps "calc" inside custom property names', () => {
      expect(
        calc('var(--calc-gap)').add('1px').toString(),
      ).toMatchInlineSnapshot(`"calc(var(--calc-gap) + 1px)"`);
      expect(
        calc.add('var(--calcWidth)', calc.add('2px', '3px')),
      ).toMatchInlineSnapshot(`"calc(var(--calcWidth) + (2px + 3px))"`);
    });

    it('unwraps nested calc after an opening paren or space', () => {
      expect(
        calc.add('1px', 'min(calc(2px + 3px), 4px)'),
      ).toMatchInlineSnapshot(`"calc(1px + min((2px + 3px), 4px))"`);
      expect(
        calc.add('var(--calc-gap)', 'calc(2px + 3px)'),
      ).toMatchInlineSnapshot(`"calc(var(--calc-gap) + (2px + 3px))"`);
      expect(
        calc.add('1px', calc.add('2px', calc.add('3px', '4px'))),
      ).toMatchInlineSnapshot(`"calc(1px + (2px + (3px + 4px)))"`);
    });

    it('bailing early', () => {
      expect(calc('10px').toString()).toMatchInlineSnapshot(`"10px"`);
    });

    it('string coercion', () => {
      expect(calc('10px').toString()).toMatchInlineSnapshot(`"10px"`);
      expect(calc('10px').add('20px').toString()).toMatchInlineSnapshot(
        `"calc(10px + 20px)"`,
      );
      expect(`${calc('10px').add('20px')}`).toMatchInlineSnapshot(
        `"calc(10px + 20px)"`,
      );
      expect(
        `${calc('10px').add(calc('20px').subtract('4em'))}`,
      ).toMatchInlineSnapshot(`"calc(10px + (20px - 4em))"`);
      expect(`${calc('10px').add(calc('20px'))}`).toMatchInlineSnapshot(
        `"calc(10px + 20px)"`,
      );
    });
  });

  it('add', () => {
    expect(calc.add(1, 2)).toMatchInlineSnapshot(`"calc(1 + 2)"`);
    expect(calc.add(1, 2, 3)).toMatchInlineSnapshot(`"calc(1 + 2 + 3)"`);
    expect(calc.add('1', 2, 3 - 4)).toMatchInlineSnapshot(`"calc(1 + 2 + -1)"`);
    expect(calc.add('10px', '2em')).toMatchInlineSnapshot(`"calc(10px + 2em)"`);
    expect(
      calc.add('10px', '2em', calc.add('2', '6rem')),
    ).toMatchInlineSnapshot(`"calc(10px + 2em + (2 + 6rem))"`);
    expect(
      calc.add(
        calc.multiply(
          calc.subtract('10px', '2em'),
          calc.add('2', '6rem'),
          '4px',
        ),
      ),
    ).toMatchInlineSnapshot(`"calc(((10px - 2em) * (2 + 6rem) * 4px))"`);
  });

  it('subtract', () => {
    expect(calc.subtract(1, 2)).toMatchInlineSnapshot(`"calc(1 - 2)"`);
    expect(calc.subtract(1, 2, 3)).toMatchInlineSnapshot(`"calc(1 - 2 - 3)"`);
    expect(calc.subtract('1', 2, 3 - 4)).toMatchInlineSnapshot(
      `"calc(1 - 2 - -1)"`,
    );
    expect(calc.subtract('10px', '2em')).toMatchInlineSnapshot(
      `"calc(10px - 2em)"`,
    );
    expect(
      calc.subtract('10px', '2em', calc.add('2', '6rem')),
    ).toMatchInlineSnapshot(`"calc(10px - 2em - (2 + 6rem))"`);
  });

  it('multiply', () => {
    expect(calc.multiply(1, 2)).toMatchInlineSnapshot(`"calc(1 * 2)"`);
    expect(calc.multiply(1, 2, 3)).toMatchInlineSnapshot(`"calc(1 * 2 * 3)"`);
    expect(calc.multiply('1', 2, 3 - 4)).toMatchInlineSnapshot(
      `"calc(1 * 2 * -1)"`,
    );
    expect(calc.multiply('10px', '2em')).toMatchInlineSnapshot(
      `"calc(10px * 2em)"`,
    );
    expect(
      calc.multiply('10px', '2em', calc.add('2', '6rem')),
    ).toMatchInlineSnapshot(`"calc(10px * 2em * (2 + 6rem))"`);
  });

  it('divide', () => {
    expect(calc.divide(1, 2)).toMatchInlineSnapshot(`"calc(1 / 2)"`);
    expect(calc.divide(1, 2, 3)).toMatchInlineSnapshot(`"calc(1 / 2 / 3)"`);
    expect(calc.divide('1', 2, 3 - 4)).toMatchInlineSnapshot(
      `"calc(1 / 2 / -1)"`,
    );
    expect(calc.divide('10px', '2em')).toMatchInlineSnapshot(
      `"calc(10px / 2em)"`,
    );
    expect(
      calc.divide('10px', '2em', calc.add('2', '6rem')),
    ).toMatchInlineSnapshot(`"calc(10px / 2em / (2 + 6rem))"`);
  });

  it('negate', () => {
    expect(calc.negate(2)).toMatchInlineSnapshot(`"calc(2 * -1)"`);
    expect(calc.negate(3 - 4)).toMatchInlineSnapshot(`"calc(-1 * -1)"`);
    expect(calc.negate(calc.add('10px', '2em'))).toMatchInlineSnapshot(
      `"calc((10px + 2em) * -1)"`,
    );
  });
});
