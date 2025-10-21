# Toca do Bolão - Sistema de Apostas

Sistema completo de apostas e concursos online desenvolvido com Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui e Framer Motion.

## 🚀 Tecnologias

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Estilização com utility-first
- **shadcn/ui** - Componentes UI modernos
- **Framer Motion** - Animações suaves
- **Lucide Icons** - Ícones minimalistas
- **React Hook Form + Zod** - Validação de formulários
- **Sonner** - Toast notifications

## 📁 Estrutura do Projeto

```
my-app/
├── app/
│   ├── (auth)/              # Área de autenticação
│   │   ├── login/           # Página de login
│   │   └── register/        # Página de registro
│   ├── dashboard/           # Dashboard do usuário
│   ├── contests/[id]/       # Página de apostas
│   ├── deposits/            # Depósitos e Pix
│   ├── results/             # Resultados dos sorteios
│   ├── profile/             # Perfil do usuário
│   └── admin/               # Área administrativa
│       ├── dashboard/       # Dashboard admin
│       ├── contests/        # Gestão de concursos
│       ├── deposits/        # Gestão de depósitos
│       └── users/           # Gestão de usuários
├── components/
│   ├── auth/                # Componentes de autenticação
│   ├── user/                # Componentes do usuário
│   ├── admin/               # Componentes administrativos
│   └── ui/                  # Componentes shadcn/ui
└── lib/
    ├── auth.tsx             # Context de autenticação
    ├── mock-data.ts         # Dados simulados
    └── utils.ts             # Utilitários
```

## 🎯 Funcionalidades

### Área do Usuário (Jogador)

#### Autenticação
- ✅ Login com telefone e senha
- ✅ Registro de novos usuários
- ✅ Validação de formulários com Zod
- ✅ Toast notifications de feedback

#### Dashboard
- ✅ Visualização de concursos ativos e encerrados
- ✅ Cards com informações detalhadas dos concursos
- ✅ Filtros por status (ativo/encerrado)
- ✅ Exibição de saldo
- ✅ Sidebar com navegação

#### Sistema de Apostas
- ✅ Seleção de até 5 cotas por concurso
- ✅ Grade interativa de números (00-99)
- ✅ Seleção de 16 números por cota
- ✅ Cálculo automático do valor total
- ✅ Aplicação de promoções (percentual ou fixo)
- ✅ Verificação de saldo
- ✅ Confirmação de aposta com dialog
- ✅ Progress bar de seleção
- ✅ Animações Framer Motion

#### Depósitos
- ✅ Geração de Pix instantâneo
- ✅ QR Code e código copia e cola
- ✅ Histórico de depósitos
- ✅ Status: pendente, pago, falhou
- ✅ Simulação de pagamento automático (10s)

#### Resultados
- ✅ Lista de concursos encerrados
- ✅ Accordion com detalhes de cada sorteio
- ✅ Números sorteados em badges
- ✅ Comparação com apostas do usuário
- ✅ Destacamento de números acertados
- ✅ Exibição de prêmios ganhos
- ✅ Histórico completo de apostas

#### Perfil
- ✅ Edição de informações pessoais
- ✅ Alteração de senha
- ✅ Seleção de estado brasileiro
- ✅ Data de nascimento
- ✅ Informações da conta

### Área Administrativa

#### Dashboard Admin
- ✅ KPIs principais (usuários, concursos, apostas, prêmios)
- ✅ Gráfico de estatísticas
- ✅ Últimas apostas
- ✅ Depósitos recentes
- ✅ Taxa de conversão
- ✅ Ticket médio

#### Gestão de Concursos
- ✅ Criar novos concursos
- ✅ Editar concursos existentes
- ✅ Excluir concursos
- ✅ Realizar sorteio automático
- ✅ Configurar promoções
- ✅ Alterar status
- ✅ Dropdown menu com ações

#### Gestão de Depósitos
- ✅ Visualização de todos os depósitos
- ✅ Filtro por status
- ✅ Cards de totais
- ✅ Detalhes das transações

#### Gestão de Usuários
- ✅ Lista completa de usuários
- ✅ Detalhes do usuário em dialog
- ✅ Avatar com iniciais
- ✅ Estatísticas por usuário
- ✅ Total de apostas e depósitos

## 👥 Usuários de Teste

### Usuário Normal
- **Telefone:** 11999887766
- **Senha:** 123456
- **Saldo:** R$ 250,50

### Administrador
- **Telefone:** 11900000000
- **Senha:** admin123
- **Acesso:** Dashboard admin completo

## 🎨 Design e UX

- ✨ Interface moderna e limpa
- 🎯 Tema roxo/violeta personalizado
- 🌓 Suporte a dark mode
- 📱 Totalmente responsivo (mobile-first)
- ⚡ Animações suaves com Framer Motion
- 🎭 Feedback visual em todas as ações
- 🔔 Toast notifications contextuais
- ♿ Acessibilidade (ARIA)

## 🚦 Como Executar

### Instalação

```bash
cd my-app
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:3000`

### Build de Produção

```bash
npm run build
npm start
```

## 📊 Dados Mock

O sistema utiliza dados simulados (`lib/mock-data.ts`) que incluem:

- **Usuários:** 3 usuários (2 jogadores + 1 admin)
- **Concursos:** 5 concursos (2 ativos, 1 aguardando, 2 finalizados)
- **Apostas:** 3 apostas de exemplo
- **Depósitos:** 4 depósitos com status variados
- **Notificações:** 5 notificações de exemplo

## 🔒 Autenticação

- Context API para gerenciamento de estado
- localStorage para persistência de sessão
- ProtectedRoute para rotas protegidas
- Verificação de role (user/admin)
- Logout com limpeza de sessão

## 🎲 Fluxo de Apostas

1. Usuário acessa dashboard
2. Seleciona um concurso ativo
3. Escolhe até 5 cotas
4. Seleciona 16 números por cota (00-99)
5. Sistema calcula valor com promoções
6. Verifica saldo disponível
7. Confirma aposta
8. Deduz valor do saldo
9. Registra aposta no sistema

## 💰 Fluxo de Depósito

1. Usuário acessa página de depósitos
2. Informa valor (mínimo R$ 10)
3. Clica em "Gerar Pix"
4. Sistema gera QR Code e código
5. Modal exibe informações do Pix
6. Simulação: pagamento confirmado em 10s
7. Saldo atualizado automaticamente
8. Toast de confirmação

## 🏆 Sistema de Sorteios

- Admin pode realizar sorteio manual
- Gera 16 números aleatórios (00-99)
- Atualiza status do concurso
- Compara com apostas dos usuários
- Calcula e atribui prêmios

## 📱 Responsividade

- **Mobile:** 1 coluna, sidebar colapsável
- **Tablet:** 2 colunas, layout adaptado
- **Desktop:** 3 colunas, sidebar fixa

## 🎭 Animações

- Transições de página suaves
- Hover effects nos cards
- Scale animation nos números selecionáveis
- Spring physics nos botões
- Fade + slide nos modais
- Progress bars animadas

## 📝 Componentes Principais

### shadcn/ui Utilizados
- Button, Card, Badge, Avatar
- Input, Label, Select, Switch, Checkbox
- Form (react-hook-form + zod)
- Dialog, AlertDialog
- Table, Tabs, Accordion
- Progress, Separator
- Dropdown Menu, Popover
- Toast (Sonner), Skeleton
- Sidebar, ScrollArea

### Componentes Customizados
- `ContestCard` - Card de concurso
- `NumberGrid` - Grade de números interativa
- `PixModal` - Modal do Pix
- `UserLayout` - Layout do usuário
- `StatsCard` - Card de estatísticas

## 🔄 Próximos Passos (Produção)

Para colocar em produção, você precisará:

1. **Backend Real**
   - API REST ou GraphQL
   - Banco de dados (PostgreSQL, MongoDB)
   - Autenticação JWT
   - WebSockets para atualizações real-time

2. **Integração de Pagamentos**
   - API Mercado Pago, Asaas ou similar
   - Webhooks para confirmação
   - Gestão de transações

3. **Melhorias**
   - Paginação nas listas
   - Busca e filtros avançados
   - Notificações push
   - Email notifications
   - Upload de comprovantes
   - Chat de suporte

4. **Segurança**
   - Rate limiting
   - CSRF protection
   - Input sanitization
   - Auditoria de ações

5. **Performance**
   - Cache (Redis)
   - CDN para assets
   - Otimização de imagens
   - Server-side rendering

## 📄 Licença

Este é um projeto de demonstração desenvolvido para fins educacionais.

---

**Desenvolvido com ❤️ usando Next.js 15 e shadcn/ui**

