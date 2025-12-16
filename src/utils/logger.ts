import { saveRedis } from './redis';

export const error = (tag: string, err: any) => saveRedis(`${tag}:ERROR`, err);
export const log = (tag: string, data: any) => saveRedis(`${tag}:LOG`, data);
export const info = (tag: string, data: any) => saveRedis(`${tag}:INFO`, data);
