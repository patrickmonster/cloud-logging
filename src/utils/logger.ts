// import { saveRedis } from './redis';

const saveRedis = async (key: string, data: any, expire = 60 * 5) => {
    // await client.set(key, JSON.stringify(data), 'EX', expire);
    console.log(Date.now(), key, data);
};

export const error = (tag: string, err: any) => saveRedis(`${tag}:ERROR`, err);
export const log = (tag: string, data: any) => saveRedis(`${tag}:LOG`, data);
export const info = (tag: string, data: any) => saveRedis(`${tag}:INFO`, data);
