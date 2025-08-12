// Función constructora para Paciente (
function Paciente(nombre, edad, rut, diagnostico) {
    // Propiedades privadas
    var _nombre = nombre;
    var _edad = edad;
    var _rut = rut;
    var _diagnostico = diagnostico;
    
    // Getters
    this.getNombre = function() { 
        return _nombre; 
    }
    this.getEdad = function() { 
        return _edad; 
    }
    this.getRut = function() { 
        return _rut; 
    }
    this.getDiagnostico = function() { 
        return _diagnostico; 
    }
    
    // Setters
    this.setNombre = function(newNombre) { 
        _nombre = newNombre; 
    }
    this.setEdad = function(newEdad) { 
        _edad = newEdad; 
    }
    this.setRut = function(newRut) { 
        _rut = newRut; 
    }
    this.setDiagnostico = function(newDiagnostico) { 
        _diagnostico = newDiagnostico; 
    }
}

// Función constructora para Consultorio
function Consultorio() {
    var _pacientes = [];
    
    this.getPacientes = function() {
        return _pacientes;
    }
    
    this.agregarPaciente = function(paciente) {
        _pacientes.push(paciente);
    }
}

// Métodos mediante prototype
Consultorio.prototype.mostrarTodos = function() {
    var resultadosDiv = document.getElementById('resultados');
    resultadosDiv.innerHTML = '';
    
    if (this.getPacientes().length === 0) {
        resultadosDiv.innerHTML = '<p>No hay pacientes registrados.</p>';
        return;
    }
    
    this.getPacientes().forEach(function(paciente) {
        var card = document.createElement('div');
        card.className = 'paciente-card';
        card.innerHTML = `
            <p><strong>Nombre:</strong> ${paciente.getNombre()}</p>
            <p><strong>Edad:</strong> ${paciente.getEdad()}</p>
            <p><strong>RUT:</strong> ${paciente.getRut()}</p>
            <p><strong>Diagnóstico:</strong> ${paciente.getDiagnostico()}</p>
        `;
        resultadosDiv.appendChild(card);
    });
    
    console.log("Mostrando todos los pacientes:");
    console.log(this.getPacientes());
};

Consultorio.prototype.buscarPorNombre = function(nombre) {
    var resultadosDiv = document.getElementById('resultados');
    resultadosDiv.innerHTML = '';
    
    var encontrados = this.getPacientes().filter(function(paciente) {
        return paciente.getNombre().toLowerCase().includes(nombre.toLowerCase());
    });
    
    if (encontrados.length === 0) {
        resultadosDiv.innerHTML = '<p>No se encontraron pacientes.</p>';
        return;
    }
    
    encontrados.forEach(function(paciente) {
        var card = document.createElement('div');
        card.className = 'paciente-card';
        card.innerHTML = `
            <p><strong>Nombre:</strong> ${paciente.getNombre()}</p>
            <p><strong>Edad:</strong> ${paciente.getEdad()}</p>
            <p><strong>RUT:</strong> ${paciente.getRut()}</p>
            <p><strong>Diagnóstico:</strong> ${paciente.getDiagnostico()}</p>
        `;
        resultadosDiv.appendChild(card);
    });
    
    console.log("Resultados de búsqueda:");
    console.log(encontrados);
};

// Método para mostrar información del paciente 
Paciente.prototype.mostrarInfo = function() {
    return `Paciente: ${this.getNombre()}; Edad: ${this.getEdad()}; RUT: ${this.getRut()}; Diagnóstico: ${this.getDiagnostico()}`;
};

// Instanciar el consultorio
var consultorio = new Consultorio();

// Agregar pacientes de ejemplo
var paciente1 = new Paciente("Juan Perez", 30, "12345678-9", "Gripe");
var paciente2 = new Paciente("Maria Gonzalez", 45, "98765432-1", "Hipertensión");
var paciente3 = new Paciente("Carlos Lopez", 28, "56789123-4", "Alergia");

consultorio.agregarPaciente(paciente1);
consultorio.agregarPaciente(paciente2);
consultorio.agregarPaciente(paciente3);

// Mostrar información de un paciente en la consola 
console.log(paciente1.mostrarInfo());

// Funciones para la interfaz
function buscarPaciente() {
    var nombre = document.getElementById('searchInput').value;
    if (!nombre) {
        alert('Ingrese un nombre para buscar');
        return;
    }
    consultorio.buscarPorNombre(nombre);
}

function mostrarTodos() {
    consultorio.mostrarTodos();
}

// Mostrar todos al cargar
window.onload = function() {
    consultorio.mostrarTodos();
};