import { createServer } from 'node:http'
import { once } from 'node:events'
import { expect, it } from 'vitest'
import { getMainHttpClient } from './http-client'

it('accepts a loopback response and refuses external URLs and redirects', async () => {
  const server = createServer((request, response) => {
    if (request.url === '/redirect') {
      response.writeHead(302, { location: '/target' })
    }
    response.end('local')
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    const address = server.address()
    if (!address || typeof address === 'string') {
      throw new Error('Missing local test port')
    }
    const url = `http://127.0.0.1:${address.port}`
    const client = getMainHttpClient()
    expect(await (await client.fetch(url)).text()).toBe('local')
    await expect(client.fetch('https://example.invalid')).rejects.toThrow('numeric loopback')
    await expect(client.fetch('http://192.0.2.1')).rejects.toThrow('numeric loopback')
    await expect(client.fetch(`${url}/redirect`, { redirect: 'follow' })).rejects.toThrow()
  } finally {
    server.closeAllConnections()
    await new Promise<void>((resolve) => server.close(() => resolve()))
  }
})
