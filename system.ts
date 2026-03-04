import os from "os"

export function getSystemInfo(): string {
  const cpu = os.cpus()[0].model
  const cores = os.cpus().length
  const totalMem = (os.totalmem() / 1024 / 1024).toFixed(2)
  const freeMem = (os.freemem() / 1024 / 1024).toFixed(2)
  const uptime = (os.uptime() / 60).toFixed(2)

  return `Sistema del Bot:

CPU: ${cpu}
Cores: ${cores}
RAM Total: ${totalMem} MB
RAM Libre: ${freeMem} MB
Uptime: ${uptime} minutos`
}