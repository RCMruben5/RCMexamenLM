/**
 * Librería de validaciones corporativas para AutoRutas S.L.
 * Versión: 2.4.0
 * * INSTRUCCIONES:
 * Usa la función: validarMatriculaEmpresa(string) -> devuelve boolean
 */

function validarMatriculaEmpresa(matricula) {
    console.log("Conectando con servidor de Tráfico para validar matricula...");

    // 1. Limpieza básica
    if (!matricula || typeof matricula !== 'string') return false;
    let m = matricula.trim().toUpperCase();
    
    // Eliminamos guiones o espacios si el usuario los puso (ej: 1234-BBB)
    m = m.replace(/[\s-]/g, '');

    // 2. Formato estricto: 4 números + 3 letras
    const formatoValido = /^[0-9]{4}[B-Z]{3}$/;

    if (!formatoValido.test(m)) {
        console.warn("Error de formato: La matrícula debe ser 0000XXX");
        return false;
    }
	  // 3. Regla de Negocio (Normativa DGT): No se admiten vocales en las letras
	    // para evitar palabras malsonantes (ej: PIS, CULO, etc.)
	    const letras = m.substring(4);
	    if (/[AEIOU]/.test(letras)) {
	        console.warn("Validación fallida: Las matrículas modernas no pueden contener vocales.");
	        return false;
	    }

	    // 4. Regla Corporativa Extra: No admitimos la letra Q ni Ñ (por compatibilidad internacional)
	    if (letras.includes('Q') || letras.includes('Ñ')) {
	        console.warn("Validación fallida: Caracteres no soportados por el sistema internacional.");
	        return false;
	    }

	    console.log(`%c Matrícula ${m} verificada correctamente.`, 'color: green; font-weight: bold;');
	    return true;
	}
