// Dados de demonstração para o Sistema de Reservas - Instituto Aurora
// Este arquivo pode ser usado para popular o sistema com dados de teste

const demoData = {
    users: [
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
    ],
    
    rooms: [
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
            status: 'blocked',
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
    ],
    
    reservations: [
        {
            id: 1,
            roomId: 1,
            userId: 2,
            username: 'professor.silva',
            date: '2024-01-15',
            startTime: '08:00',
            endTime: '10:00',
            reason: 'Aula de Matemática Avançada',
            status: 'active',
            createdAt: '2024-01-10T10:30:00.000Z'
        },
        {
            id: 2,
            roomId: 2,
            userId: 3,
            username: 'aluno.maria',
            date: '2024-01-15',
            startTime: '14:00',
            endTime: '16:00',
            reason: 'Projeto de Programação',
            status: 'active',
            createdAt: '2024-01-12T14:20:00.000Z'
        },
        {
            id: 3,
            roomId: 3,
            userId: 2,
            username: 'professor.silva',
            date: '2024-01-16',
            startTime: '09:00',
            endTime: '11:00',
            reason: 'Palestra sobre Tecnologia',
            status: 'active',
            createdAt: '2024-01-11T09:15:00.000Z'
        },
        {
            id: 4,
            roomId: 5,
            userId: 4,
            username: 'aluno.joao',
            date: '2024-01-14',
            startTime: '16:00',
            endTime: '18:00',
            reason: 'Estudo em grupo',
            status: 'cancelled',
            createdAt: '2024-01-13T16:45:00.000Z'
        }
    ]
};

// Função para carregar dados de demonstração
function loadDemoData() {
    if (confirm('Deseja carregar os dados de demonstração? Isso irá substituir todos os dados atuais.')) {
        localStorage.setItem('auroraUsers', JSON.stringify(demoData.users));
        localStorage.setItem('auroraRooms', JSON.stringify(demoData.rooms));
        localStorage.setItem('auroraReservations', JSON.stringify(demoData.reservations));
        
        alert('Dados de demonstração carregados com sucesso!');
        location.reload();
    }
}

// Função para resetar completamente o sistema
function resetSystem() {
    if (confirm('Deseja resetar completamente o sistema? Todos os dados serão perdidos.')) {
        localStorage.clear();
        alert('Sistema resetado! Recarregue a página para usar os dados padrão.');
        location.reload();
    }
}

// Instruções de uso:
console.log(`
=== INSTITUTO AURORA - SISTEMA DE RESERVAS ===

COMANDOS DISPONÍVEIS:
- loadDemoData() - Carrega dados de demonstração
- resetSystem() - Reseta completamente o sistema

USUÁRIOS PADRÃO:
- Admin: admin / admin123
- Professor: professor.silva / prof123  
- Aluno: aluno.maria / aluno123
- Aluno: aluno.joao / aluno456

Se não conseguir fazer login, execute: resetSystem()
`);
