export declare function measure<T>(name: string, fn: () => T): T;
export declare function measureAsync<T>(name: string, fn: () => Promise<T>): Promise<T>;
