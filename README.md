# 🏛️ Instituto Aurora - Sistema de Gestão de Reservas

Sistema completo de gestão de reservas de salas desenvolvido em **HTML, CSS e JavaScript puro** para o Instituto Aurora.

## 📋 Funcionalidades

### 🔐 Sistema de Autenticação
- **Login institucional** para três tipos de usuários: aluno, professor e administrador
- **Cadastro instantâneo** sem validações externas
- Armazenamento seguro de dados via localStorage

### 👥 Funcionalidades por Tipo de Usuário

#### Alunos e Professores
- ✅ Visualizar **catálogo de salas disponíveis** com capacidade e status
- 🔍 **Filtrar salas por capacidade** (até 10, 20, 30, 50 pessoas)
- 📅 **Reservar salas** informando data, horário e motivo
- ❌ **Cancelar reservas** ativas
- 📋 Visualizar **minhas reservas** em tela dedicada

#### Administradores
- 👁️ Visualizar **todas as reservas existentes** no sistema
- 🚫 **Bloquear/desbloquear salas** para impedir reservas
- ❌ **Cancelar reservas conflitantes** de qualquer usuário
- 🏢 **Gerenciar salas** com controle total

## 🚀 Como Usar

### 1. Acesso ao Sistema
1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Na tela inicial, escolha entre **Login** ou **Cadastro**

### 2. Cadastro de Usuário
1. Clique na aba **"Cadastro"**
2. Selecione o tipo de usuário (Aluno, Professor ou Administrador)
3. Digite um nome de usuário e senha
4. Clique em **"Cadastrar"**

### 3. Login no Sistema
1. Clique na aba **"Login"**
2. Digite seu usuário e senha
3. Clique em **"Entrar"**

### 4. Usando o Sistema

#### Para Alunos e Professores:
- **Catálogo de Salas**: Visualize todas as salas disponíveis e filtre por capacidade
- **Reservar Sala**: Clique em "Reservar" na sala desejada, preencha os dados e confirme
- **Minhas Reservas**: Acompanhe suas reservas ativas e cancele se necessário

#### Para Administradores:
- **Todas as Reservas**: Visualize e gerencie todas as reservas do sistema
- **Gerenciar Salas**: Bloqueie ou desbloqueie salas conforme necessário

## 🏗️ Estrutura do Projeto

```
instituto-aurora/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS responsivos
├── js/
│   └── app.js          # Lógica JavaScript principal
└── README.md           # Este arquivo
```

## 🎨 Características Técnicas

- **100% JavaScript puro** - Sem dependências externas
- **Design responsivo** - Funciona em desktop, tablet e mobile
- **Interface moderna** - Design limpo e intuitivo
- **Armazenamento local** - Dados salvos no localStorage do navegador
- **Validação de conflitos** - Impede reservas duplicadas no mesmo horário
- **Sistema de status** - Controle de salas disponíveis, ocupadas e bloqueadas

## 📱 Responsividade

O sistema foi desenvolvido com foco na responsividade:
- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Adaptação automática do grid
- **Mobile**: Layout em coluna única com navegação otimizada

## 🔧 Dados Iniciais

O sistema vem pré-configurado com 8 salas fictícias:
- Sala de Aula 101 (30 pessoas)
- Laboratório de Informática (20 pessoas)
- Auditório Principal (100 pessoas)
- Sala de Reunião A (10 pessoas)
- Sala de Reunião B (15 pessoas)
- Biblioteca - Espaço de Estudo (25 pessoas)
- Sala de Conferência (50 pessoas)
- Laboratório de Química (20 pessoas)

## 💾 Persistência de Dados

Todos os dados são armazenados no **localStorage** do navegador:
- `aurora_users`: Usuários cadastrados
- `aurora_rooms`: Salas disponíveis
- `aurora_reservations`: Reservas realizadas

## 🎯 Funcionalidades Avançadas

### Sistema de Status de Salas
- **Disponível**: Sala livre para reserva
- **Ocupada**: Sala com reserva ativa no horário atual
- **Bloqueada**: Sala bloqueada por administrador

### Validações Automáticas
- Verificação de conflitos de horário
- Validação de data (não permite reservas no passado)
- Controle de acesso por tipo de usuário

### Interface Intuitiva
- Navegação por abas
- Filtros dinâmicos
- Modais para ações importantes
- Mensagens de feedback

## 🚀 Como Executar

1. **Download**: Baixe todos os arquivos do projeto
2. **Abertura**: Abra o arquivo `index.html` em qualquer navegador
3. **Uso**: Comece criando uma conta ou fazendo login

## 📝 Notas Importantes

- O sistema funciona completamente offline
- Dados são mantidos apenas no navegador atual
- Para backup, exporte os dados do localStorage
- Compatível com todos os navegadores modernos

## 🎨 Personalização

O sistema foi desenvolvido para ser facilmente personalizável:
- **Cores**: Modifique as variáveis CSS no arquivo `styles.css`
- **Salas**: Adicione/remova salas no método `setupInitialData()`
- **Horários**: Ajuste os horários disponíveis no HTML do modal
- **Funcionalidades**: Estenda a classe `ReservationSystem` conforme necessário

---

**Desenvolvido para o Instituto Aurora** 🏛️  
*Sistema de Gestão de Reservas v1.0*
