# Troubleshooting - Toca do Bolão

## Erro de Hidratação (Hydration Mismatch)

### Problema
```
Hydration failed because the server rendered HTML didn't match the client.
```

### Causa
Este erro é causado por extensões do navegador (como Heurio, React DevTools, etc.) que injetam HTML na página antes do React carregar.

### Soluções

#### 1. Desabilitar extensões temporariamente (Desenvolvimento)
1. Abra o Chrome
2. Vá para `chrome://extensions/`
3. Desabilite temporariamente:
   - Heurio
   - Outras extensões que modificam o DOM
4. Recarregue a página

#### 2. Usar modo anônimo
```bash
# Abra o navegador em modo anônimo (sem extensões)
# Acesse: http://localhost:3000
```

#### 3. Suprimir o aviso (Não recomendado para produção)
Adicione ao arquivo `next.config.ts`:

```typescript
const nextConfig = {
  reactStrictMode: true,
  // Suprimir avisos de hidratação (apenas desenvolvimento)
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
}
```

### Verificar se o erro persiste
Se o erro continuar após desabilitar extensões, pode ser um problema real do código. Nesse caso:

1. Verifique se há uso de `Date.now()`, `Math.random()` ou similar em componentes
2. Certifique-se de que formatações de data são consistentes
3. Verifique se há componentes que dependem de `window` ou `document` no render inicial

## Outros Problemas Comuns

### Números não selecionáveis na cota
- **Causa:** O limite de seleção foi atingido
- **Solução:** Desmarque alguns números primeiro

### CSV não baixando
- **Causa:** Popup blocker do navegador
- **Solução:** Permita popups para localhost

### Modal não abrindo
- **Causa:** Estado não sincronizado
- **Solução:** Recarregue a página

## Contato
Para mais ajuda, consulte a documentação ou entre em contato com o suporte.

