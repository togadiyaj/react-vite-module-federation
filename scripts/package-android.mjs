import { cp, mkdir, rm } from 'node:fs/promises'

const remoteDist = new URL('../apps/remote/dist/', import.meta.url)
const hostRemoteDir = new URL('../apps/host/dist/remote/', import.meta.url)

await rm(hostRemoteDir, { recursive: true, force: true })
await mkdir(hostRemoteDir, { recursive: true })
await cp(remoteDist, hostRemoteDir, { recursive: true })
