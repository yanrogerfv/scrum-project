// Sistema de Gestão de Reservas - Instituto Aurora
class ReservationSystem {
    constructor() {
        this.currentUser = null;
        this.rooms = [];
        this.reservations = [];
        this.users = [];
        
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.setupInitialData();
        this.showAuthScreen();
    }

    // Carregar dados do localStorage
    loadData() {
        this.users = JSON.parse(localStorage.getItem('aurora_users') || '[]');
        this.rooms = JSON.parse(localStorage.getItem('aurora_rooms') || '[]');
        this.reservations = JSON.parse(localStorage.getItem('aurora_reservations') || '[]');
    }

    // Salvar dados no localStorage
    saveData() {
        localStorage.setItem('aurora_users', JSON.stringify(this.users));
        localStorage.setItem('aurora_rooms', JSON.stringify(this.rooms));
        localStorage.setItem('aurora_reservations', JSON.stringify(this.reservations));
    }

    // Configurar dados iniciais
    setupInitialData() {
        if (this.rooms.length === 0) {
            this.rooms = [
                { id: 1, name: 'Sala de Aula 101', capacity: 30, status: 'available', blocked: false },
                { id: 2, name: 'Laboratório de Informática', capacity: 20, status: 'available', blocked: false },
                { id: 3, name: 'Auditório Principal', capacity: 100, status: 'available', blocked: false },
                { id: 4, name: 'Sala de Reunião A', capacity: 10, status: 'available', blocked: false },
                { id: 5, name: 'Sala de Reunião B', capacity: 15, status: 'available', blocked: false },
                { id: 6, name: 'Biblioteca - Espaço de Estudo', capacity: 25, status: 'available', blocked: false },
                { id: 7, name: 'Sala de Conferência', capacity: 50, status: 'available', blocked: false },
                { id: 8, name: 'Laboratório de Química', capacity: 20, status: 'available', blocked: false }
            ];
            this.saveData();
        }
    }

    // Configurar event listeners
    setupEventListeners() {
        // Tabs de autenticação
        document.getElementById('login-tab').addEventListener('click', () => this.switchAuthTab('login'));
        document.getElementById('register-tab').addEventListener('click', () => this.switchAuthTab('register'));

        // Formulários de autenticação
        document.getElementById('login-form').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('register-form').addEventListener('submit', (e) => this.handleRegister(e));

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => this.logout());

        // Navegação principal
        document.getElementById('rooms-tab').addEventListener('click', () => this.showSection('rooms'));
        document.getElementById('my-reservations-tab').addEventListener('click', () => this.showSection('my-reservations'));
        document.getElementById('all-reservations-tab').addEventListener('click', () => this.showSection('all-reservations'));
        document.getElementById('manage-rooms-tab').addEventListener('click', () => this.showSection('manage-rooms'));

        // Filtros
        document.getElementById('capacity-filter').addEventListener('change', () => this.filterRooms());

        // Modal
        document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancel-reservation').addEventListener('click', () => this.closeModal());
        document.getElementById('reservation-form').addEventListener('submit', (e) => this.handleReservation(e));

        // Fechar modal clicando fora
        document.getElementById('reservation-modal').addEventListener('click', (e) => {
            if (e.target.id === 'reservation-modal') {
                this.closeModal();
            }
        });
    }

    // Alternar entre login e cadastro
    switchAuthTab(tab) {
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        }
    }

    // Mostrar tela de autenticação
    showAuthScreen() {
        document.getElementById('auth-container').classList.remove('hidden');
        document.getElementById('main-container').classList.add('hidden');
        this.clearAuthForms();
    }

    // Mostrar interface principal
    showMainInterface() {
        document.getElementById('auth-container').classList.add('hidden');
        document.getElementById('main-container').classList.remove('hidden');
        this.updateUserInfo();
        this.loadUserInterface();
    }

    // Limpar formulários de autenticação
    clearAuthForms() {
        document.getElementById('login-form').reset();
        document.getElementById('register-form').reset();
        this.showMessage('', 'auth-message');
    }

    // Atualizar informações do usuário
    updateUserInfo() {
        const userType = document.getElementById('user-type');
        const userName = document.getElementById('user-name');
        
        userType.textContent = this.currentUser.type.charAt(0).toUpperCase() + this.currentUser.type.slice(1);
        userName.textContent = this.currentUser.username;
    }

    // Carregar interface do usuário
    loadUserInterface() {
        if (this.currentUser.type === 'admin') {
            document.getElementById('user-interface').classList.add('hidden');
            document.getElementById('admin-interface').classList.remove('hidden');
            this.showSection('all-reservations');
        } else {
            document.getElementById('admin-interface').classList.add('hidden');
            document.getElementById('user-interface').classList.remove('hidden');
            this.showSection('rooms');
        }
    }

    // Mostrar seção específica
    showSection(section) {
        // Ocultar todas as seções
        document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

        // Mostrar seção selecionada
        switch(section) {
            case 'rooms':
                document.getElementById('rooms-section').classList.remove('hidden');
                document.getElementById('rooms-tab').classList.add('active');
                this.renderRooms();
                break;
            case 'my-reservations':
                document.getElementById('my-reservations-section').classList.remove('hidden');
                document.getElementById('my-reservations-tab').classList.add('active');
                this.renderMyReservations();
                break;
            case 'all-reservations':
                document.getElementById('all-reservations-section').classList.remove('hidden');
                document.getElementById('all-reservations-tab').classList.add('active');
                this.renderAllReservations();
                break;
            case 'manage-rooms':
                document.getElementById('manage-rooms-section').classList.remove('hidden');
                document.getElementById('manage-rooms-tab').classList.add('active');
                this.renderRoomManagement();
                break;
        }
    }

    // Renderizar salas
    renderRooms() {
        const container = document.getElementById('rooms-grid');
        const capacityFilter = document.getElementById('capacity-filter').value;
        
        let filteredRooms = this.rooms;
        if (capacityFilter) {
            filteredRooms = this.rooms.filter(room => room.capacity <= parseInt(capacityFilter));
        }

        container.innerHTML = filteredRooms.map(room => {
            const status = this.getRoomStatus(room);
            const canReserve = status === 'available' && !room.blocked;
            
            return `
                <div class="room-card ${status}">
                    <div class="room-header">
                        <h3 class="room-name">${room.name}</h3>
                        <span class="room-status ${status}">${this.getStatusText(status)}</span>
                    </div>
                    <div class="room-info">
                        <p><strong>Capacidade:</strong> ${room.capacity} pessoas</p>
                        <p><strong>Status:</strong> ${this.getStatusText(status)}</p>
                        ${room.blocked ? '<p><strong>Bloqueada:</strong> Sim</p>' : ''}
                    </div>
                    <div class="room-actions">
                        ${canReserve ? `<button class="btn btn-primary" onclick="app.openReservationModal(${room.id})">Reservar</button>` : ''}
                        ${room.blocked ? `<button class="btn btn-warning" onclick="app.unblockRoom(${room.id})">Desbloquear</button>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    // Obter status da sala
    getRoomStatus(room) {
        if (room.blocked) return 'blocked';
        
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const currentTime = now.toTimeString().split(' ')[0].substring(0, 5);
        
        const hasActiveReservation = this.reservations.some(reservation => 
            reservation.roomId === room.id && 
            reservation.date === today && 
            reservation.status === 'active' &&
            reservation.time === currentTime
        );
        
        return hasActiveReservation ? 'occupied' : 'available';
    }

    // Obter texto do status
    getStatusText(status) {
        const statusTexts = {
            'available': 'Disponível',
            'occupied': 'Ocupada',
            'blocked': 'Bloqueada'
        };
        return statusTexts[status] || status;
    }

    // Filtrar salas
    filterRooms() {
        this.renderRooms();
    }

    // Abrir modal de reserva
    openReservationModal(roomId) {
        const room = this.rooms.find(r => r.id === roomId);
        if (!room) return;

        // Definir data mínima como hoje
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('reservation-date').min = today;
        document.getElementById('reservation-date').value = today;

        // Armazenar ID da sala no modal
        document.getElementById('reservation-modal').dataset.roomId = roomId;

        document.getElementById('reservation-modal').classList.remove('hidden');
    }

    // Fechar modal
    closeModal() {
        document.getElementById('reservation-modal').classList.add('hidden');
        document.getElementById('reservation-form').reset();
    }

    // Renderizar minhas reservas
    renderMyReservations() {
        const container = document.getElementById('my-reservations-list');
        const userReservations = this.reservations.filter(r => 
            r.userId === this.currentUser.id && r.status !== 'cancelled'
        );

        if (userReservations.length === 0) {
            container.innerHTML = '<p>Você não possui reservas ativas.</p>';
            return;
        }

        container.innerHTML = userReservations.map(reservation => {
            const room = this.rooms.find(r => r.id === reservation.roomId);
            return `
                <div class="reservation-item">
                    <div class="reservation-info">
                        <h4>${room ? room.name : 'Sala não encontrada'}</h4>
                        <p><strong>Data:</strong> ${this.formatDate(reservation.date)}</p>
                        <p><strong>Horário:</strong> ${reservation.time}</p>
                        <p><strong>Motivo:</strong> ${reservation.reason}</p>
                        <p><strong>Status:</strong> ${this.getReservationStatusText(reservation.status)}</p>
                    </div>
                    <div class="reservation-actions">
                        ${reservation.status === 'active' ? 
                            `<button class="btn btn-danger" onclick="app.cancelReservation(${reservation.id})">Cancelar</button>` : 
                            ''
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    // Renderizar todas as reservas (admin)
    renderAllReservations() {
        const container = document.getElementById('all-reservations-list');
        
        if (this.reservations.length === 0) {
            container.innerHTML = '<p>Não há reservas cadastradas.</p>';
            return;
        }

        container.innerHTML = this.reservations.map(reservation => {
            const room = this.rooms.find(r => r.id === reservation.roomId);
            const user = this.users.find(u => u.id === reservation.userId);
            
            return `
                <div class="reservation-item">
                    <div class="reservation-info">
                        <h4>${room ? room.name : 'Sala não encontrada'}</h4>
                        <p><strong>Usuário:</strong> ${user ? user.username : 'Usuário não encontrado'} (${user ? user.type : 'N/A'})</p>
                        <p><strong>Data:</strong> ${this.formatDate(reservation.date)}</p>
                        <p><strong>Horário:</strong> ${reservation.time}</p>
                        <p><strong>Motivo:</strong> ${reservation.reason}</p>
                        <p><strong>Status:</strong> ${this.getReservationStatusText(reservation.status)}</p>
                    </div>
                    <div class="reservation-actions">
                        ${reservation.status === 'active' ? 
                            `<button class="btn btn-danger" onclick="app.cancelReservation(${reservation.id})">Cancelar</button>` : 
                            ''
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    // Renderizar gerenciamento de salas (admin)
    renderRoomManagement() {
        const container = document.getElementById('rooms-management');
        
        container.innerHTML = this.rooms.map(room => {
            const status = this.getRoomStatus(room);
            return `
                <div class="management-room-card">
                    <h4>${room.name}</h4>
                    <p><strong>Capacidade:</strong> ${room.capacity} pessoas</p>
                    <p><strong>Status:</strong> ${this.getStatusText(status)}</p>
                    <p><strong>Bloqueada:</strong> ${room.blocked ? 'Sim' : 'Não'}</p>
                    <div class="room-actions">
                        ${room.blocked ? 
                            `<button class="btn btn-success" onclick="app.unblockRoom(${room.id})">Desbloquear</button>` :
                            `<button class="btn btn-warning" onclick="app.blockRoom(${room.id})">Bloquear</button>`
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    // Obter texto do status da reserva
    getReservationStatusText(status) {
        const statusTexts = {
            'active': 'Ativa',
            'cancelled': 'Cancelada'
        };
        return statusTexts[status] || status;
    }

    // Formatar data
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    // Mostrar mensagem
    showMessage(message, elementId, type = 'success') {
        const element = document.getElementById(elementId);
        element.textContent = message;
        element.className = `message ${type}`;
        
        if (message) {
            setTimeout(() => {
                element.textContent = '';
                element.className = 'message';
            }, 5000);
        }
    }

    // Verificar conflito de reserva
    hasReservationConflict(roomId, date, time) {
        return this.reservations.some(reservation => 
            reservation.roomId === roomId && 
            reservation.date === date && 
            reservation.time === time && 
            reservation.status === 'active'
        );
    }

    // Gerar ID único
    generateId() {
        return Date.now() + Math.random();
    }

    // Handlers de eventos
    handleLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        const user = this.users.find(u => u.username === username && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.showMainInterface();
            this.showMessage('Login realizado com sucesso!', 'auth-message', 'success');
        } else {
            this.showMessage('Usuário ou senha incorretos!', 'auth-message', 'error');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        
        const type = document.getElementById('register-type').value;
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        
        if (this.users.find(u => u.username === username)) {
            this.showMessage('Usuário já existe!', 'auth-message', 'error');
            return;
        }
        
        const newUser = {
            id: this.generateId(),
            type,
            username,
            password
        };
        
        this.users.push(newUser);
        this.saveData();
        
        this.showMessage('Cadastro realizado com sucesso!', 'auth-message', 'success');
        this.switchAuthTab('login');
    }

    handleReservation(e) {
        e.preventDefault();
        
        const roomId = parseInt(document.getElementById('reservation-modal').dataset.roomId);
        const date = document.getElementById('reservation-date').value;
        const time = document.getElementById('reservation-time').value;
        const reason = document.getElementById('reservation-reason').value;
        
        if (this.hasReservationConflict(roomId, date, time)) {
            alert('Já existe uma reserva para esta sala no horário selecionado!');
            return;
        }
        
        const reservation = {
            id: this.generateId(),
            roomId,
            userId: this.currentUser.id,
            date,
            time,
            reason,
            status: 'active',
            createdAt: new Date().toISOString()
        };
        
        this.reservations.push(reservation);
        this.saveData();
        
        this.closeModal();
        this.renderRooms();
        this.showMessage('Reserva realizada com sucesso!', 'auth-message', 'success');
    }

    cancelReservation(reservationId) {
        if (confirm('Tem certeza que deseja cancelar esta reserva?')) {
            const reservation = this.reservations.find(r => r.id === reservationId);
            if (reservation) {
                reservation.status = 'cancelled';
                this.saveData();
                
                // Atualizar interfaces
                this.renderRooms();
                this.renderMyReservations();
                this.renderAllReservations();
                
                this.showMessage('Reserva cancelada com sucesso!', 'auth-message', 'success');
            }
        }
    }

    blockRoom(roomId) {
        if (confirm('Tem certeza que deseja bloquear esta sala?')) {
            const room = this.rooms.find(r => r.id === roomId);
            if (room) {
                room.blocked = true;
                this.saveData();
                this.renderRooms();
                this.renderRoomManagement();
                this.showMessage('Sala bloqueada com sucesso!', 'auth-message', 'success');
            }
        }
    }

    unblockRoom(roomId) {
        if (confirm('Tem certeza que deseja desbloquear esta sala?')) {
            const room = this.rooms.find(r => r.id === roomId);
            if (room) {
                room.blocked = false;
                this.saveData();
                this.renderRooms();
                this.renderRoomManagement();
                this.showMessage('Sala desbloqueada com sucesso!', 'auth-message', 'success');
            }
        }
    }

    logout() {
        this.currentUser = null;
        this.showAuthScreen();
    }
}

// Inicializar aplicação
const app = new ReservationSystem();
