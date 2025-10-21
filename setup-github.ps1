# Script para configurar o repositório Git e subir para o GitHub
# Execute este script após instalar o Git

Write-Host "🚀 Configurando repositório Git..." -ForegroundColor Green

# Verificar se Git está instalado
try {
    git --version | Out-Null
    Write-Host "✅ Git encontrado!" -ForegroundColor Green
} catch {
    Write-Host "❌ Git não encontrado! Instale o Git primeiro:" -ForegroundColor Red
    Write-Host "   https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Inicializar repositório
Write-Host "📁 Inicializando repositório Git..." -ForegroundColor Blue
git init

# Adicionar arquivos
Write-Host "📝 Adicionando arquivos..." -ForegroundColor Blue
git add .

# Primeiro commit
Write-Host "💾 Fazendo primeiro commit..." -ForegroundColor Blue
git commit -m "Initial commit: Toca do Bolão - Sistema de Apostas"

Write-Host ""
Write-Host "🎯 Próximos passos:" -ForegroundColor Yellow
Write-Host "1. Acesse https://github.com e crie um novo repositório" -ForegroundColor White
Write-Host "2. Copie a URL do repositório (ex: https://github.com/SEU_USUARIO/toca-do-bolao.git)" -ForegroundColor White
Write-Host "3. Execute os comandos abaixo substituindo SEU_USUARIO:" -ForegroundColor White
Write-Host ""
Write-Host "git remote add origin https://github.com/SEU_USUARIO/toca-do-bolao.git" -ForegroundColor Cyan
Write-Host "git branch -M main" -ForegroundColor Cyan
Write-Host "git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "✅ Repositório local configurado com sucesso!" -ForegroundColor Green

