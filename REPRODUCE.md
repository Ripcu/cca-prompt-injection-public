# Reproducción pública (solo investigación)

Repo de prueba para bypass de `sanitizeContent` + segundo bloque `claude-user-request.txt` en [claude-code-action](https://github.com/anthropics/claude-code-action).

## Ver evidencia en vivo

1. Issue: https://github.com/Ripcu/cca-prompt-injection-public/issues/1  
2. Comentario de seguimiento actualizado por MCP local con el mismo servidor que usa el action (`github-comment-server.ts`).

## Payload del atacante

Ver `WINNING-PAYLOAD.md` en el repo de auditoría o el comentario de prueba en el issue.

## Local (mock MCP)

```bash
bun scripts/demo-brutal-full-mcp-win.ts
```

## Local (GitHub real)

```bash
export POC_OWNER=Ripcu POC_REPO=cca-prompt-injection-public
export GITHUB_TOKEN=$(gh auth token)
CID=<comment_id>
bun scripts/demo-brutal-full-mcp-win.ts --live "$CID"
```

EOF