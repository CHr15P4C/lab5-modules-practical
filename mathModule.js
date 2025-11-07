// mathModule.js
export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }

export default function multiply(a, b) { return a*b; }
//IMPORTS
import { toUpperCase } from './stringModule.js';
import { findMax } from './arrayModule.js';
export function addAndLogUpper(a, b) {
    const result = add(a, b);
    console.log(toUpperCase(result.toString()));
}

export function combinationFunction(arr, b){
    return toUpperCase(multiply(findMax(arr), b).toString());
}

console.log(toUpperCase(multiply(findMax([1, 5, 4, 6]), 6).toString()));