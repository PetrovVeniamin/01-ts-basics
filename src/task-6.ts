function getFirstElement<T>(arr: T[]):  T {
  return arr[0];
}

const numberResult =
getFirstElement<number>([1, 2, 3]);           // 1
console.log(numberResult);

const stringResult =
getFirstElement<string>(["a", "b", "c"]);     // "a"
console.log(stringResult);

const booleanResult = getFirstElement<boolean>([true, false, true]); // true
console.log(booleanResult);

const mixedResult = getFirstElement<number | string>([1, "hello"]);
console.log(mixedResult);
