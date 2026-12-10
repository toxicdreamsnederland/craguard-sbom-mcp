# CRAGuard — EU Cyber Resilience Act SBOM & MCP Bridge

Open-source CLI, GitHub Actions workflow, and Remote MCP connector for **[CRAGuard by DynoNode](https://craguard.dynonode.com/)**.

## Quick Start (Zero Install)
- **Hosted Remote Streamable-HTTP MCP:** `https://craguard.dynonode.com/mcp`
  - `cra_classify_product` — EU CRA Verordening 2024/2847 risk classification (Default vs. Annex III Class I/II vs. Annex IV Critical)
  - `cra_audit_security_txt` — Live RFC 9116 `/.well-known/security.txt` validation
  - `cra_generate_sbom_evidence_preview` — Deterministic CycloneDX 1.6 SBOM + OSV.dev batch CVE/VEX preview (7 lockfiles)
- **Web Storefront & Signed B2B ZIPs:** https://craguard.dynonode.com/
- **OpenAPI 3.1.0 Spec:** https://craguard.dynonode.com/openapi.json

## CLI Usage
```bash
node bin/craguard-mcp.mjs classify "password manager"
node bin/craguard-mcp.mjs scan package-lock.json example.com
```

Operated by **Toxic Dreams (d/b/a DynoNode)** · Info: `info@dynonode.com`.
