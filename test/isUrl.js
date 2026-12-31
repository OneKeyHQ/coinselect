const tape = require('tape')
const { isUrl } = require('../third-party/utils')

tape('isUrl accepts HTTP and WebSocket endpoints', function (t) {
  t.ok(isUrl('http://example.com'))
  t.ok(isUrl('HTTPS://example.com/api/v1_test/'))
  t.ok(isUrl('ws://localhost:8080/socket'))
  t.ok(isUrl('wss://127.0.0.1:443/a-b'))
  t.end()
})

tape('isUrl rejects invalid or unsupported inputs', function (t) {
  t.notOk(isUrl(null))
  t.notOk(isUrl(['https://example.com']))
  t.notOk(isUrl(''))
  t.notOk(isUrl('/relative'))
  t.notOk(isUrl('ftp://example.com'))
  t.notOk(isUrl('https:///missing-host'))
  t.notOk(isUrl('https://example.com:65536/path'))
  t.notOk(isUrl('https://user@example.com/path'))
  t.notOk(isUrl('https://example.com/a b'))
  t.notOk(isUrl('https://example.com/path?q=1'))
  t.notOk(isUrl('https://example.com/path#section'))
  t.end()
})

tape('isUrl bounds the entire URL before parsing', function (t) {
  const prefix = 'https://example.com/'
  const atLimit = prefix + 'a'.repeat(2048 - prefix.length)
  t.ok(isUrl(atLimit))
  t.notOk(isUrl(atLimit + 'a'))
  t.notOk(isUrl(prefix + 'a'.repeat(65536)))
  t.end()
})
