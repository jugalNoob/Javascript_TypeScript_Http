9. infer

Extract types inside conditional types.

type Return<T> = T extends (...args:any[])=>infer R ? R : never;

Example

function test(){

    return 100;
}
type Result=Return<typeof test>;

Output

number