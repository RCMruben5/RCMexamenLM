/**
 * Función del archivo JS
 */

//Clase coche
class Coche {
	constructor(matricula, modelo, precio, fechaITV) {
		this.matricula = matricula;
		this.modelo = modelo;
		this.precio = precio;
		this.fechaITV = fechaITV;
	}

	renovarITV() {
		this.fechaITV = new Date();
	}

	diasDesdeUltimaITV() {
		const hoy = new Date();
		const diferenciaMinutos = hoy - this.fechaITV;
		return Math.trunc(diferenciaMinutos / (1000 * 60 * 60 * 24));
	}
}
let listaCoches = [];
let vistaActual = 0;

//Registro de cambios
function registrarCambio(accion) {
	const hoy = new Date();
	let marcaTemporal = hoy.getDate() + "/" + (hoy.getMonth() + 1) + "/" + hoy.getFullYear();
	const rutaCambios = document.getElementById("listaCambios");
	rutaCambios.innerHTML += "<li>[" + marcaTemporal + "] " + accion + "</li>";
}

//Control y registro del vehículo
function agregarCoche() {
	const matricula = document.getElementById("matricula").value;
	const modelo = document.getElementById("modelo").value;
	const precio = Number(document.getElementById("precio").value);
	const fecha = new Date(document.getElementById("fechaITV").value);

	if (validarMatriculaEmpresa(matricula) == false) {
		alert("Matrícula incorrecta según el validador externo.");
		return;
	}

	const existe = listaCoches.some(function(coche) {
		if (coche.matricula == matricula) { return coche; }
	});

	if (existe == true) {
		alert("Error: La matrícula " + matricula + " ya está registrada.");
		return;
	}

	const nuevoCoche = new Coche(matricula, modelo, precio, fecha);
	listaCoches.push(nuevoCoche);
	registrarCambio("Vehículo " + matricula + " añadido correctamente.");

	document.getElementById("matricula").value = "";
	document.getElementById("modelo").value = "";
	document.getElementById("precio").value = "";
	document.getElementById("fechaITV").value = "";

	aplicarFiltroActual();
}

//Escribir la tabla y calcular Ingreso
function escribirTabla(listaAMostrar) {
	const cuerpo = document.getElementById("cuerpoTabla");
	cuerpo.innerHTML = "";
}

listaAMostrar.forEach(function(coche) {
	const fila = document.createElement("tr");

	const tdMat = document.createElement("td");
	tdMat.innerText = coche.matricula;
	fila.appendChild(tdMat);

	const tdMod = document.createElement("td");
	tdMod.innertText = coche.modelo;
	fila.appendChild(tdMod);

	const tdPrecio = document.createElement("td");
	tdPrecio.innerText = coche.precio + "€";
	fila.appendChild(tdPrecio);

	//Columna ITV

	const tdITV = document.createElement("td");
	let mes = coche.fechaITV.getMonth() + 1;
	let anio = coche.fechaITV.getFullYear();
	tdITV.innerText = mes + "/" + anio;
	fila.appendChild(tdITV);

	//Acciones
	const tdAcciones = document.createElement("td");

	//Botón renovar
	const btnRenovar = document.createElement("button");
	btnRenovar.innerText = "[Renovar ITV]";
	btnRenovar.dataset.matricula = coche.matricula;
	btnRenovar.addEventListener("click", function(e) {
		const mat = e.target.dataset.matricula;
		const indice = listaCoches.findIndex(function(animal))
			if (animar.matricula == mat) { return animal; }
	});

	listaCoches[indice].renovarITV();
	registrarCambio("ITV renovada para el vehículo " + mat + ".");
	aplicarFiltroActual();
});
tdAcciones.appendChild(btnRenovar);

//Botón eliminar con seguridad
const btnEliminar = document.createElement("button");
btnEliminar.innerText = "[X]";
btnEliminar.dataset.matricula = coche.matricula;
btnEliminar.addEventListener("click", function(e) {
	const mat = e.target.dataset.matricula;
	const entradaSeguridad = document.getElementById("inputSeguridad").value;
	if (entradaSeguridad == mat) {
		const indice = listaCoches.findIndex(function(c) {
			if (c.matricula == mat) { return c; }
		});

		listaCoches.splice(indice, 1);
		registrarCambio("Vehículo " + mat + " eliminado de la flota.");
		document.getElementById("inputSeguridad").value = "";
		aplicarFiltroActual();
	}
	else {
		alert("Seguridad: Escriba la matrícula en el recuadro inferior para dar de baja.");
	}
});

tdAcciones.appendChild(btnEliminar);
fila.appendChild(tdAcciones);
cuerpo.appendChild(fila);
			    });

const totalDiario = listaAMostrar.reduce(function(suma, coche) {
	suma += coche.precio;
	return suma;
}, 0);
document.getElementById("ingresoMaximo").innerHTML = "<h3>Ingreso Máximo Diario: " + totalDiario + " €</h3>";


//Filtros
function aplicarFiltroActual() {
	let listaFiltrada = [];
	if (vistaActual == 0) {
		listaFiltrada = listaCoches.concat();
	}
	else if (vistaActual == 1) {
		listaFiltrada = listaCoches.filter(function(coche) {
			if (coche.precio > 50) { return coche; }
		});
	}
	else if (vistaActual == 2) {
		listaFiltrada = listaCoches.filter(function(coche) {
			if (coche.diasDesdeUltimaITV() >= 365) { return coche; }
		});
	}
	escribirTabla(listaFiltrada);
}

//Configurar eventos
document.getElementById("btnRegistrar").addEventListener("click", agregarCoche);

document.getElementById("btnVerTodos").addEventListener("click", function() {
	vistaActual = 0;
	aplicarFiltroActual();
});

document.getElementById("btnVerPremium").addEventListener("click", function() {
	vistaActual = 1;
	aplicarFiltroActual();
});

document.getElementById("btnVerITV").addEventListener("click", function() {
	vistaActual = 2;
	aplicarFiltroActual();
});

	
			
			   
	

		

	       

		
		 
	
		

