import readline from 'node:readline/promises'

export default async function rl(msg){
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    const result = await rl.question(`${msg}\n`)
    rl.close()
    return result
}
