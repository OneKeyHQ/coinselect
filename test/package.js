var execSync = require('child_process').execSync
var tape = require('tape')
var pkg = require('../package.json')

tape('npm includes declarations for both entry points', function (t) {
  var manifest = execSync('npm pack --dry-run --json --ignore-scripts', {
    cwd: require('path').join(__dirname, '..'),
    encoding: 'utf8'
  })
  var paths = JSON.parse(manifest)[0].files.map(file => file.path)
  t.ok(paths.includes(pkg.types), pkg.types)
  t.ok(paths.includes('witness.d.ts'), 'witness.d.ts')
  t.end()
})
