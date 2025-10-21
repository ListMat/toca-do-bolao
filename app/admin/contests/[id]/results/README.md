# Página de Resultados do Concurso

## 📍 Rota
`/admin/contests/[id]/results`

## 🎯 Funcionalidades

### 1. **Visualização Completa dos Resultados**
- Informações do concurso (título, prêmio, data)
- Dezenas sorteadas destacadas em círculos verdes
- Status do concurso

### 2. **Lista Detalhada de Jogadores**
Cada jogador exibe:
- **Avatar** com iniciais
- **Nome completo**
- **Localização** (cidade e estado)
- **WhatsApp** (número de telefone)
- **Números jogados** por cota
  - Números acertados destacados em verde
  - Números não acertados em cinza
- **Total de acertos**
- **Valor apostado**
- **Prêmio** (se ganhou)

### 3. **Filtros Avançados**
- 🔍 **Busca por nome** - pesquisa em tempo real
- 📊 **Filtro por acertos** - 0 a 6 acertos
- ✨ Resultados atualizados instantaneamente

### 4. **Exportação de Dados**
- Botão "Exportar CSV" no canto superior direito
- Inclui todos os dados: nome, cidade, WhatsApp, números, acertos, valores
- Arquivo nomeado automaticamente: `resultados-nome-do-concurso.csv`

### 5. **Cálculo Automático de Prêmios**
- Identifica vencedores com 6 acertos
- Divide o prêmio igualmente entre vencedores
- Exemplo: 2 vencedores = 50% para cada

## 🎨 Design

### Layout
- **Largura mínima**: 1100px
- **Scroll horizontal**: Ativado quando necessário
- **Scroll vertical**: Para lista de jogadores
- **Responsivo**: Adapta-se a diferentes tamanhos de tela

### Destaque Visual
- ✅ Números acertados: Verde com ring
- ⚪ Números não acertados: Cinza
- 🏆 Prêmios: Verde bold
- 📍 Localização: Ícone de pin
- 📱 WhatsApp: Ícone de telefone

### Dark Mode
- Totalmente suportado
- Cores adaptativas para melhor legibilidade

## 🔄 Fluxo de Navegação

```
/admin/contests
    ↓
Clicar em "Ver Detalhes" ou realizar sorteio
    ↓
/admin/contests/[id]/results
    ↓
Ver todos os jogadores e resultados
    ↓
Botão "Voltar" retorna para /admin/contests
```

## 📊 Dados Exibidos

### Card do Concurso
- Título
- Prêmio total
- Status
- Dezenas sorteadas (6 números)

### Tabela de Jogadores
| Coluna | Largura | Conteúdo |
|--------|---------|----------|
| Jogador | 300px | Avatar + Nome + Local + Tel |
| Números Jogados | 450px+ | Grid de números por cota |
| Acertos | 120px | Badge com total |
| Valor Apostado | 140px | Valor em R$ |
| Prêmio | 140px | Valor em R$ ou "-" |

## 🚀 Melhorias Futuras

- [ ] Gráficos de distribuição de acertos
- [ ] Estatísticas do concurso
- [ ] Filtro por valor de aposta
- [ ] Ordenação customizada
- [ ] Paginação para muitos jogadores
- [ ] Impressão dos resultados
- [ ] Compartilhamento via WhatsApp

## 💡 Notas Técnicas

- Página server-side com "use client" para interatividade
- Estados locais para filtros
- Cálculos realizados em tempo real
- Não armazena estado global (recalcula a cada render)
- Performance otimizada para até 1000 jogadores

