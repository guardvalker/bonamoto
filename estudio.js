// Material de estudio. Sigue la "Guía de estudio para motocicleta 2024" de Vicente López.
(function () {
const ej = (t) => `<div class="ej"><b>Ejemplo</b><p>${t}</p></div>`;
const ojo = (t) => `<div class="ojo"><b>Ojo en el examen</b><p>${t}</p></div>`;
const truco = (t) => `<div class="truco"><b>Para recordarlo</b><p>${t}</p></div>`;
const tabla = (head, rows) => `<div class="tabla"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
  .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

window.TEMAS = [
{ id: "documentacion", icono: "🪪", nombre: "Documentación y seguro", html: `
<p>Antes de arrancar tenés que poder demostrar dos cosas: que <b>vos</b> podés manejar y que <b>la moto</b> puede circular.</p>
${tabla(["Tuya (personal)", "De la moto"], [["Licencia de conducir", "Comprobante de pago de patente"], ["DNI", "Seguro"], ["", "Cédula Verde"], ["", "VTV (desde el año de 0 km)"]])}
<h3>El seguro</h3>
<p>Como mínimo, de <b>responsabilidad civil</b>: cubre los daños que le causes a terceros, <b>viajen o no</b> en tu vehículo.</p>
${ej("Chocás y se lastiman tu acompañante y un peatón: los dos son “terceros” y el seguro debe responder por ambos.")}
${ojo("La VTV recién se exige cuando la moto cumple <b>un año desde 0 km</b>. El resto de los papeles, desde el primer día.")}
` },
{ id: "normas", icono: "⚖️", nombre: "Normas generales y responsabilidad", html: `
<h3>Quién manda</h3>
<ol><li><b>La autoridad</b> (agente, inspector, policía)</li><li><b>Las señales</b> de tránsito (incluido el semáforo)</li><li><b>Las reglamentaciones</b> (la ley)</li></ol>
${ej("El semáforo está en verde pero un inspector te levanta la mano: frenás.")}
<p>Leyes: <b>Nacional 24.449</b> y <b>Provincial 13.927</b>. El Código de Tránsito se respeta siempre, haya o no carteles.</p>
<h3>Manejo defensivo</h3>
<p>Es <b>ceder nuestros derechos en pro de nuestra integridad</b>.</p>
${ej("Tenés la derecha, pero ves que el auto de la izquierda no frena. Aunque tengas razón, frenás vos.")}
<h3>Prohibiciones importantes</h3>
${ul(["<b>Alcohol: tolerancia 0.</b> Ningún residuo en sangre.", "<b>Celular</b>, incluso con manos libres, y cualquier intercomunicador auditivo.", "<b>Bocina</b> en ciudad de forma indebida. Sí en zona rural, o para advertir si es indispensable.", "<b>Picadas</b>: 30 a 60 días de arresto."])}
<h3>Responsabilidad</h3>
${ul(["El arresto se puede aplicar a partir de los <b>18 años</b>.", "Si un menor causa un accidente, responde civilmente quien <b>firmó la autorización</b> para la licencia (padre o tutor).", "<b>Culposo</b> = no hubo intención de causar el daño."])}
` },
{ id: "casco", icono: "⛑️", nombre: "Casco e indumentaria", html: `
<p><b>Casco y chaleco retrorreflectante son obligatorios para todos los ocupantes.</b> El conductor además debe llevar <b>antiparras</b>. El casco va siempre abrochado.</p>
<h3>Casco normalizado (Art. 40 inc. j)</h3>
<blockquote>“Para una adecuada protección debe calzar ajustadamente y permanecer abrochado durante la circulación. Está diseñado para absorber un impacto a través de su destrucción o daño. Por ello cuando ha soportado un fuerte golpe, debe ser reemplazado, aun cuando el daño no resulte visible.” (Norma IRAM 3621/62, con su C.H.A.S.)</blockquote>
${ul(["Homologación de EE.UU.: <b>DOT</b>.", "Homologación europea: <b>ECE R22 / R22-05</b>.", "Vence según el fabricante (1 a 5 o 7 años). Cambialo antes si el acolchado cedió."])}
${ej("Se te cae el casco fuerte contra el asfalto o tenés un golpe andando y “parece sano”: igual se reemplaza.")}
<h3>Talles (circunferencia del cráneo)</h3>
${tabla(["Talle", "XS", "S", "M", "L", "XL", "XXL"], [["cm", "53–54", "55–56", "57–58", "59–60", "61–62", "63–64"]])}
${truco("Arranca en 53 y cada talle suma 2 cm.")}
<h3>Seguridad activa y pasiva</h3>
${tabla(["Activa (evita el choque)", "Pasiva (reduce el daño)"], [["Suspensión", "Casco"], ["Frenos", "Guantes"], ["Dirección", "Chaleco retrorreflectante"], ["Neumáticos", ""]])}
<h3>Ropa</h3>
<p>Que cubra brazos y piernas, con protección en codos y rodillas, guantes y calzado cerrado y firme. Nada de ojotas ni descalzo.</p>
` },
{ id: "acompanante", icono: "👥", nombre: "Acompañante y carga", html: `
${ul(["Máximo <b>un acompañante</b>, siempre <b>detrás</b> del conductor.", "Nada entre el manubrio y el acompañante.", "Manubrio tomado <b>con las dos manos</b>.", "Carga repartida en <b>maletas laterales</b>.", "Los menores no pueden ir de acompañantes: el casco no les calza ajustado.", "Prohibido ir <b>asido</b> (agarrado) a otro vehículo con la mano o con un objeto."])}
<h3>Ciclomotor (50 cc)</h3>
<p><b>Sin acompañante</b> y con carga de hasta <b>40 kg</b>.</p>
${ej("Se te paró la moto y un amigo ofrece arrastrarte agarrado de su camioneta: está prohibido.")}
` },
{ id: "vehiculo", icono: "🔧", nombre: "La moto: equipamiento y mecánica", html: `
${ul(["Obligatorio: <b>guardabarros</b>, todos los sistemas de <b>iluminación</b> y <b>frenos</b> adecuados.", "Chapa patente en su lugar, sin excepción. Circular sin ella es falta grave.", "Dibujo mínimo del neumático: <b>1,0 mm</b>.", "Rueda motriz: la <b>trasera</b>. Al acelerar, el peso se va hacia atrás.", "Luces extra prohibidas, salvo <b>rompenieblas</b>.", "Mala puesta a punto: reparar ya (consume más, contamina y puede fallar)."])}
<h3>Luces</h3>
${tabla(["Lugar", "Luces"], [["Zona urbana", "Posición + bajas, obligatorias"], ["Zona rural", "Se permite la alta"]])}
<h3>Desperfecto o pinchadura</h3>
<p>Reducí, poné giro a la <b>derecha</b> y llevá la moto a la banquina, fuera de los carriles.</p>
<h3>Conductores hipoacúsicos</h3>
<p>Se identifican con banderitas <b>a cuadros rojos y amarillos</b>: una atrás junto a la patente y en los guardabarros delanteros.</p>
` },
{ id: "velocidad", icono: "🚀", nombre: "Velocidades máximas y mínimas", html: `
<p>Son las que rigen <b>si no hay carteles que digan otra cosa</b>.</p>
${tabla(["Vía", "Mínima", "Máxima"], [["Calle", "20", "40"], ["Avenida", "30", "60"], ["Ruta / zona rural (motos y autos)", "—", "110"], ["Semiautopista", "60", "120"], ["Autopista", "65", "130"], ["Autopistas de CABA (AUSA)", "—", "100"]])}
<h3>Casos especiales (km/h)</h3>
${tabla(["Situación", "Máxima"], [["Cerca de escuelas y hospitales", "20"], ["Paso a nivel sin señales ni barreras", "20"], ["Con lluvia (recomendado)", "55"], ["Ruta: camiones y casas rodantes acopladas", "80"], ["Ruta: transporte de pasajeros", "90"]])}
<p>En autopista no puede circular nada que vaya a <b>menos de 50</b>.</p>
${truco("En calle y avenida la mínima es la mitad de la máxima: 40→20 y 60→30.")}
${ojo("No confundas las mínimas: autopista <b>65</b>, semiautopista <b>60</b>, y el “menos de 50” es la prohibición de circular en autopista.")}
` },
{ id: "prioridad", icono: "🔀", nombre: "Prioridad de paso y peatones", html: `
<h3>En una esquina sin señales</h3>
<p>Pasa el que viene por tu <b>derecha</b>. Pierde esa prioridad si al hacerlo <b>se incorpora a tu vía</b>.</p>
<h3>Casos que hay que saber</h3>
${tabla(["Situación", "Pasa primero"], [["Camino principal vs. secundario", "El del principal"], ["Pendiente", "El que sube"], ["Una mano obstruida", "El que tiene el carril libre"], ["Paso a nivel", "El que está cruzando las vías, venga de donde venga"], ["Rotonda", "El que ya está circulando en ella"], ["Emergencia", "Ambulancias, bomberos y policía"], ["Cruce sin semáforo con peatón", "El peatón"]])}
<p><b>PARE</b>: detención total y seguís sólo sin peligro.</p>
${ej("Llegás a un PARE a las 3 de la mañana y no viene nadie: igual frenás del todo y apoyás el pie.")}
<h3>Peatones</h3>
${ul(["Cruzan por la senda peatonal. Si no está marcada, por la <b>prolongación de la vereda</b>.", "En zona rural caminan junto a la banquina <b>en sentido contrario</b> al tránsito, para ver venir los vehículos."])}
<h3>Ampliación (cuadernillo ANSV)</h3>
<p>La prioridad de la derecha también cede ante: señalización en contrario, vehículos que salen de una semiautopista, quien detiene la marcha o gira para entrar a otra vía, y animales o tracción a sangre.</p>
` },
{ id: "semaforos", icono: "🚦", nombre: "Semáforos", html: `
${tabla(["Luz", "Qué hacés"], [["🔴 Roja", "Detenerse antes de la línea o la senda"], ["🟡 Amarilla", "Detenerse si no alcanzás a cruzar; si ya estás en la bocacalle, completá el cruce"], ["🟢 Verde", "Avanzar, si hay lugar del otro lado"], ["🟡 Amarilla intermitente", "Cruce peligroso o semáforo que no funciona: precaución"], ["🔴 Roja intermitente", "Como un PARE"], ["🟢 Verde + 🟡 intermitente", "Circula por esa vía un vehículo de emergencia"]])}
${ul(["No inicies el cruce si no hay lugar para terminarlo o todavía están cruzando peatones u otros vehículos.", "Al frenar en rojo, dejá distancia para poder salir en <b>una sola maniobra</b>.", "Con flecha de giro a la izquierda encendida en doble mano, el peatón <b>no</b> tiene prioridad (su semáforo está en rojo). En el resto de los casos, sí."])}
${ej("Verde, pero la cuadra de enfrente está trabada: esperás antes de la senda, no en medio del cruce.")}
` },
{ id: "maniobras", icono: "↪️", nombre: "Carriles, giros y adelantamiento", html: `
<h3>Señalizar</h3>
${tabla(["Maniobra", "Anticipación"], [["Girar", "30 <b>metros</b> antes"], ["Cambiar de carril", "10 <b>segundos</b> antes"]])}
<h3>Adelantarse</h3>
${ul(["Por la <b>izquierda</b>, anunciando con destello de luz alta y giro izquierdo.", "Volvés a tu mano cuando ves por el <b>retrovisor</b> al que pasaste.", "Vehículo lento en subida: recién <b>en la cima</b>.", "<b>Prohibido</b> en túneles, puentes, curvas, pasos a nivel, bocacalles, rampas y cuestas, y nunca invadiendo un carril exclusivo.", "Si te van a pasar: ceñite a la derecha y bajá si hace falta. Acelerar es infracción <b>grave</b>.", "En ruta, si ves un peligro y alguien va a pasarte: giro <b>izquierdo</b> para avisarle que no.", "En una fila, tiene prioridad para adelantar el primero que va detrás."])}
<h3>Líneas</h3>
<p><b>Continua</b>: no se cruza. <b>Discontinua</b>: se puede cruzar.</p>
<h3>Prohibido</h3>
${ul(["Zig-zag.", "Girar en U y retomar avenidas.", "Girar a la izquierda desde doble mano (salvo flecha o señal que lo permita).", "Circular por ciclovías. La moto ocupa un carril entero, como cualquier vehículo."])}
<p>Excepción: a quien está detenido en la esquina para girar a la izquierda se lo puede pasar <b>por la derecha</b>, con cuidado.</p>
` },
{ id: "estacionamiento", icono: "🅿️", nombre: "Estacionar y detenerse", html: `
${tabla(["Lugar", "Regla"], [["Esquina", "A 5 m de la línea de edificación transversal (prolongación de la ochava)"], ["Hospitales, escuelas, templos", "A más de 10 m"], ["Rieles sin barreras", "A no menos de 5 m"], ["Vereda", "Prohibido, ni para abrir el garaje"], ["Senda peatonal", "Prohibido detenerse o estacionar"], ["Túneles y puentes", "Prohibido detenerse o estacionar"], ["Rotondas", "Prohibido detenerse o estacionar"]])}
` },
{ id: "vias", icono: "🛣️", nombre: "Autopistas, semiautopistas y ruta", html: `
<p><b>Semiautopista</b>: parecida a una autopista pero <b>con cruces a nivel</b>.</p>
${ul(["Al ingresar cedé el paso a los que ya circulan; usá el <b>carril de aceleración</b>.", "Carril extremo izquierdo: máxima velocidad.", "<b>Banquina</b>: sólo en extrema necesidad. Si tenés que parar, alejate lo más posible de ella y de los carriles.", "Prohibidos en autopista: peatones, tracción a sangre y vehículos a menos de 50 km/h.", "No circules con balizas: confunden."])}
` },
{ id: "clima", icono: "🌧️", nombre: "Lluvia, niebla, noche y curvas", html: `
<h3>Lluvia y acuaplaning</h3>
<p>Arriba de unos <b>55 km/h</b> el dibujo del neumático no alcanza a despejar el agua y la moto “flota” sobre ella: <b>acuaplaning</b> o hidroplaneo.</p>
<h3>Niebla</h3>
<p>Las zonas de niebla se marcan con una <b>V invertida</b>.</p>
${tabla(["Ves", "Máxima"], [["Una V", "40 km/h"], ["Dos V", "60 km/h"]])}
${ul(["Bajá la velocidad, usá luces <b>medias/bajas o rompenieblas</b>.", "<b>No te detengas</b> ni uses balizas andando."])}
<h3>Noche y encandilamiento</h3>
<p>La noche es lo más peligroso porque todo tiene menos contraste. Si te encandilan, <b>desviá la vista y bajá la velocidad</b>.</p>
<h3>Curvas y cunetas</h3>
${ul(["Curva: llegá ya frenado, acompañala despacio y <b>acelerá al salir</b>.", "Cuneta: cruzarla <b>derecho (perpendicular)</b> y suave."])}
` },
{ id: "frenado", icono: "🛑", nombre: "Frenado y distancias", html: `
<p><b>Distancia de frenado</b>: lo que recorrés desde que decidís frenar hasta que parás.</p>
${tabla(["Velocidad", "Seco", "Húmedo"], [["60 km/h", "36 m", "54 m"], ["80 km/h", "60 m", "98 m"], ["100 km/h", "140 m", "201 m"], ["120 km/h", "188 m", "279 m"]])}
${ojo("Estos son los números de la guía municipal: son los que te van a tomar.")}
<h3>Distancia de seguimiento</h3>
<p>Mínimo <b>2 segundos</b>. A 40 km/h recorrés 11 m por segundo: son unos 22 m.</p>
${ej("Cuando el auto de adelante pasa un poste, contá “mil uno, mil dos”. Si llegás antes de terminar, estás demasiado cerca.")}
<h3>Cómo frenar</h3>
<p>Presión suave al principio y creciente. La guía dice: <b>primero el pedal y después la maneta</b> del manubrio.</p>
<div class="ojo"><b>En la calle</b><p>Respondé eso en el examen. Manejando, se usan los dos frenos casi a la vez y el delantero es el que más frena: apretalo de forma progresiva, nunca de golpe.</p></div>
${ojo("Frenada de emergencia (para evitar un choque): <b>freno y embrague al mismo tiempo</b>. Así salió en el examen.")}
` },
{ id: "senalizacion", icono: "🚧", nombre: "Marcas y señales especiales", html: `
<p>El detalle de cada símbolo está en la pestaña <a href="#senales">Señales</a>.</p>
<h3>Cómo leer una señal por su forma y color</h3>
${tabla(["Aspecto", "Tipo"], [["Círculo con borde rojo", "Reglamentaria (obligación o prohibición)"], ["Octógono rojo", "PARE"], ["Rombo amarillo", "Preventiva"], ["Azul o verde", "Informativa"], ["Naranja", "Transitoria (obras)"]])}
<h3>Las que nombra la guía</h3>
${ul(["<b>Estrella amarilla</b> de cinco puntas: ahí murieron personas en un siniestro. Las puntas son Memoria, Prevención, Ley, Justicia y Educación.", "<b>Cruz de San Andrés</b>: cruce de vías férreas.", "<b>Isletas</b>: líneas oblicuas pintadas; no las pisan ni peatones ni vehículos."])}
` },
];
})();
