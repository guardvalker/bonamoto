// Variantes: maniobras, estacionamiento y vías. Formato explicado en variantes1.js.
(function (V) {
V.maniobras = [
  [ // 0 adelantar por izquierda
    [1, "Vas en moto y querés adelantar a un camión. ¿Por qué lado lo hacés?", "Por la izquierda|Por la derecha|Por la banquina|Por el lado que tenga más lugar", "Siempre por la izquierda."],
    [2, "Una moto puede adelantar autos por la derecha porque es angosta.", false, "Se adelanta por la izquierda."],
    [4, "Vas en moto y delante hay un auto lento con mucho lugar libre a su derecha. ¿Cómo lo pasás?", "Por la izquierda, con luz de giro izquierda|Por la derecha, porque hay lugar|Por la derecha, tocando bocina|Entre el auto y el cordón, despacio", "El lugar libre no habilita a pasar por la derecha."],
  ],
  [ // 1 anuncio de adelantamiento
    [1, "Antes de adelantar se avisa con destello de luz alta y giro izquierdo.", true, "Las dos señales."],
    [2, "Vas en moto y vas a pasar a otro vehículo en ruta. ¿Cómo lo anunciás?", "Con destello de luz alta y giro izquierdo|Con balizas|Con bocinazos continuos|Con giro derecho", "Destello + giro izquierdo."],
    [4, "¿Cuál de estas combinaciones anuncia correctamente un adelantamiento?", "Guiñada de luz alta y giro izquierdo|Luz alta fija y giro derecho|Balizas y bocina|Giro izquierdo y balizas", "Destello, no luz alta fija."],
  ],
  [ // 2 30 metros
    [2, "La luz de giro para doblar se coloca 30 metros antes.", true, "30 metros."],
    [3, "Para doblar en una esquina alcanza con poner el giro al empezar a girar.", false, "Se señaliza 30 metros antes."],
    [4, "Vas en moto y vas a doblar a la derecha. ¿Desde dónde señalizás?", "Desde 30 metros antes|Desde 10 metros antes|Desde 100 metros antes, obligatoriamente|Desde 10 segundos antes del cambio de carril solamente", "Giro: 30 metros."],
  ],
  [ // 3 10 segundos
    [2, "El cambio de carril en una multicarril se anuncia 10 segundos antes.", true, "10 segundos."],
    [3, "Vas en moto por el carril derecho de una avenida y querés pasar al central. ¿Cuánto antes ponés el giro?", "10 segundos antes|30 segundos antes|2 segundos antes|3 metros antes", "Cambio de carril: 10 segundos."],
    [4, "Para cambiar de carril se anuncia 30 metros antes; para doblar, 10 segundos antes.", false, "Está al revés: doblar 30 m, cambiar de carril 10 s."],
  ],
  [ // 4 combinada giro
    [3, "Doblar: 30 metros. Cambiar de carril: 10 segundos.", true, "Metros para doblar, segundos para el carril."],
    [3, "Primero vas a cambiar de carril y después a doblar. ¿Qué anticipaciones corresponden, en ese orden?", "10 segundos y 30 metros|30 metros y 10 segundos|10 metros y 30 segundos|2 segundos y 10 metros", "Carril 10 s; giro 30 m."],
    [4, "¿Cuál de estas es la combinación INCORRECTA?", "Cambio de carril: 30 segundos antes|Giro: 30 metros antes|Cambio de carril: 10 segundos antes|Adelantamiento: destello y giro izquierdo", "El cambio de carril se anuncia 10 segundos antes."],
  ],
  [ // 5 zigzag
    [1, "Está prohibido circular en zig-zag con una moto.", true, "Es infracción."],
    [2, "Con el tránsito frenado, ¿podés avanzar en moto esquivando autos de un carril a otro?", "No, el zig-zag está prohibido|Sí, si vas despacio|Sí, porque no estorbás|Sí, si tocás bocina", "Zig-zag prohibido."],
    [4, "¿En cuál de estos casos se permite el zig-zag?", "En ninguno|En embotellamientos|Al cruzar bocacalles sin tránsito|En avenidas de cuatro carriles", "No hay excepciones."],
  ],
  [ // 6 te están pasando
    [2, "Vas en moto y un camión está por adelantarte en ruta. ¿Qué hacés?", "Me ciño a la derecha y reduzco si hace falta|Acelero para que no pueda|Me corro al medio|Freno bruscamente", "Facilitar el paso."],
    [2, "Si un vehículo está por pasarte, conviene correrte a la derecha.", true, "Y bajar la velocidad si es necesario."],
    [4, "Vas en moto y un auto te está alcanzando para pasarte, pero viene un vehículo de frente a lo lejos. ¿Cuál es tu obligación?", "Ceñirme a la derecha y bajar la velocidad si es necesario|Acelerar un poco para que desista y no quede expuesto|Mantenerme en el centro del carril sin cambiar la velocidad|Abrirme a la izquierda para avisarle que no puede pasar", "No acelerar nunca y dar lugar."],
  ],
  [ // 7 acelerar cuando te pasan
    [2, "Acelerar mientras te adelantan es una infracción grave.", true, "Contra la seguridad de las personas."],
    [3, "Acelerar cuando te están pasando es una falta leve.", false, "Es una infracción grave."],
    [4, "Un auto empezó a pasarte y vos acelerás la moto «para no quedarte atrás». ¿Qué es eso?", "Una infracción grave contra la seguridad de las personas|Manejo defensivo|Correcto si tu moto es más potente|Sólo una falta de cortesía", "Dejás al otro expuesto en el carril contrario."],
  ],
  [ // 8 prohibido adelantar
    [1, "Está prohibido adelantarse en puentes.", true, "Y en túneles, curvas, bocacalles, rampas, cuestas y pasos a nivel."],
    [2, "Vas en moto detrás de un auto lento dentro de un túnel. ¿Podés pasarlo?", "No, está prohibido adelantarse en túneles|Sí, con giro izquierdo|Sí, porque la moto es angosta|Sí, si el túnel está iluminado", "Túnel: prohibido."],
    [4, "¿En cuál de estos grupos está prohibido adelantarse en TODOS los lugares?", "Curvas, rampas y bocacalles|Curvas, rectas y puentes|Túneles, autopistas y cuestas|Bocacalles, avenidas y puentes", "Rectas, autopistas y avenidas no están en la lista."],
  ],
  [ // 9 dónde sí
    [2, "En una bocacalle se puede adelantar si no viene nadie.", false, "Está prohibido adelantarse en bocacalles."],
    [3, "¿En cuál de estos lugares SÍ se puede adelantar?", "Una recta con línea discontinua y buena visibilidad|Un puente|Una curva|Un paso a nivel sin trenes", "Sólo la recta no está prohibida."],
    [4, "¿Cuál de estos NO figura en la lista de lugares donde se prohíbe adelantar?", "Una autopista|Una cuesta|Una rampa|Un túnel", "Prohibidos: túneles, puentes, curvas, pasos a nivel, bocacalles, rampas y cuestas."],
  ],
  [ // 10 retomar la mano
    [2, "Después de pasar, volvés a tu mano cuando ves por el retrovisor al que pasaste.", true, "Ya hay distancia."],
    [2, "Vas en moto y pasaste a un auto. ¿Qué te indica que podés volver al carril?", "Verlo por el espejo retrovisor|Haber contado hasta uno|Que el auto toque bocina|Haber pasado su puerta", "El retrovisor."],
    [4, "En moto pasaste a un auto. Lo ves girando la cabeza, al costado, pero todavía no en el retrovisor. ¿Volvés a tu mano?", "No, todavía no|Sí, ya lo pasaste|Sí, porque la moto ocupa poco|Sí, si ponés giro derecho", "Recién cuando aparece en el espejo."],
  ],
  [ // 11 cima
    [2, "A un vehículo lento en subida se lo pasa al llegar a la cima.", true, "Cuando hay visión completa."],
    [3, "En moto conviene adelantar a un camión en plena subida porque va muy lento.", false, "Se hace al llegar a la cima, con visión completa."],
    [4, "Vas en moto detrás de un camión lento que sube una cuesta. ¿Cuándo lo podés adelantar?", "Al llegar a la cima, donde se ve todo el camino|Apenas empieza la subida|A mitad de la cuesta, con destello de luces|Enseguida, porque la moto ocupa poco", "Vale para cualquier vehículo lento."],
  ],
  [ // 12 carril exclusivo
    [1, "Nunca se puede adelantar invadiendo un carril exclusivo.", true, "En ninguna vía."],
    [2, "El carril de colectivos está vacío. ¿Podés usarlo para pasar autos con tu moto?", "No, está prohibido|Sí, si está vacío|Sí, fuera de la hora pico|Sí, con giro puesto", "Carril exclusivo no se invade para adelantar."],
    [4, "Un auto está detenido delante tuyo y sólo podés pasarlo invadiendo el carril exclusivo. ¿Qué hacés?", "No lo paso por ese carril|Lo paso rápido y vuelvo|Lo paso si no viene el colectivo|Lo paso con balizas", "La prohibición rige en cualquier vía."],
  ],
  [ // 13 qué son exclusivos
    [2, "Un carril exclusivo, por el que tu moto no puede ir, está marcado para ciertos vehículos, como el transporte público.", true, "Franjas en la calzada."],
    [2, "Vas en moto y ves un carril exclusivo. ¿Quién puede circular por él?", "Sólo los vehículos indicados para ese carril|Cualquier moto|Cualquier auto con un solo ocupante|El que vaya más rápido", "Uso reservado."],
    [4, "¿Cómo se determinan los carriles exclusivos en la calzada?", "Con franjas que reservan su uso a determinados vehículos|Con una estrella amarilla pintada al comienzo de cada cuadra|Con marcas en forma de V invertida cada cierta distancia|Con isletas de líneas oblicuas a los dos costados", "No confundir con otras marcas."],
  ],
  [ // 14 giro izquierda doble mano
    [2, "Desde una vía de doble mano no se gira a la izquierda, salvo flecha o señal que lo permita.", true, "Regla general."],
    [3, "Vas en moto por una avenida doble mano, sin flecha ni cartel. ¿Podés doblar a la izquierda?", "No|Sí, con luz de giro|Sí, si no viene nadie de frente|Sí, desde el carril derecho", "Prohibido sin habilitación."],
    [4, "Vas en moto por una vía de doble mano. ¿Cuándo podés girar a la izquierda?", "Cuando una flecha de semáforo o una señal lo habilita|Cuando tiene verde común|Cuando pone el giro 30 metros antes|Cuando no viene tránsito de frente", "El verde común no alcanza."],
  ],
  [ // 15 pasar por derecha
    [3, "Si vas en moto y un auto está detenido en la esquina para girar a la izquierda, lo podés pasar por la derecha con cuidado.", true, "Es la excepción."],
    [3, "Vas en moto y el camión de adelante está detenido en la esquina con giro izquierdo puesto. ¿Cómo podés pasarlo?", "Con cuidado, por la derecha|Por la izquierda, rápido|Por la vereda|No se puede pasar de ninguna forma", "Excepción permitida."],
    [4, "¿En cuál de estos casos está permitido pasar a otro vehículo por la derecha?", "Cuando está detenido en una esquina para girar a la izquierda|Cuando circula muy despacio por el carril izquierdo de la avenida|Cuando queda lugar suficiente entre él y el cordón de la vereda|Cuando hay un embotellamiento y vas en moto a baja velocidad", "Es la única excepción de la guía."],
  ],
  [ // 16 giro en U
    [1, "Girar en U en una avenida es una infracción.", true, "Igual que retomar."],
    [2, "Te pasaste de calle en una avenida. ¿Podés girar en U para volver?", "No, está prohibido|Sí, si no viene nadie|Sí, en moto|Sí, con balizas", "Girar en U y retomar avenidas son infracciones."],
    [4, "¿Cuál de estas maniobras NO es una infracción?", "Pasar con cuidado por la derecha a quien espera para girar a la izquierda|Retomar en una avenida cuando no viene nadie de frente|Girar en U en una avenida usando la luz de giro|Zigzaguear despacio al cruzar una bocacalle vacía", "La primera está permitida."],
  ],
  [ // 17 línea continua
    [1, "Una línea continua entre carriles se puede cruzar con precaución.", false, "No se puede cruzar."],
    [2, "Vas en moto por una avenida con línea continua entre carriles. ¿Podés cambiarte?", "No|Sí, con giro puesto|Sí, si el otro carril está vacío|Sí, de noche", "Continua: no."],
    [4, "Cambiaste de carril avisando 10 segundos antes, pero la línea era continua. ¿Fue correcta la maniobra?", "No: la línea continua no se cruza, aunque señalices|Sí: se señalizó a tiempo|Sí: en ciudad las líneas orientan y nada más|Sí, si no había nadie", "La señal no habilita a cruzar una continua."],
  ],
  [ // 18 línea discontinua
    [1, "Se puede cruzar una línea discontinua.", true, "Para cambiar de carril o mano."],
    [2, "¿Cuál de estas líneas te permite cambiar de carril?", "La discontinua|La continua|Las dos|Ninguna", "Discontinua: sí."],
    [4, "La línea que separa las manos en una ruta es discontinua, pero estás en una curva. ¿Podés adelantar?", "No, en curvas está prohibido adelantar|Sí, porque la línea es discontinua|Sí, con destello de luces|Sí, si vas en moto", "La prohibición por lugar sigue vigente."],
  ],
  [ // 19 camión en línea continua
    [2, "Una moto puede cruzar la línea continua para pasar a un camión porque ocupa poco.", false, "La línea continua no se cruza."],
    [2, "Ruta con línea continua: vas en moto y delante va un auto a 40 km/h. ¿Qué hacés?", "Lo sigo hasta que la línea sea discontinua|Lo paso tocando bocina|Lo paso por la banquina|Lo paso si hay visibilidad", "Ni cruzar ni usar la banquina."],
    [4, "Querés pasar a un tractor muy lento en ruta; no viene nadie, pero la línea es continua. ¿Está permitido?", "No|Sí, porque va muy lento|Sí, porque no viene nadie|Sí, haciendo destello de luces", "Sin excepciones por velocidad del otro."],
  ],
  [ // 20 carril en moto
    [2, "En una vía multicarril, la moto ocupa un carril como cualquier vehículo.", true, "Un carril entero."],
    [2, "Se puede circular en moto entre dos filas de autos, sobre la línea divisoria.", false, "La moto debe ocupar un carril."],
    [4, "En una avenida de tres carriles, ¿dónde debe ir una moto?", "Dentro de un carril, como los demás vehículos|Entre dos carriles|Pegada al cordón, compartiendo carril con un auto|Por el carril exclusivo", "Ocupa su carril."],
  ],
  [ // 21 ciclovía
    [1, "¿Puede una moto usar la ciclovía para evitar un embotellamiento?", "No, ningún motovehículo puede|Sí, a paso de hombre|Sí, si no hay bicicletas|Sí, si es de 50 cc", "Ciclovías prohibidas para motovehículos."],
    [2, "Un ciclomotor de 50 cc puede circular por la ciclovía.", false, "Ningún motovehículo, tampoco el ciclomotor."],
    [4, "¿Cuál de estos puede circular por una ciclovía según la guía?", "Ninguno de los motovehículos|Un ciclomotor de 50 cc|Una moto de menos de 110 cc|Una moto apagada con el motor regulando", "Ningún motovehículo."],
  ],
  [ // 22 mano única
    [1, "Una calle de doble mano es aquella en la que se circula en ambos sentidos.", true, "Doble mano: dos sentidos."],
    [2, "Una avenida tiene tres carriles y todos van para el mismo lado. ¿Qué es?", "Una vía de mano única|Una vía de triple mano|Una vía de doble mano|Una semiautopista", "Importa el sentido, no los carriles."],
    [4, "Toda calle con dos carriles es de doble mano.", false, "Puede tener dos carriles en el mismo sentido."],
  ],
  [ // 23 peligro y te van a pasar
    [2, "En ruta, si ves un peligro y alguien va a pasarte, ponés el giro izquierdo.", true, "Para que no lo haga."],
    [3, "Vas en moto por la ruta, ves un auto detenido adelante y otra moto empieza a adelantarte. ¿Qué señal usás?", "Giro izquierdo|Giro derecho|Destello de luz alta|Balizas", "Le indica que no pase."],
    [4, "Además de quien va a adelantar, ¿quién puede usar el giro izquierdo en una ruta, según la guía?", "Quien circula delante y avisa que no lo pasen por un peligro|Quien se va a detener en la banquina|Quien tiene una falla mecánica|Quien va a doblar a la derecha", "Dos usos distintos de la misma luz."],
  ],
  [ // 24 fila
    [2, "En una fila, tiene prioridad para adelantar el primero que va detrás.", true, "El inmediato siguiente."],
    [3, "Vas en moto justo detrás de un camión lento, y detrás tuyo vienen un auto y una camioneta. ¿Quién tiene prioridad para pasarlo?", "Yo|El auto|La camioneta|El que ponga antes el giro", "El primero inmediato."],
    [4, "Vas en moto, tercero en la fila, y es la más rápida del grupo. ¿Podés saltarte a los dos de adelante que esperan para pasar?", "No: la prioridad es del primer vehículo detrás del que van a pasar|Sí: como la moto acelera más, despeja antes el carril contrario|Sí: siempre que lo anuncie con destello de luz alta y bocina|Sí: si ellos todavía no pusieron la luz de giro izquierda", "La potencia no da prioridad."],
  ],
];

V.estacionamiento = [
  [ // 0 esquina 5 m
    [2, "Cerca de una esquina se estaciona a 5 metros de la línea de edificación transversal.", true, "5 metros."],
    [3, "Estacionás tu moto a 3 metros de la línea de prolongación de la ochava. ¿Está bien?", "No, la distancia es de 5 metros|Sí, alcanza con 2 metros|Sí, alcanza con 3 metros|No, deben ser 10 metros", "5 metros."],
    [4, "¿Cuál es la distancia correcta para estacionar respecto de la esquina?", "5 metros desde la prolongación de la ochava|5 metros desde el centro de la bocacalle|10 metros desde el cordón transversal|10 metros desde la senda peatonal", "Se mide desde la línea de edificación."],
  ],
  [ // 1 vereda garaje
    [1, "Se puede dejar la moto sobre la vereda un minuto mientras se abre el portón.", false, "Es una infracción."],
    [2, "Llegás en moto a tu casa. ¿La podés apoyar en la vereda mientras abrís el garaje?", "No, está prohibido para cualquier tarea|Sí, con el motor apagado|Sí, porque la moto ocupa poco|Sí, por ser tu casa", "No se estaciona sobre la acera."],
    [4, "Vas en moto. ¿Para cuál de estas tareas está permitido detenerte sobre la vereda?", "Para ninguna|Para cerrar el garaje|Para descargar compras|Para ayudar a subir a una persona", "Ni para eso ni para otra tarea."],
  ],
  [ // 2 senda
    [1, "Se puede frenar sobre la senda peatonal si es un momento.", false, "No está permitido detenerse ni estacionar."],
    [2, "Parás con la moto sobre la senda peatonal para que baje tu acompañante. ¿Está permitido?", "No|Sí, con balizas|Sí, menos de un minuto|Sí, si no hay peatones", "Ni detenerse ni estacionar."],
    [4, "¿Qué está prohibido sobre la senda peatonal?", "Tanto detenerse como estacionar|Sólo estacionar|Sólo detenerse de noche|Nada si no hay peatones", "Las dos cosas."],
  ],
  [ // 3 túneles puentes
    [1, "Se puede estacionar en un puente si hay lugar.", false, "Prohibido estacionar y detenerse."],
    [2, "Vas en moto y querés parar a mirar el celular en un túnel. ¿Se puede?", "No, está prohibido detenerse en túneles|Sí, con balizas|Sí, a la derecha|Sí, por poco tiempo", "Ni estacionar ni detenerse."],
    [4, "¿En cuál de estos lugares no se puede NI detenerse NI estacionar?", "En puentes, túneles y rotondas|En cualquier avenida|A 20 metros de una esquina|En calles de mano única", "Puentes, túneles y también rotondas."],
  ],
  [ // 4 rieles
    [2, "Sin barreras, no se puede detener a menos de 5 metros de las vías.", true, "Ni sobre ellas."],
    [3, "Frenás y dejás la moto a 3 metros de las vías en un cruce sin barreras. ¿Está bien?", "No, deben ser al menos 5 metros|Sí, con 2 metros alcanza|Sí, si no viene el tren|No, deben ser 50 metros", "No menos de 5 metros."],
    [4, "La fila en un paso a nivel sin barreras te deja la rueda trasera sobre los rieles. ¿Qué se debió hacer?", "No detenerse sobre las vías: esperar antes, a 5 metros o más|Detenerse igual, pero con las balizas encendidas y sin bajarse|Nada: estando en una fila la detención sobre rieles se permite|Quedarse con el motor en marcha y la primera puesta", "Prohibido detenerse sobre rieles."],
  ],
  [ // 5 10 m hospitales
    [2, "Cerca de templos se estaciona a más de 10 metros.", true, "Igual que escuelas y hospitales."],
    [3, "Estacionás a 6 metros de la entrada de una escuela. ¿Correcto?", "No, debe ser a más de 10 metros|Sí, alcanza con 5|Sí, si no es horario de clases|No, debe ser a más de 50 metros", "Más de 10 metros."],
    [4, "¿Cuál de estos lugares NO está en el grupo de los 10 metros de la guía?", "Un supermercado|Un hospital|Una escuela|Un templo", "Hospitales, escuelas y templos."],
  ],
  [ // 6 combinada
    [3, "En la esquina son 5 metros; junto a un hospital, más de 10.", true, "Dos distancias distintas."],
    [3, "La distancia para estacionar es de 10 metros en la esquina y 5 junto a una escuela.", false, "Al revés: 5 en la esquina, más de 10 en escuelas."],
    [4, "¿Cuál de estas motos está MAL estacionada?", "Una a 8 metros de la puerta de un hospital|Una a 6 metros de la línea de prolongación de la ochava|Una a 12 metros de un templo|Una a 15 metros de una escuela", "Junto a hospitales se exigen más de 10."],
  ],
  [ // 7 rotonda
    [1, "En una rotonda está permitido estacionar del lado de adentro.", false, "No se puede detener ni estacionar."],
    [2, "Se te ocurre parar un momento en una rotonda para consultar el mapa. ¿Podés?", "No, ni detenerme ni estacionar|Sí, con balizas|Sí, en el borde externo|Sí, si voy en moto", "Prohibido en rotondas."],
    [4, "¿Qué dos cosas dice la guía sobre las rotondas?", "Tiene prioridad quien ya circula y no se puede detener ni estacionar|Tiene prioridad quien ingresa y se puede estacionar|Rige siempre la derecha y no se puede estacionar|Tiene prioridad quien circula y se puede detener brevemente", "Ley 24.449."],
  ],
  [ // 8 línea de edificación
    [3, "Los 5 metros de la esquina se miden desde la prolongación imaginaria de la ochava.", true, "Línea de edificación transversal."],
    [3, "Los 5 metros para estacionar se cuentan desde el centro del cruce.", false, "Se cuentan desde la línea de edificación transversal."],
    [4, "¿A qué llama la guía «línea de edificación transversal» al estacionar?", "A la línea imaginaria que prolonga la ochava|Al cordón de la vereda de enfrente|A la línea de frenado pintada|A la medianera de la segunda casa", "Referencia para los 5 metros."],
  ],
];

V.vias = [
  [ // 0 semiautopista
    [2, "Una semiautopista tiene cruces a nivel.", true, "Esa es la diferencia con la autopista."],
    [2, "¿Qué diferencia a una semiautopista de una autopista?", "Tiene cruces a nivel|Tiene un solo carril|No admite motos|Es de ripio", "Cruces a nivel."],
    [4, "Una vía rápida con calzadas separadas tiene un cruce al mismo nivel con un camino. ¿Qué es?", "Una semiautopista|Una autopista|Una avenida|Un carril de aceleración", "La autopista no tiene cruces a nivel."],
  ],
  [ // 1 ingreso semi
    [2, "Al entrar a una semiautopista tienen prioridad los que ya circulan.", true, "Se les cede el paso."],
    [2, "Vas en moto a ingresar a una semiautopista y viene un camión por ella. ¿Qué hacés?", "Le cedo el paso e ingreso a velocidad reducida|Acelero para entrar antes|Entro y que frene él|Me detengo sobre la semiautopista", "Ya circula: tiene prioridad."],
    [4, "Ingresás en moto a una semiautopista viniendo por la derecha de un auto que ya circula por ella. ¿Quién tiene prioridad?", "El auto que ya circula|Yo, por venir por la derecha|El más veloz|El que toque bocina", "Al ingresar se cede el paso."],
  ],
  [ // 2 carril de aceleración
    [2, "El carril de incorporación a una autopista se llama carril de aceleración.", true, "Carril de aceleración."],
    [3, "La banquina es el carril que se usa para incorporarse a la autopista.", false, "Se usa el carril de aceleración; la banquina es para emergencias."],
    [4, "¿Para qué sirve el carril de aceleración?", "Para incorporarse o ingresar a la autopista|Para adelantar por la derecha|Para detenerse por desperfectos|Para la circulación exclusiva de motos", "Es el de ingreso."],
  ],
  [ // 3 banquina
    [1, "La banquina se usa sólo en casos de extrema necesidad.", true, "Zona auxiliar."],
    [2, "Hay embotellamiento en la ruta. ¿Podés avanzar en moto por la banquina?", "No, es sólo para extrema necesidad|Sí, a baja velocidad|Sí, con balizas|Sí, porque la moto es angosta", "No es un carril de circulación."],
    [4, "Vas en moto por la ruta. ¿Cuál de estos justifica usar la banquina?", "Una pinchadura|Adelantar a un camión por la derecha|Contestar un mensaje|Estirar las piernas en un viaje largo", "Extrema necesidad."],
  ],
  [ // 4 carril izquierdo
    [2, "El carril extremo izquierdo de la autopista es para máxima velocidad.", true, "Los lentos van a la derecha."],
    [3, "Si vas en moto a poca velocidad por la autopista, tenés que circular por el carril extremo izquierdo.", false, "Ese carril es para máxima velocidad."],
    [4, "Vas en moto a velocidad moderada por una autopista de tres carriles vacía. ¿Cuál NO deberías ocupar para seguir a ese ritmo?", "El extremo izquierdo|El derecho|El del medio|Cualquiera está igual de bien", "Izquierdo = máxima velocidad."],
  ],
  [ // 5 prohibidos autopista
    [2, "La tracción a sangre tiene prohibido circular por autopista.", true, "Igual que peatones."],
    [2, "¿Cuál de estos puede circular por una autopista?", "Una moto a 90 km/h|Un carro tirado por un caballo|Un peatón por la derecha|Un vehículo que no supera los 40 km/h", "Los otros tres están prohibidos."],
    [4, "¿Cuál de estos tiene PROHIBIDO circular por autopista?", "Un carro a caballo|Un camión con acoplado|Un colectivo de pasajeros|Una moto con acompañante", "Tracción a sangre."],
  ],
  [ // 6 peatones autopista
    [1, "Un peatón puede caminar por la autopista si va por el borde.", false, "Tienen prohibido circular."],
    [2, "¿Puede una persona cruzar a pie una autopista?", "No, la circulación de peatones está prohibida|Sí, si no vienen autos|Sí, de día|Sí, por donde haya menos carriles", "Peatones prohibidos."],
    [4, "¿En cuál de estas vías el peatón tiene prohibido circular, según la guía?", "En la autopista|En la ruta, por la banquina|En la avenida, por la senda|En la calle, por la senda", "En zona rural puede ir por el costado de la banquina."],
  ],
  [ // 7 balizas
    [2, "Circulando con niebla no deben usarse las balizas.", true, "Confunden a los demás."],
    [3, "Las balizas encendidas mientras circulás en niebla ayudan y son recomendables.", false, "Pueden confundir: no se usan circulando."],
    [4, "Vas en moto por la ruta con niebla. ¿Qué luces NO corresponden mientras circulás?", "Las balizas|Las bajas|Las rompenieblas|Las de posición", "Balizas circulando: no."],
  ],
  [ // 8 detenerse emergencia
    [2, "Ante una emergencia en ruta conviene alejarse lo más posible de los carriles.", true, "Y de la banquina."],
    [3, "Hay mucha niebla y querés parar a esperar. ¿La banquina es un buen lugar?", "No, hay que alejarse lo más posible de ella y de los carriles|Sí, con balizas|Sí, pegado a la línea|Sí, con luces altas", "Nunca detenerse en la banquina."],
    [4, "Se rompe tu moto en la ruta y podés elegir dónde dejarla. ¿Cuál es la mejor opción?", "Lo más lejos posible de los carriles y de la banquina|En la banquina, bien cerca del carril para que te vean|En el carril derecho con balizas|A la salida de una curva sobre la banquina", "Cuanto más lejos del tránsito, mejor."],
  ],
];
})((window.VARIANTES = window.VARIANTES || {}));
