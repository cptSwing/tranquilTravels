/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-return */

/*
 * Chain several functions together, where the preceding function's output is the input for the next function
 *
 * Usage:
 *      `pipe(function1, function2, function3)(initialValue)`
 *
 * This could be used to define chained transforms, for instance:
 * ```
 * const trim = (s: string) => s.trim();
 * const lowercase = (s: string) => s.toLowerCase();
 * const addPrefix = (s: string) => `user_${s}`;
 *
 * const processUsername = pipe(trim, lowercase, addPrefix)("  JOHN  ")
 * ```
 */

function pipeFunctions<F extends AnyFunction[]>(...functions: ChainedFunctions<F>): (value: Parameter<FirstFunction<F>>) => ReturnType<LastFunction<F>> {
    return (initialValue: any) => functions.reduce((prevValue, curFunction) => curFunction(prevValue), initialValue);
}

export default pipeFunctions;

/** Type Definitions */

type AnyFunction = (arg: any) => any;

// get type of first and last function
type FirstFunction<F extends AnyFunction[]> = F[0];
type LastFunction<F extends AnyFunction[]> = F extends [...AnyFunction[], infer Last extends AnyFunction] ? Last : never;

type Parameter<F extends AnyFunction> = Parameters<F>[0];

// Check that each function's output matches the next function's input
type ChainedFunctions<Functions> = Functions extends [
    infer PipedFunction_1 extends AnyFunction,
    infer PipedFunction_2 extends AnyFunction,
    ...infer Rest extends AnyFunction[],
]
    ? ReturnType<PipedFunction_1> extends Parameter<PipedFunction_2>
        ? [PipedFunction_1, ...ChainedFunctions<[PipedFunction_2, ...Rest]>]
        : never
    : Functions;
