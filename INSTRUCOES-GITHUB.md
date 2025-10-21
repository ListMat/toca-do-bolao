# 🚀 Instruções para Subir o Projeto no GitHub

## Passo 1: Instalar o Git

### Opção A: Git for Windows (Recomendado)
1. Acesse: https://git-scm.com/download/win
2. Baixe e instale o Git for Windows
3. Aceite as configurações padrão durante a instalação
4. Reinicie o terminal após a instalação

### Opção B: GitHub Desktop (Mais Fácil)
1. Acesse: https://desktop.github.com/
2. Baixe e instale o GitHub Desktop
3. É uma interface gráfica mais amigável

## Passo 2: Executar o Script Automático

Após instalar o Git, execute no PowerShell:

```powershell
.\setup-github.ps1
```

## Passo 3: Criar Repositório no GitHub

1. Acesse [github.com](https://github.com) e faça login
2. Clique no botão **"New"** ou **"+"** no canto superior direito
3. Preencha os dados:
   - **Repository name:** `toca-do-bolao`
   - **Description:** `Sistema completo de apostas e concursos online`
   - **Visibility:** Public ou Private
   - **NÃO marque** "Add a README file"
4. Clique em **"Create repository"**

## Passo 4: Conectar ao GitHub

Após criar o repositório, execute estes comandos (substitua SEU_USUARIO):

```bash
git remote add origin https://github.com/SEU_USUARIO/toca-do-bolao.git
git branch -M main
git push -u origin main
```

## Passo 5: Verificar

Acesse seu repositório no GitHub para confirmar que tudo foi enviado corretamente!

---

**🎯 Dica:** Se preferir usar GitHub Desktop, é só arrastar a pasta do projeto para a interface!
