import { networkInterfaces } from 'node:os'

// Catch accidental desktop launches on a connected host. The VM enforces isolation for children.
if (Object.values(networkInterfaces()).some((addresses) => addresses?.some((ip) => !ip.internal))) {
  throw new Error('Run this Orca build inside a VM with networking disabled.')
}
