import readline from 'node:readline/promises'

export default async function rl(msg) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    const result = await rl.question(`${msg}\n`)
    rl.close()
    return result
}

export async function measuringTime(fn) {
    const start = new Date().getTime()
    await fn()
    const end = new Date().getTime();
    return ((end - start) / 1000).toFixed(2);
}
