import { afterEach, describe, expect, it, vi } from 'vitest'
import worker from '../index'

const site = new Response('the game')
const env = { ASSETS: { fetch: vi.fn(async () => site) } } as unknown as Parameters<
  typeof worker.fetch
>[1]

function send(path: string, init?: RequestInit) {
  return worker.fetch(new Request(`https://example.com${path}`, init) as never, env)
}

describe('worker', () => {
  afterEach(() => vi.restoreAllMocks())

  it.each(['/api/log-error', '/api/log-error/'])('logs a crash report sent to %s', async (path) => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await send(path, { method: 'POST', body: JSON.stringify({ message: 'boom' }) })
    expect(res.status).toBe(204)
    expect(log).toHaveBeenCalledOnce()
  })

  it('hands every other request to the site', async () => {
    expect(await send('/api/log-error')).toBe(site)
    expect(await send('/api/nope', { method: 'POST', body: '{}' })).toBe(site)
  })
})
