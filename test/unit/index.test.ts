import assert from 'assert';

import once from 'call-once-next-tick';

describe('once', () => {
  describe('does not call multiple times', () => {
    const defer = typeof setImmediate === 'function' ? setImmediate : (fn: () => void) => setTimeout(fn, 0);

    for (const values of [[], [1], [1, 2], [1, 2, 3], [1, 2, 3, 4], [1, 2, 3, 4, 5], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7]]) {
      it(`${values.length} arguments`, (done) => {
        const args: unknown[][] = [];
        let calls = 0;
        let callback1: ReturnType<typeof once>;

        callback1 = once(function addArguments() {
          // biome-ignore lint/complexity/noArguments: Apply arguments
          args.push(Array.prototype.slice.call(arguments, 0));
          calls++;
          assert.equal(calls, 1);
          assert.deepEqual(args[0], values);
          callback1.apply(
            null,
            values.map((value) => Number(value) + 100)
          );
          defer(() => {
            assert.equal(calls, 1);
            assert.equal(args.length, 1);
            done();
          });
        });

        assert.ok(!args.length);
        callback1.apply(null, values);
        assert.ok(!args.length);
      });
    }
  });
});
