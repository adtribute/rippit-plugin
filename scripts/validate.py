"""Check the public package and the discovery files used by individual clients."""

import json
import re
import subprocess
from pathlib import Path

import yaml
from jsonschema import Draft202012Validator


def read_json(path):
    return json.loads(Path(path).read_text())


def check_portable_manifest(name):
    # Never follow a schema URL supplied by a pull request.
    url = f"https://agent-plugins.org/schemas/1.0.0/{name}.schema.json"
    schema = json.loads(
        subprocess.check_output(
            [
                "curl",
                "--fail",
                "--silent",
                "--show-error",
                "--retry",
                "2",
                "--max-time",
                "20",
                url,
            ]
        )
    )
    manifest = read_json(f"{name}.json")
    Draft202012Validator(schema).validate(manifest)
    return manifest


def check_clients():
    plugin = check_portable_manifest("plugin")
    mcp = check_portable_manifest("mcp")
    clients = {
        client: read_json(f".{client}-plugin/plugin.json")
        for client in ("claude", "codex", "cursor")
    }
    marketplace = read_json(".claude-plugin/marketplace.json")
    clients["Claude marketplace"] = marketplace["plugins"][0]
    for client, manifest in clients.items():
        for key in (
            "name",
            "version",
            "description",
            "author",
            "homepage",
            "repository",
            "license",
            "keywords",
        ):
            if manifest.get(key) != plugin[key]:
                raise ValueError(f"{client} {key} differs from plugin.json")

    for client in ("codex", "cursor"):
        if (
            clients[client]["skills"] != "./skills/"
            or clients[client]["mcpServers"] != "./.mcp.json"
        ):
            raise ValueError(f"Check {client} skill and server paths")

    for config, transport in [
        (mcp, "streamable-http"),
        (read_json(".mcp.json"), "http"),
    ]:
        server = {"type": transport, "url": "https://mcp.rippit.com/mcp"}
        if config["mcpServers"] != {"rippit": server}:
            raise ValueError(
                f"Expected the hosted Rippit server with {transport} transport"
            )
    print(f"Validated Rippit {plugin['version']} and both MCP configurations")


def check_skills():
    readme = Path("README.md").read_text()
    instructions = Path("AGENTS.md").read_text()
    skills = {p.name for p in Path("skills").iterdir() if p.is_dir()}
    for document, indexed in [
        ("README.md", set(re.findall(r"\(skills/([^/]+)/SKILL\.md\)", readme))),
        ("AGENTS.md", set(re.findall(r"^\| `([^`]+)` \|", instructions, re.MULTILINE))),
    ]:
        if indexed != skills:
            raise ValueError(
                f"Check {document} skill index for {sorted(indexed ^ skills)}"
            )
    if "rippit" not in skills:
        raise ValueError("Missing general Rippit skill")
    for name in sorted(skills):
        path = Path("skills") / name / "SKILL.md"
        text = path.read_text()
        header, _, body = text.removeprefix("---\n").partition("\n---\n")
        if not text.startswith("---\n") or not body.strip():
            raise ValueError(f"{path} needs frontmatter and a body")
        meta = yaml.safe_load(header)
        if meta["name"] != name or not 1 <= len(meta["description"].strip()) <= 1024:
            raise ValueError(f"Invalid name or description in {path}")
        obsolete = re.search(
            r"\b(find_quotes|show_conversations_preview|get_report_guide|unspecified_enum)\b",
            text,
        )
        if obsolete:
            raise ValueError(f"{path} uses unsupported MCP term {obsolete[0]}")
    print(f"Validated {len(skills)} skills")


if __name__ == "__main__":
    check_clients()
    check_skills()
