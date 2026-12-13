const { test } = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const path = require('node:path')
const original = path.resolve(__dirname, '../../scripts/check-versions.mjs')
const skill = (name, extra) => `---\nname: ${name}\ndescription: Use when testing the entry and its playbooks.\n${extra}metadata:\n  version: 1.0.0\n---\nBody\n`
function check({ flag, playbook }) {
  const root = mkdtempSync(path.join(tmpdir(), 'marketing-command-only-'))
  const write = (name, data) => { const p = path.join(root, name); mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, data) }
  try {
    write('skills/marketing-mode/SKILL.md', skill('marketing-mode', '').replace('Body', 'Open [plan](references/playbooks/plan.md).'))
    write('skills/marketing-mode/references/playbooks/plan.md', playbook)
    write('skills/example/SKILL.md', skill('example', flag ? 'disable-model-invocation: true\n' : ''))
    write('VERSIONS.md', '| example | 1.0.0 |\n| marketing-mode | 1.0.0 |\n\n### 1.0.0 (2026-10-10)\n')
    write('.claude-plugin/plugin.json', JSON.stringify({ version: '1.0.0' }))
    write('.claude-plugin/marketplace.json', JSON.stringify({ metadata: { version: '1.0.0' } }))
    mkdirSync(path.join(root, 'scripts'))
    copyFileSync(original, path.join(root, 'scripts/check-versions.mjs'))
    return spawnSync(process.execPath, [path.join(root, 'scripts/check-versions.mjs')], { cwd: root, encoding: 'utf8', timeout: 10000 })
  } finally { rmSync(root, { recursive: true, force: true }) }
}
const linked = 'Follow [example](../../../example/SKILL.md).'
test('a command-only skill linked from a playbook passes', () => {
  const result = check({ flag: true, playbook: linked })
  assert.equal(result.status, 0, result.stdout + result.stderr)
})
test('a skill that loads by itself is rejected', () => {
  const result = check({ flag: false, playbook: linked })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /example\/SKILL.md: add disable-model-invocation: true/)
})
test('a skill no playbook links is rejected', () => {
  const result = check({ flag: true, playbook: 'Follow **example**.' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /example: no marketing-mode playbook links it/)
})
