# Instituto Aurora - Sistema de Gestão de Reservas de Salas

Sistema completo de gestão de reservas de salas desenvolvido em HTML, CSS e JavaScript puro para o Instituto Aurora.

## 🚀 Funcionalidades

### Sistema de Usuários
- **Login institucional** para três tipos de usuários: aluno, professor e administrador
- **Cadastro instantâneo** sem validações externas
- **Armazenamento local** via localStorage

### Para Alunos e Professores
- 📋 **Catálogo de salas** com capacidade, status e descrições
- 🔍 **Filtros por capacidade** para facilitar a busca
- 📅 **Sistema de reservas** com data, horário e motivo
- ❌ **Cancelamento de reservas** próprias
- 👀 **Visualização de reservas** em tela dedicada

### Para Administradores
- 📊 **Visualização de todas as reservas** do sistema
- 🔒 **Bloqueio/desbloqueio de salas** para impedir reservas
- ❌ **Cancelamento de reservas conflitantes**
- 🏢 **Controle total** sobre salas e reservas

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos responsivos e modernos
- **JavaScript ES6+** - Lógica da aplicação
- **LocalStorage** - Persistência de dados

## 📁 Estrutura do Projeto

```
instituto-aurora/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos da aplicação
├── js/
│   └── app.js          # Lógica principal
└── README.md           # Documentação
```

## 🚀 Como Usar

1. **Abra o arquivo `index.html`** em qualquer navegador moderno
2. **Cadastre-se** escolhendo seu tipo de usuário (aluno, professor ou administrador)
3. **Faça login** com suas credenciais
4. **Navegue pelas funcionalidades** conforme seu tipo de usuário

### Dados Iniciais

O sistema já vem com **6 salas pré-cadastradas**:
- Sala de Aula 101 (30 pessoas)
- Laboratório de Informática (20 pessoas)
- Auditório Principal (100 pessoas)
- Sala de Reuniões A (10 pessoas)
- Sala de Estudos 201 (15 pessoas)
- Biblioteca Central (50 pessoas)

## 👥 Tipos de Usuário

### Aluno/Professor
- Visualizar salas disponíveis
- Filtrar por capacidade
- Fazer reservas
- Cancelar próprias reservas
- Ver histórico de reservas

### Administrador
- Ver todas as reservas do sistema
- Bloquear/desbloquear salas
- Cancelar qualquer reserva
- Gerenciar o sistema completo

## 🎨 Interface

- **Design moderno** com gradientes e sombras
- **Responsivo** para desktop e mobile
- **Navegação por abas** intuitiva
- **Modais** para ações importantes
- **Feedback visual** para todas as ações

## 🔧 Funcionalidades Técnicas

- **Validação de conflitos** de horários
- **Persistência de dados** no navegador
- **Interface responsiva** para todos os dispositivos
- **Sistema de mensagens** para feedback do usuário
- **Filtros dinâmicos** para facilitar a busca

## 📱 Responsividade

O sistema é totalmente responsivo e funciona perfeitamente em:
- 💻 Desktop
- 📱 Tablets
- 📱 Smartphones

## 🔒 Segurança

- **Validação de dados** no frontend
- **Verificação de conflitos** antes de criar reservas
- **Controle de acesso** baseado em tipo de usuário
- **Dados armazenados localmente** (sem servidor externo)

## 🚀 Próximas Funcionalidades

- [ ] Relatórios de uso das salas
- [ ] Notificações por email
- [ ] Integração com calendário
- [ ] Sistema de aprovação de reservas
- [ ] Histórico de alterações

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais e de demonstração.

---

**Instituto Aurora** - Sistema de Gestão de Reservas de Salas
