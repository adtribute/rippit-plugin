// Run from the repository root with the locked clients installed beside this file.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import Ajv from 'ajv/dist/2020.js'
import { parse } from 'yaml'

const read = path => readFileSync(path, 'utf8')
const json = path => JSON.parse(read(path))
const ajv = new Ajv()

function portableManifest(name) {
  // Fetch the known schema. Never follow a URL supplied by the manifest.
  const url = `https://agent-plugins.org/schemas/1.0.0/${name}.schema.json`
  const schema = execFileSync('curl', [
    '--fail', '--silent', '--show-error', '--retry', '2', '--max-time', '20', url,
  ], { encoding: 'utf8' })
  const manifest = json(`${name}.json`)
  const validate = ajv.compile(JSON.parse(schema))
  assert(validate(manifest), `${name}.json: ${ajv.errorsText(validate.errors)}`)
  return manifest
}

function checkClients() {
  const plugin = portableManifest('plugin')
  const mcp = portableManifest('mcp')
  const clients = {
    claude: json('.claude-plugin/plugin.json'),
    codex: json('.codex-plugin/plugin.json'),
    cursor: json('.cursor-plugin/plugin.json'),
    marketplace: json('.claude-plugin/marketplace.json').plugins[0],
  }
  const fields = ['name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords']
  // Claude's directory listing has its own description and keywords.
  const claudeOnly = ['description', 'keywords']
  for (const [client, manifest] of Object.entries(clients)) {
    for (const field of fields) {
      assert.ok(Object.hasOwn(plugin, field), `Missing ${field} in plugin.json`)
      const claudeCopy = claudeOnly.includes(field) && ['claude', 'marketplace'].includes(client)
      const expected = claudeCopy ? clients.claude[field] : plugin[field]
      assert.deepEqual(manifest[field], expected,
        `${client} ${field} differs from ${claudeCopy ? 'the Claude manifest' : 'plugin.json'}`)
    }
  }
  assert.equal(clients.marketplace.source, './')
  for (const client of [clients.codex, clients.cursor]) {
    assert.equal(client.skills, './skills/')
    assert.equal(client.mcpServers, './.mcp.json')
  }
  for (const [config, type] of [[mcp, 'streamable-http'], [json('.mcp.json'), 'http']]) {
    assert.deepEqual(config.mcpServers, { rippit: { type, url: 'https://mcp.rippit.com/mcp' } })
  }
  console.log(`Validated Rippit ${plugin.version} and both MCP configurations`)
}

function checkSkills() {
  const skills = readdirSync('skills', { withFileTypes: true })
    .filter(entry => entry.isDirectory()).map(entry => entry.name).sort()
  for (const [path, pattern] of [
    ['README.md', /^\| \[.*?\]\(skills\/([^/]+)\/SKILL\.md\) \|/gm],
    ['AGENTS.md', /^\| `([^`]+)` \|/gm],
  ]) {
    const index = Array.from(read(path).matchAll(pattern), match => match[1]).sort()
    assert.deepEqual(index, skills, `Check the skill list in ${path}`)
  }
  assert(skills.includes('rippit'), 'Missing general Rippit skill')
  for (const name of skills) {
    const path = join('skills', name, 'SKILL.md')
    const text = read(path)
    const sections = /^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]+)$/.exec(text)
    assert(sections?.[2].trim(), `${path} needs frontmatter and a body`)
    const meta = parse(sections[1])
    assert.equal(meta.name, name, `Check the name in ${path}`)
    assert(typeof meta.description === 'string' && meta.description.trim() && meta.description.length <= 1024,
      `Invalid description in ${path}`)
    for (const [, target] of text.matchAll(/\]\(\.\.\/([\w-]+)\/SKILL\.md\)/g)) {
      assert(skills.includes(target), `${path} links to missing skill ${target}`)
    }
    // A pivot can silently hide groups while its totals still cover every record.
    if (text.includes('`pivot_table`')) {
      for (const flag of ['rowsTruncated', 'layout.columnGroupsTruncated']) {
        assert(text.includes(`\`${flag}\``), `${path} needs to check ${flag} on pivots`)
      }
    }
    const retired = /\b(find_quotes|search_conversations|show_conversations_preview|get_report_guide|unspecified_enum)\b/
    assert.doesNotMatch(text, retired, `Unsupported MCP term in ${path}`)
  }
  console.log(`Validated ${skills.length} skills`)
}

checkClients()
checkSkills()
