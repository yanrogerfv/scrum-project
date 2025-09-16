// Sistema de Gestão de Reservas de Salas - Instituto Aurora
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
        this.initializeRooms();
        this.initializeUsers();
        this.updateAllRoomStatuses();
        this.showScreen('login-screen');
    }

    // Carregar dados do localStorage
    loadData() {
        const savedUsers = localStorage.getItem('auroraUsers');
        const savedRooms = localStorage.getItem('auroraRooms');
        const savedReservations = localStorage.getItem('auroraReservations');

        this.users = savedUsers ? JSON.parse(savedUsers) : [];
        this.rooms = savedRooms ? JSON.parse(savedRooms) : [];
        this.reservations = savedReservations ? JSON.parse(savedReservations) : [];
    }

    // Salvar dados no localStorage
    saveData() {
        localStorage.setItem('auroraUsers', JSON.stringify(this.users));
        localStorage.setItem('auroraRooms', JSON.stringify(this.rooms));
        localStorage.setItem('auroraReservations', JSON.stringify(this.reservations));
    }

    // Inicializar salas padrão
    initializeRooms() {
        if (this.rooms.length === 0) {
            this.rooms = [
                {
                    id: 1,
                    name: 'Sala de Aula 101',
                    capacity: 30,
                    status: 'available',
                    description: 'Sala ampla com projetor e quadro branco'
                },
                {
                    id: 2,
                    name: 'Laboratório de Informática',
                    capacity: 20,
                    status: 'available',
                    description: 'Laboratório com 20 computadores'
                },
                {
                    id: 3,
                    name: 'Auditório Principal',
                    capacity: 100,
                    status: 'available',
                    description: 'Auditório com sistema de som e projeção'
                },
                {
                    id: 4,
                    name: 'Sala de Reuniões A',
                    capacity: 10,
                    status: 'available',
                    description: 'Sala pequena para reuniões'
                },
                {
                    id: 5,
                    name: 'Sala de Estudos 201',
                    capacity: 15,
                    status: 'available',
                    description: 'Sala silenciosa para estudos individuais'
                },
                {
                    id: 6,
                    name: 'Biblioteca Central',
                    capacity: 50,
                    status: 'available',
                    description: 'Espaço de leitura e pesquisa'
                },
                {
                    id: 7,
                    name: 'Sala de Tutoria 301',
                    capacity: 4,
                    status: 'available',
                    description: 'Sala pequena para tutoria individual'
                },
                {
                    id: 8,
                    name: 'Sala de Consulta 302',
                    capacity: 3,
                    status: 'available',
                    description: 'Sala para consultas e orientações'
                },
                {
                    id: 9,
                    name: 'Sala de Reunião Executiva',
                    capacity: 5,
                    status: 'available',
                    description: 'Sala executiva para reuniões pequenas'
                }
            ];
            this.saveData();
        }
    }

    // Inicializar usuários padrão
    initializeUsers() {
        if (this.users.length === 0) {
            this.users = [
                {
                    id: 1,
                    username: 'admin',
                    password: 'admin123',
                    type: 'admin'
                },
                {
                    id: 2,
                    username: 'professor.silva',
                    password: 'prof123',
                    type: 'professor'
                },
                {
                    id: 3,
                    username: 'aluno.maria',
                    password: 'aluno123',
                    type: 'aluno'
                },
                {
                    id: 4,
                    username: 'aluno.joao',
                    password: 'aluno456',
                    type: 'aluno'
                }
            ];
            this.saveData();
        }
    }

    // Configurar event listeners
    setupEventListeners() {
        // Login
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Cadastro
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Navegação entre telas
        document.getElementById('show-register').addEventListener('click', (e) => {
            e.preventDefault();
            this.showScreen('register-screen');
        });

        document.getElementById('back-to-login').addEventListener('click', (e) => {
            e.preventDefault();
            this.showScreen('login-screen');
        });

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.logout();
        });

        document.getElementById('admin-logout-btn').addEventListener('click', () => {
            this.logout();
        });

        // Navegação por abas
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Filtros
        document.getElementById('capacity-filter').addEventListener('change', () => {
            this.filterRooms();
        });

        document.getElementById('status-filter').addEventListener('change', () => {
            this.filterRooms();
        });

        // Modal de reserva
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancel-reservation').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('reservation-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleReservation();
        });

        // Atualizar horários quando data mudar
        document.getElementById('reservation-date').addEventListener('change', () => {
            this.updateAvailableTimes();
        });

        // Atualizar horário final quando horário inicial mudar
        document.getElementById('reservation-start-time').addEventListener('change', () => {
            this.updateEndTimeOptions();
        });

        // Fechar modal clicando fora
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('reservation-modal');
            if (e.target === modal) {
                this.closeModal();
            }
            
            const roomModal = document.getElementById('room-modal');
            if (e.target === roomModal) {
                this.closeRoomModal();
            }
        });

        // Modal de sala
        document.getElementById('add-room-btn').addEventListener('click', () => {
            this.openRoomModal();
        });

        document.getElementById('close-room-modal').addEventListener('click', () => {
            this.closeRoomModal();
        });

        document.getElementById('cancel-room').addEventListener('click', () => {
            this.closeRoomModal();
        });

        document.getElementById('room-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRoomSubmit();
        });
    }

    // Mostrar tela específica
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // Alternar entre abas
    switchTab(tabName) {
        // Remover active de todas as abas e conteúdos
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Ativar aba e conteúdo selecionados
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');

        // Carregar conteúdo específico da aba
        if (tabName === 'rooms') {
            this.loadRooms();
        } else if (tabName === 'my-reservations') {
            this.loadMyReservations();
        } else if (tabName === 'all-reservations') {
            this.loadAllReservations();
        } else if (tabName === 'manage-rooms') {
            this.loadAdminRooms();
        }
    }

    // Processar login
    handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        const user = this.users.find(u => u.username === username && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.showMessage('Login realizado com sucesso!', 'success');
            
            if (user.type === 'admin') {
                this.showScreen('admin-screen');
                this.loadAllReservations();
            } else {
                this.showScreen('main-screen');
                document.getElementById('user-welcome').textContent = `Bem-vindo, ${user.username}!`;
                this.loadRooms();
            }
        } else {
            this.showMessage('Usuário ou senha incorretos!', 'error');
        }
    }

    // Processar cadastro
    handleRegister() {
        const username = document.getElementById('reg-username').value;
        const password = document.getElementById('reg-password').value;
        const type = document.getElementById('reg-type').value;

        // Verificar se usuário já existe
        if (this.users.find(u => u.username === username)) {
            this.showMessage('Usuário já existe!', 'error');
            return;
        }

        // Criar novo usuário
        const newUser = {
            id: Date.now(),
            username,
            password,
            type
        };

        this.users.push(newUser);
        this.saveData();
        
        this.showMessage('Cadastro realizado com sucesso!', 'success');
        setTimeout(() => {
            this.showScreen('login-screen');
            // Limpar formulário
            document.getElementById('register-form').reset();
        }, 1500);
    }

    // Logout
    logout() {
        this.currentUser = null;
        this.showScreen('login-screen');
        // Limpar formulários
        document.getElementById('login-form').reset();
        document.getElementById('register-form').reset();
    }

    // Carregar salas
    loadRooms() {
        const roomsGrid = document.getElementById('rooms-grid');
        roomsGrid.innerHTML = '';

        this.rooms.forEach(room => {
            const roomCard = this.createRoomCard(room);
            roomsGrid.appendChild(roomCard);
        });
    }

    // Criar card de sala
    createRoomCard(room) {
        const card = document.createElement('div');
        card.className = 'room-card';
        
        const statusClass = room.status === 'available' ? 'available' : 
                           room.status === 'blocked' ? 'blocked' : 'occupied';
        
        card.innerHTML = `
            <h3>${room.name}</h3>
            <div class="room-info">
                <p><strong>Capacidade:</strong> ${room.capacity} pessoas</p>
                <p><strong>Descrição:</strong> ${room.description}</p>
                <p><strong>Status:</strong> <span class="room-status ${statusClass}">${room.status}</span></p>
            </div>
            <button class="btn btn-primary" onclick="app.openReservationModal(${room.id})" 
                    ${room.status !== 'available' ? 'disabled' : ''}>
                ${room.status === 'available' ? 'Reservar' : 'Indisponível'}
            </button>
        `;
        
        return card;
    }

    // Filtrar salas por capacidade e status
    filterRooms() {
        const capacityFilter = document.getElementById('capacity-filter').value;
        const statusFilter = document.getElementById('status-filter').value;
        const roomsGrid = document.getElementById('rooms-grid');
        roomsGrid.innerHTML = '';

        let filteredRooms = this.rooms;
        
        // Filtro por capacidade
        if (capacityFilter) {
            filteredRooms = filteredRooms.filter(room => room.capacity <= parseInt(capacityFilter));
        }

        // Filtro por status
        if (statusFilter) {
            filteredRooms = filteredRooms.filter(room => room.status === statusFilter);
        }

        filteredRooms.forEach(room => {
            const roomCard = this.createRoomCard(room);
            roomsGrid.appendChild(roomCard);
        });
    }

    // Abrir modal de reserva
    openReservationModal(roomId) {
        const room = this.rooms.find(r => r.id === roomId);
        if (!room) return;

        document.getElementById('room-id').value = roomId;
        document.getElementById('reservation-modal').classList.add('active');
        
        // Definir data mínima como hoje
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('reservation-date').min = today;
        
        // Resetar todos os campos
        document.getElementById('reservation-date').value = '';
        document.getElementById('reservation-start-time').value = '';
        document.getElementById('reservation-end-time').value = '';
        document.getElementById('reservation-reason').value = '';
        
        // Desabilitar selects de horário e esconder mensagem
        document.getElementById('reservation-start-time').disabled = true;
        document.getElementById('reservation-end-time').disabled = true;
        document.getElementById('availability-message').style.display = 'none';
        
        // Resetar opções
        this.resetTimeSelects();
    }

    // Resetar selects de horário
    resetTimeSelects() {
        const startTimeSelect = document.getElementById('reservation-start-time');
        const endTimeSelect = document.getElementById('reservation-end-time');
        
        startTimeSelect.innerHTML = '<option value="">Primeiro selecione uma data</option>';
        endTimeSelect.innerHTML = '<option value="">Primeiro selecione uma data</option>';
    }

    // Atualizar horários disponíveis baseado na data selecionada
    updateAvailableTimes() {
        const date = document.getElementById('reservation-date').value;
        const roomId = parseInt(document.getElementById('room-id').value);
        const startTimeSelect = document.getElementById('reservation-start-time');
        const endTimeSelect = document.getElementById('reservation-end-time');
        const availabilityMessage = document.getElementById('availability-message');
        
        // Resetar selects
        startTimeSelect.innerHTML = '<option value="">Selecione o horário inicial</option>';
        endTimeSelect.innerHTML = '<option value="">Selecione o horário final</option>';
        
        if (!date) {
            startTimeSelect.disabled = true;
            endTimeSelect.disabled = true;
            availabilityMessage.style.display = 'none';
            return;
        }

        // Obter horários disponíveis para a data e sala
        const availableTimes = this.getAvailableTimes(roomId, date);
        
        if (availableTimes.length === 0) {
            // Dia totalmente reservado
            startTimeSelect.disabled = true;
            endTimeSelect.disabled = true;
            availabilityMessage.style.display = 'block';
            availabilityMessage.className = 'availability-message no-availability';
            availabilityMessage.innerHTML = '⚠️ Sem horários disponíveis para este dia.';
        } else {
            // Há horários disponíveis
            startTimeSelect.disabled = false;
            endTimeSelect.disabled = false;
            availabilityMessage.style.display = 'block';
            availabilityMessage.className = 'availability-message has-availability';
            availabilityMessage.innerHTML = `✅ ${availableTimes.length} horários disponíveis para este dia.`;
            
            // Preencher opções de horário inicial
            availableTimes.forEach(time => {
                const option = document.createElement('option');
                option.value = time;
                option.textContent = time;
                startTimeSelect.appendChild(option);
            });
        }
    }

    // Obter horários disponíveis para uma sala em uma data específica
    getAvailableTimes(roomId, date) {
        const timeSlots = [
            '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
            '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
            '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
            '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30',
            '23:00'
        ];

        // Obter reservas ativas para esta sala e data
        const reservations = this.reservations.filter(r => 
            r.roomId === roomId && 
            r.date === date && 
            r.status === 'active'
        );

        // Criar array de horários ocupados
        const occupiedTimes = new Set();
        reservations.forEach(reservation => {
            const startTime = reservation.startTime || reservation.time;
            const endTime = reservation.endTime || reservation.time;
            
            if (startTime && endTime && startTime !== endTime) {
                // Para reservas com horário de início e fim
                const startIndex = timeSlots.indexOf(startTime);
                const endIndex = timeSlots.indexOf(endTime);
                
                if (startIndex !== -1 && endIndex !== -1) {
                    // Marcar todos os horários do intervalo como ocupados (incluindo o horário final)
                    for (let i = startIndex; i <= endIndex; i++) {
                        occupiedTimes.add(timeSlots[i]);
                    }
                }
            } else if (startTime) {
                // Para reservas com apenas um horário
                occupiedTimes.add(startTime);
            }
        });

        // Verificar se a última reserva vai até 22:30 ou 23:00
        // Se sim, considerar 23:00 também como ocupado
        const hasReservationUntilEnd = reservations.some(reservation => {
            const endTime = reservation.endTime || reservation.time;
            return endTime === '22:30' || endTime === '23:00';
        });
        
        if (hasReservationUntilEnd) {
            occupiedTimes.add('23:00');
        }

        // Retornar apenas horários não ocupados
        return timeSlots.filter(time => !occupiedTimes.has(time));
    }

    // Atualizar opções do horário final baseado no horário inicial
    updateEndTimeOptions() {
        const startTime = document.getElementById('reservation-start-time').value;
        const endTimeSelect = document.getElementById('reservation-end-time');
        const date = document.getElementById('reservation-date').value;
        const roomId = parseInt(document.getElementById('room-id').value);
        
        // Limpar opções atuais
        endTimeSelect.innerHTML = '<option value="">Selecione o horário final</option>';
        
        if (startTime && date) {
            const availableTimes = this.getAvailableTimes(roomId, date);
            const timeSlots = [
                '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
                '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
                '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
                '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30',
                '23:00'
            ];
            
            const startIndex = timeSlots.indexOf(startTime);
            if (startIndex !== -1) {
                // Adicionar apenas horários posteriores ao inicial que estão disponíveis
                // E não incluir 23:00 como opção de horário final
                for (let i = startIndex + 1; i < timeSlots.length - 1; i++) { // -1 para excluir 23:00
                    if (availableTimes.includes(timeSlots[i])) {
                        const option = document.createElement('option');
                        option.value = timeSlots[i];
                        option.textContent = timeSlots[i];
                        endTimeSelect.appendChild(option);
                    }
                }
            }
        }
    }

    // Fechar modal
    closeModal() {
        document.getElementById('reservation-modal').classList.remove('active');
        document.getElementById('reservation-form').reset();
    }

    // Processar reserva
    handleReservation() {
        const roomId = parseInt(document.getElementById('room-id').value);
        const date = document.getElementById('reservation-date').value;
        const startTime = document.getElementById('reservation-start-time').value;
        const endTime = document.getElementById('reservation-end-time').value;
        const reason = document.getElementById('reservation-reason').value;

        // Validar campos obrigatórios
        if (!roomId || !date || !startTime || !endTime || !reason.trim()) {
            this.showMessage('Todos os campos são obrigatórios!', 'error');
            return;
        }

        // Validar horários
        if (startTime >= endTime) {
            this.showMessage('O horário final deve ser posterior ao horário inicial!', 'error');
            return;
        }

        // Verificar conflitos de horário (mais rigoroso)
        const conflicts = this.reservations.filter(r => 
            r.roomId === roomId && 
            r.date === date && 
            r.status === 'active' &&
            this.timeOverlaps(startTime, endTime, r.startTime || r.time, r.endTime || r.time)
        );

        if (conflicts.length > 0) {
            const conflict = conflicts[0];
            const conflictTime = conflict.startTime && conflict.endTime ? 
                `${conflict.startTime} - ${conflict.endTime}` : 
                conflict.time || 'horário não definido';
            
            this.showMessage(`Já existe uma reserva para este horário! Conflito: ${conflictTime}`, 'error');
            return;
        }

        // Verificar se já existe reserva exata (mesmo horário)
        const exactConflict = this.reservations.find(r => 
            r.roomId === roomId && 
            r.date === date && 
            r.status === 'active' &&
            ((r.startTime === startTime && r.endTime === endTime) || 
             (r.time === startTime && r.time === endTime))
        );

        if (exactConflict) {
            this.showMessage('Já existe uma reserva exata para este horário!', 'error');
            return;
        }

        // Criar reserva
        const reservation = {
            id: Date.now(),
            roomId,
            userId: this.currentUser.id,
            username: this.currentUser.username,
            date,
            startTime,
            endTime,
            reason: reason.trim(),
            status: 'active',
            createdAt: new Date().toISOString()
        };

        this.reservations.push(reservation);
        this.saveData();
        
        this.showMessage('Reserva realizada com sucesso!', 'success');
        this.closeModal();
        
        // Recarregar salas e reservas
        this.loadRooms();
        this.loadMyReservations();
        
        // Verificar se a sala deve ser marcada como ocupada
        this.updateRoomStatus(roomId, date);
    }

    // Verificar sobreposição de horários
    timeOverlaps(start1, end1, start2, end2) {
        return start1 < end2 && start2 < end1;
    }

    // Atualizar status da sala baseado na disponibilidade
    updateRoomStatus(roomId, date) {
        const room = this.rooms.find(r => r.id === roomId);
        if (!room) return;

        // Obter horários disponíveis para hoje
        const today = new Date().toISOString().split('T')[0];
        const availableTimes = this.getAvailableTimes(roomId, today);
        
        // Se não há horários disponíveis para hoje, marcar como ocupada
        if (availableTimes.length === 0) {
            room.status = 'occupied';
            this.saveData();
            this.loadRooms();
            this.loadAdminRooms();
        } else if (room.status === 'occupied') {
            // Se há horários disponíveis e estava ocupada, voltar para disponível
            room.status = 'available';
            this.saveData();
            this.loadRooms();
            this.loadAdminRooms();
        }
    }

    // Atualizar status de todas as salas
    updateAllRoomStatuses() {
        const today = new Date().toISOString().split('T')[0];
        let hasChanges = false;

        this.rooms.forEach(room => {
            const availableTimes = this.getAvailableTimes(room.id, today);
            const shouldBeOccupied = availableTimes.length === 0;
            
            if (shouldBeOccupied && room.status !== 'occupied') {
                room.status = 'occupied';
                hasChanges = true;
            } else if (!shouldBeOccupied && room.status === 'occupied') {
                room.status = 'available';
                hasChanges = true;
            }
        });

        if (hasChanges) {
            this.saveData();
        }
    }

    // Carregar minhas reservas
    loadMyReservations() {
        const reservationsList = document.getElementById('my-reservations-list');
        reservationsList.innerHTML = '';

        const userReservations = this.reservations.filter(r => r.userId === this.currentUser.id);
        
        if (userReservations.length === 0) {
            reservationsList.innerHTML = '<p class="loading">Você não possui reservas.</p>';
            return;
        }

        // Ordenar por data de criação (mais recentes primeiro)
        const sortedReservations = userReservations.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        sortedReservations.forEach(reservation => {
            const room = this.rooms.find(r => r.id === reservation.roomId);
            const reservationItem = this.createReservationItem(reservation, room, true);
            reservationsList.appendChild(reservationItem);
        });
    }

    // Carregar todas as reservas (admin)
    loadAllReservations() {
        const reservationsList = document.getElementById('all-reservations-list');
        reservationsList.innerHTML = '';

        if (this.reservations.length === 0) {
            reservationsList.innerHTML = '<p class="loading">Nenhuma reserva encontrada.</p>';
            return;
        }

        // Ordenar por data de criação (mais recentes primeiro)
        const sortedReservations = this.reservations.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        sortedReservations.forEach(reservation => {
            const room = this.rooms.find(r => r.id === reservation.roomId);
            const reservationItem = this.createReservationItem(reservation, room, false);
            reservationsList.appendChild(reservationItem);
        });
    }

    // Criar item de reserva
    createReservationItem(reservation, room, isMyReservation) {
        const item = document.createElement('div');
        item.className = 'reservation-item';
        
        const statusClass = reservation.status === 'active' ? 'active' : 'cancelled';
        const statusText = reservation.status === 'active' ? 'Ativa' : 'Cancelada';
        
        let actions = '';
        if (isMyReservation && reservation.status === 'active') {
            actions = `<button class="btn btn-danger" onclick="app.cancelReservation(${reservation.id})">Cancelar</button>`;
        } else if (!isMyReservation && reservation.status === 'active') {
            actions = `<button class="btn btn-danger" onclick="app.adminCancelReservation(${reservation.id})">Cancelar</button>`;
        }
        
        const timeDisplay = reservation.startTime && reservation.endTime ? 
            `${reservation.startTime} - ${reservation.endTime}` : 
            reservation.time || 'Horário não definido';

        item.innerHTML = `
            <div class="reservation-header">
                <div class="reservation-title">${room ? room.name : 'Sala não encontrada'}</div>
                <div class="reservation-status ${statusClass}">${statusText}</div>
            </div>
            <div class="reservation-details">
                <p><strong>Data:</strong> ${this.formatDate(reservation.date)}</p>
                <p><strong>Horário:</strong> ${timeDisplay}</p>
                <p><strong>Motivo:</strong> ${reservation.reason}</p>
                <p><strong>Usuário:</strong> ${reservation.username}</p>
                <p><strong>Criada em:</strong> ${this.formatDateTime(reservation.createdAt)}</p>
            </div>
            <div class="reservation-actions">
                ${actions}
            </div>
        `;
        
        return item;
    }

    // Cancelar reserva (usuário)
    cancelReservation(reservationId) {
        if (confirm('Tem certeza que deseja cancelar esta reserva?')) {
            const reservation = this.reservations.find(r => r.id === reservationId);
            if (reservation) {
                reservation.status = 'cancelled';
                this.saveData();
                this.showMessage('Reserva cancelada com sucesso!', 'success');
                this.loadMyReservations();
                
                // Verificar se a sala deve voltar para disponível
                this.updateRoomStatus(reservation.roomId, reservation.date);
            }
        }
    }

    // Cancelar reserva (admin)
    adminCancelReservation(reservationId) {
        if (confirm('Tem certeza que deseja cancelar esta reserva?')) {
            const reservation = this.reservations.find(r => r.id === reservationId);
            if (reservation) {
                reservation.status = 'cancelled';
                this.saveData();
                this.showMessage('Reserva cancelada com sucesso!', 'success');
                this.loadAllReservations();
                
                // Verificar se a sala deve voltar para disponível
                this.updateRoomStatus(reservation.roomId, reservation.date);
            }
        }
    }

    // Carregar salas para administração
    loadAdminRooms() {
        const adminRoomsList = document.getElementById('admin-rooms-list');
        adminRoomsList.innerHTML = '';

        this.rooms.forEach(room => {
            const roomItem = document.createElement('div');
            roomItem.className = 'admin-room-item';
            
            const statusClass = room.status === 'available' ? 'available' : 
                               room.status === 'blocked' ? 'blocked' : 'occupied';
            
            // Verificar se a sala tem reservas ativas
            const hasActiveReservations = this.reservations.some(r => 
                r.roomId === room.id && r.status === 'active'
            );
            
            roomItem.innerHTML = `
                <div class="admin-room-info">
                    <h4>${room.name}</h4>
                    <p>Capacidade: ${room.capacity} pessoas | Status: <span class="room-status ${statusClass}">${room.status}</span></p>
                    <p><small>${room.description}</small></p>
                </div>
                <div class="admin-room-actions">
                    <button class="btn ${room.status === 'blocked' ? 'btn-success' : 'btn-danger'}" 
                            onclick="app.toggleRoomStatus(${room.id})">
                        ${room.status === 'blocked' ? 'Desbloquear' : 'Bloquear'}
                    </button>
                    <button class="btn btn-danger" 
                            onclick="app.deleteRoom(${room.id})"
                            ${hasActiveReservations ? 'disabled title="Não é possível excluir sala com reservas ativas"' : ''}>
                        Excluir
                    </button>
                </div>
            `;
            
            adminRoomsList.appendChild(roomItem);
        });
    }

    // Alternar status da sala (bloquear/desbloquear)
    toggleRoomStatus(roomId) {
        const room = this.rooms.find(r => r.id === roomId);
        if (room) {
            room.status = room.status === 'blocked' ? 'available' : 'blocked';
            this.saveData();
            this.loadAdminRooms();
            
            const action = room.status === 'blocked' ? 'bloqueada' : 'desbloqueada';
            this.showMessage(`Sala ${action} com sucesso!`, 'success');
        }
    }

    // Abrir modal de cadastro de sala
    openRoomModal() {
        document.getElementById('room-modal').classList.add('active');
        document.getElementById('room-form').reset();
    }

    // Fechar modal de cadastro de sala
    closeRoomModal() {
        document.getElementById('room-modal').classList.remove('active');
        document.getElementById('room-form').reset();
    }

    // Processar cadastro de sala
    handleRoomSubmit() {
        const name = document.getElementById('room-name').value.trim();
        const capacity = parseInt(document.getElementById('room-capacity').value);
        const description = document.getElementById('room-description').value.trim();
        const status = document.getElementById('room-status').value;

        // Validações
        if (!name || !capacity || !description) {
            this.showMessage('Todos os campos são obrigatórios!', 'error');
            return;
        }

        if (capacity < 1 || capacity > 500) {
            this.showMessage('A capacidade deve estar entre 1 e 500 pessoas!', 'error');
            return;
        }

        // Verificar se já existe sala com o mesmo nome
        if (this.rooms.find(r => r.name.toLowerCase() === name.toLowerCase())) {
            this.showMessage('Já existe uma sala com este nome!', 'error');
            return;
        }

        // Criar nova sala
        const newRoom = {
            id: Date.now(),
            name,
            capacity,
            description,
            status
        };

        this.rooms.push(newRoom);
        this.saveData();
        
        this.showMessage('Sala cadastrada com sucesso!', 'success');
        this.closeRoomModal();
        this.loadAdminRooms();
    }

    // Excluir sala
    deleteRoom(roomId) {
        const room = this.rooms.find(r => r.id === roomId);
        if (!room) return;

        // Verificar se tem reservas ativas
        const hasActiveReservations = this.reservations.some(r => 
            r.roomId === roomId && r.status === 'active'
        );

        if (hasActiveReservations) {
            this.showMessage('Não é possível excluir sala com reservas ativas!', 'error');
            return;
        }

        if (confirm(`Tem certeza que deseja excluir a sala "${room.name}"?`)) {
            // Remover sala
            this.rooms = this.rooms.filter(r => r.id !== roomId);
            
            // Remover reservas relacionadas (opcional)
            this.reservations = this.reservations.filter(r => r.roomId !== roomId);
            
            this.saveData();
            this.showMessage('Sala excluída com sucesso!', 'success');
            this.loadAdminRooms();
        }
    }

    // Formatar data
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR');
    }

    // Formatar data e hora
    formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleString('pt-BR');
    }

    // Mostrar mensagem
    showMessage(message, type = 'info') {
        // Criar container de alertas se não existir
        let alertContainer = document.getElementById('alert-container');
        if (!alertContainer) {
            alertContainer = document.createElement('div');
            alertContainer.id = 'alert-container';
            alertContainer.className = 'alert-container';
            document.body.appendChild(alertContainer);
        }

        // Criar novo alerta
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert ${type}`;
        alertDiv.textContent = message;

        // Adicionar evento de clique para fechar
        alertDiv.addEventListener('click', () => {
            this.removeAlert(alertDiv);
        });

        // Inserir no container
        alertContainer.appendChild(alertDiv);

        // Remover após 5 segundos
        setTimeout(() => {
            this.removeAlert(alertDiv);
        }, 5000);
    }

    // Remover alerta com animação
    removeAlert(alertElement) {
        if (alertElement && alertElement.parentNode) {
            alertElement.classList.add('removing');
            setTimeout(() => {
                if (alertElement.parentNode) {
                    alertElement.parentNode.removeChild(alertElement);
                }
            }, 300);
        }
    }
}

// Inicializar aplicação quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ReservationSystem();
});
