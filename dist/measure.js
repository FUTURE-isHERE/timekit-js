"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.measure = measure;
exports.measureAsync = measureAsync;
function measure(name, fn) {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    const seconds = ((end - start) / 1000).toFixed(3);
    const message = `${name} took ${seconds} seconds`;
    console.log(message);
    return result;
}
async function measureAsync(name, fn) {
    const start = performance.now();
    const result = await fn();
    const end = performance.now();
    const seconds = ((end - start) / 1000).toFixed(3);
    const message = `${name} took ${seconds} seconds`;
    console.log(message);
    return result;
}
