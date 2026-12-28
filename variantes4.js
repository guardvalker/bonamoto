// Variantes: maniobras, estacionamiento y vías. Formato explicado en variantes1.js.
(function (V) {
V.maniobras = [
  [
    [1,"¿Por qué lado debe una motocicleta sobrepasar a un camión?","Por la izquierda|Por la derecha|Por la banquina|Por cualquiera","Siempre por la izquierda."],
    [2,"¿Puede una motocicleta adelantar autos por la derecha?","No|Si|Si hay lugar|Si el auto va lento","Se adelanta por la izquierda."],
    [3,"¿Se puede pasar por la derecha a un auto lento?","No|Si|Tocando bocina|En motocicleta","El lugar libre no habilita a pasar por la derecha."],
  ], // 0
  [
    [1,"¿Antes de adelantar se debe poner el giro izquierdo?","Si|No, el derecho|No, balizas|No se señaliza","Las dos señales."],
    [2,"¿Qué señales luminosas se usan para sobrepasar?","Destello de luz alta y giro izquierdo|Balizas|Giro derecho|Luz de posición","Destello + giro izquierdo."],
    [3,"¿Cuál anuncia correctamente un sobrepaso?","Guiño de luz alta y giro izquierdo|Luz alta fija y giro derecho|Balizas y bocina|Giro izquierdo y balizas","Destello, no luz alta fija."],
  ], // 1
  [
    [2,"¿La luz de giro se coloca 30 metros antes de doblar?","Si|No, 10 metros|No, 100 metros|No, al doblar","30 metros."],
    [3,"¿Alcanza con poner el giro al empezar a doblar?","No|Si|En calles|Si no viene nadie","Se señaliza 30 metros antes."],
    [3,"¿Con qué anticipación se anuncia un giro?","30 metros|10 metros|3 metros|100 metros","Giro: 30 metros."],
  ], // 2
  [
    [2,"¿El cambio de carril se señaliza 10 segundos antes?","Si|No, 2 segundos|No, 30 segundos|No se señaliza","10 segundos."],
    [3,"¿Cuánto antes se pone el giro para cambiar de carril?","10 segundos|30 segundos|2 segundos|5 metros","Cambio de carril: 10 segundos."],
    [3,"¿El cambio de carril se anuncia 30 metros antes?","No, 10 segundos antes|Si|No, 100 metros antes|No se anuncia","Está al revés: doblar 30 m, cambiar de carril 10 s."],
  ], // 3
  [
    [3,"¿Con qué anticipación se señaliza girar y cambiar de carril?","30 metros y 10 segundos|10 metros y 30 segundos|100 metros y 2 segundos|5 metros y 5 segundos","Metros para doblar, segundos para el carril."],
    [3,"Para cambiar de carril y para doblar, ¿cuánto antes se avisa?","10 segundos y 30 metros|30 segundos y 10 metros|2 segundos y 10 metros|10 metros y 30 segundos","Carril 10 s; giro 30 m."],
    [3,"¿Cuál de estas opciones es incorrecta?","Cambio de carril: 30 segundos antes|Giro: 30 metros antes|Cambio de carril: 10 segundos antes|Sobrepaso: giro izquierdo","El cambio de carril se anuncia 10 segundos antes."],
  ], // 4
  [
    [1,"¿Puede una motocicleta circular en zig-zag?","No|Si|En avenidas|En embotellamientos","Es infracción."],
    [2,"¿Se puede avanzar entre autos detenidos cambiando de carril?","No|Si|Despacio|Tocando bocina","Zig-zag prohibido."],
    [3,"¿Cuándo está permitido el zig-zag?","Nunca|Con tránsito detenido|En bocacalles libres|En avenidas anchas","No hay excepciones."],
  ], // 5
  [
    [2,"Al ser sobrepasado, ¿qué se debe hacer?","Mantenerse a la derecha|Acelerar|Ir al centro|Frenar bruscamente","Facilitar el paso."],
    [2,"¿Si nos van a pasar debemos corrernos a la derecha?","Si|No, a la izquierda|No, al centro|No hay que moverse","Y bajar la velocidad si es necesario."],
    [3,"¿Qué obligación tiene el vehículo que está siendo adelantado?","Ceñirse a la derecha|Acelerar|Abrirse a la izquierda|Tocar bocina","No acelerar nunca y dar lugar."],
  ], // 6
  [
    [2,"¿Acelerar mientras nos adelantan es una infracción grave?","Si|No, es leve|No es infracción|Solo en ciudad","Contra la seguridad de las personas."],
    [3,"¿Qué tipo de falta es acelerar cuando nos están pasando?","Grave|Leve|No es falta|Depende del vehículo","Es una infracción grave."],
    [3,"¿Qué no se debe hacer cuando otro vehículo nos pasa?","Acelerar|Ceñirse a la derecha|Reducir|Mantener la calma","Dejás al otro expuesto en el carril contrario."],
  ], // 7
  [
    [1,"¿Se puede adelantar en un puente?","No|Si|Con giro izquierdo|En motocicleta","Y en túneles, curvas, bocacalles, rampas, cuestas y pasos a nivel."],
    [2,"¿Se puede adelantar dentro de un túnel?","No|Si|Si está iluminado|En motocicleta","Túnel: prohibido."],
    [3,"¿En que lugares no está permitido adelantarse a otros vehiculos?","En puentes, tuneles, curvas, barreras, bocacalles y pendientes.|Solo en puentes y túneles.|Solo en curvas.|En rectas, avenidas y autopistas.","Rectas, autopistas y avenidas no están en la lista."],
  ], // 8
  [
    [2,"¿Se puede adelantar en una bocacalle?","No|Si|Si no viene nadie|En motocicleta","Está prohibido adelantarse en bocacalles."],
    [3,"¿Se puede adelantar en una curva?","No|Si|Con bocina|Si es abierta","Sólo la recta no está prohibida."],
    [3,"¿En qué lugar no está prohibido adelantarse?","Autopista|Cuesta|Rampa|Túnel","Prohibidos: túneles, puentes, curvas, pasos a nivel, bocacalles, rampas y cuestas."],
  ], // 9
  [
    [2,"¿Se vuelve al carril al ver por el espejo al vehículo pasado?","Si|No, antes|No, a los 2 segundos|No, cuando toque bocina","Ya hay distancia."],
    [2,"¿Cómo sabe que puede volver a su carril después de pasar?","Lo ve por el espejo retrovisor|Contando hasta uno|Por la bocina del otro|Al pasar su puerta","El retrovisor."],
    [3,"¿Se puede volver a la mano sin ver al otro por el retrovisor?","No|Si|En motocicleta|Con giro derecho","Recién cuando aparece en el espejo."],
  ], // 10
  [
    [2,"¿Se debe esperar a la cima para pasar a un vehículo lento?","Si|No|En motocicleta no|Solo si es un camión","Cuando hay visión completa."],
    [3,"¿Se puede adelantar a un camión en plena subida?","No|Si|En motocicleta|Si va muy lento","Se hace al llegar a la cima, con visión completa."],
    [3,"¿Cuándo se adelanta en una cuesta?","Al llegar a la cima|Al empezar la subida|A mitad de la cuesta|En cualquier momento","Vale para cualquier vehículo lento."],
  ], // 11
  [
    [1,"¿El carril exclusivo se puede usar para pasar?","No|Si|Fuera de hora pico|Con giro puesto","En ninguna vía."],
    [2,"¿Puede una motocicleta usar el carril de colectivos vacío para pasar?","No|Si|De noche|Rápido","Carril exclusivo no se invade para adelantar."],
    [3,"¿Cuándo se puede invadir el carril exclusivo para adelantar?","Nunca|Cuando está libre|De madrugada|Con balizas","La prohibición rige en cualquier vía."],
  ], // 12
  [
    [2,"¿Los carriles exclusivos son solo para ciertos vehículos?","Si|No|Solo de día|Solo en autopista","Franjas en la calzada."],
    [2,"¿Quién puede circular por un carril exclusivo?","Los vehículos indicados|Cualquier moto|Cualquier auto|El más rápido","Uso reservado."],
    [3,"¿Cómo se llama el carril reservado al transporte público?","Carril exclusivo|Carril de aceleración|Banquina|Carril reversible","No confundir con otras marcas."],
  ], // 13
  [
    [2,"¿Una flecha de semáforo puede habilitar el giro a la izquierda?","Si|No|Solo de noche|Solo a colectivos","Regla general."],
    [3,"¿Se puede doblar a la izquierda en avenida doble mano sin flecha ni señal?","No|Si|Con giro puesto|Si no viene nadie","Prohibido sin habilitación."],
    [3,"¿Cuándo se puede girar a la izquierda en doble mano?","Con flecha o señal que lo permita|Con verde común|Señalizando 30 metros antes|Sin tránsito de frente","El verde común no alcanza."],
  ], // 14
  [
    [3,"¿Está permitido pasarlo por la derecha si está por doblar a la izquierda?","Si, con precaución|No|Solo de noche|Solo en avenidas","Es la excepción."],
    [3,"¿Por qué lado se pasa a quien está detenido para girar a la izquierda?","Por la derecha|Por la izquierda|Por la vereda|No se puede","Excepción permitida."],
    [3,"¿En qué caso se puede pasar por la derecha?","Cuando el otro está detenido para girar a la izquierda|Cuando va despacio|Cuando hay lugar|Cuando hay embotellamiento","Es la única excepción de la guía."],
  ], // 15
  [
    [1,"¿Se puede girar en U en una avenida?","No|Si|Si no viene nadie|En motocicleta","Igual que retomar."],
    [2,"¿Está permitido retomar en una avenida?","No|Si|Con balizas|De noche","Girar en U y retomar avenidas son infracciones."],
    [3,"¿Cuál de estas maniobras está permitida?","Pasar por la derecha a quien espera girar a la izquierda|Retomar en una avenida|Girar en U en una avenida|Circular en zig-zag","La primera está permitida."],
  ], // 16
  [
    [1,"¿Se puede cruzar una línea continua?","No|Si|Con precaución|Con luz de giro","No se puede cruzar."],
    [2,"¿Se puede cambiar de carril con línea continua?","No|Si|Si el carril está vacío|De noche","Continua: no."],
    [3,"¿Señalizando se puede cruzar una línea continua?","No|Si|En ciudad|Si no viene nadie","La señal no habilita a cruzar una continua."],
  ], // 17
  [
    [1,"¿Se puede cruzar una línea discontinua?","Si|No|Solo de día|Solo emergencias","Para cambiar de carril o mano."],
    [2,"¿Qué línea permite cambiar de carril?","La discontinua|La continua|La doble continua|Ninguna","Discontinua: sí."],
    [3,"¿Se puede adelantar en una curva con línea discontinua?","No|Si|Con luces|En motocicleta","La prohibición por lugar sigue vigente."],
  ], // 18
  [
    [2,"Con línea continua a su izquierda y discontinua al lado, ¿puede adelantar?","No|Si|Si no viene nadie|En motocicleta","La línea continua no se cruza."],
    [2,"Con línea discontinua a su izquierda y continua al lado, ¿puede adelantar?","Si|No|Solo de día|Solo a camiones","Ni cruzar ni usar la banquina."],
    [3,"En una línea doble (continua y discontinua), ¿cuál se debe respetar?","La primera del lado izquierdo|La más alejada|Siempre la continua|Ninguna","Sin excepciones por velocidad del otro."],
  ], // 19
  [
    [2,"¿La motocicleta debe ocupar un carril como los demás?","Si|No|Solo en autopista|Solo de noche","Un carril entero."],
    [2,"¿Se puede circular en moto entre dos filas de autos?","No|Si|A baja velocidad|Si están detenidos","La moto debe ocupar un carril."],
    [3,"¿Dónde debe ir una moto en una avenida?","Dentro de un carril|Entre dos carriles|Pegada al cordón|Por el carril exclusivo","Ocupa su carril."],
  ], // 20
  [
    [1,"¿Se puede usar la ciclovía para evitar un embotellamiento?","No|Si|Despacio|Las de 50 cc","Ciclovías prohibidas para motovehículos."],
    [2,"¿Un ciclomotor puede circular por la ciclovía?","No|Si|De noche|Si no hay bicicletas","Ningún motovehículo, tampoco el ciclomotor."],
    [3,"¿Qué motovehículos pueden circular por la ciclovía?","Ninguno|Los de 50 cc|Los de 110 cc|Todos","Ningún motovehículo."],
  ], // 21
  [
    [1,"¿Qué se entiende por vía de doble mano?","Arteria que se circula en ambos sentidos|Arteria con dos carriles|Arteria con un solo sentido|Arteria con dos semáforos","Doble mano: dos sentidos."],
    [2,"¿Una avenida de tres carriles en un mismo sentido es de mano única?","Si|No, triple mano|No, doble mano|Depende del horario","Importa el sentido, no los carriles."],
    [3,"¿Toda calle de dos carriles es de doble mano?","No|Si|En ciudad|Si es avenida","Puede tener dos carriles en el mismo sentido."],
  ], // 22
  [
    [2,"¿El giro izquierdo en ruta puede avisar que no nos pasen?","Si|No, es el derecho|No, son balizas|No se avisa","Para que no lo haga."],
    [3,"¿Qué luz advierte al de atrás que no adelante por un peligro?","Giro izquierdo|Giro derecho|Luz alta|Luz de freno fija","Le indica que no pase."],
    [3,"¿Quién usa el giro izquierdo para impedir un sobrepaso?","El que va adelante|El que va a detenerse|El que dobla a la derecha|El que tiene una falla","Dos usos distintos de la misma luz."],
  ], // 23
  [
    [2,"¿Tiene prioridad para pasar el vehículo inmediatamente detrás?","Si|No|Solo si es más rápido|Solo si toca bocina","El inmediato siguiente."],
    [3,"Detrás de un camión vamos primeros en la fila, ¿quién puede pasarlo primero?","Nosotros|El último de la fila|El más rápido|El que ponga el giro","El primero inmediato."],
    [3,"¿Puede el tercero de la fila adelantarse antes que los demás?","No|Si|En motocicleta|Con destello de luces","La potencia no da prioridad."],
  ], // 24
];

V.estacionamiento = [
  [
    [2,"¿Cerca de una esquina se estaciona a 5 metros de la ochava?","Si|No, a 2 metros|No, a 10 metros|No, a 20 metros","5 metros."],
    [3,"¿Se puede estacionar a 3 metros de la ochava?","No|Si|Las motos|De noche","5 metros."],
    [3,"¿Desde dónde se miden los 5 metros de la esquina?","Desde la prolongación de la ochava|Desde el centro del cruce|Desde el cordón de enfrente|Desde el semáforo","Se mide desde la línea de edificación."],
  ], // 0
  [
    [1,"¿Se puede estacionar la motocicleta sobre la vereda?","No|Si|Un minuto|Si es ancha","Es una infracción."],
    [2,"¿Se puede apoyar la moto en la vereda con el motor apagado?","No|Si|Frente a su casa|De noche","No se estaciona sobre la acera."],
    [3,"¿Cuándo está permitido detenerse sobre la vereda?","Nunca|Para abrir el portón|Para descargar|Para subir pasajeros","Ni para eso ni para otra tarea."],
  ], // 1
  [
    [1,"¿Se puede frenar sobre la senda peatonal un momento?","No|Si|De noche|Con balizas","No está permitido detenerse ni estacionar."],
    [2,"¿Se puede parar sobre la senda para que baje el acompañante?","No|Si|Con balizas|Si es rápido","Ni detenerse ni estacionar."],
    [3,"¿Qué está prohibido sobre la senda peatonal?","Detenerse y estacionar|Solo estacionar|Solo detenerse de noche|Nada","Las dos cosas."],
  ], // 2
  [
    [1,"¿Se puede estacionar en un puente?","No|Si|Con balizas|Si hay lugar","Prohibido estacionar y detenerse."],
    [2,"¿Se puede detener en un túnel?","No|Si|A la derecha|Por poco tiempo","Ni estacionar ni detenerse."],
    [3,"¿En cuál de estos lugares no se puede estacionar ni detenerse?","Puentes, túneles y rotondas|Avenidas|Calles de mano única|A 20 metros de la esquina","Puentes, túneles y también rotondas."],
  ], // 3
  [
    [2,"¿Se puede detener a menos de 5 metros de las vías sin barreras?","No|Si|Si no viene el tren|De día","Ni sobre ellas."],
    [3,"¿Cuál es la distancia mínima a los rieles para detenerse?","5 metros|3 metros|2 metros|50 metros","No menos de 5 metros."],
    [3,"¿Se puede quedar detenido sobre las vías en una fila de autos?","No|Si|Con balizas|Con el motor encendido","Prohibido detenerse sobre rieles."],
  ], // 4
  [
    [2,"¿Cerca de un templo se estaciona a más de 10 metros?","Si|No, 5 metros|No, 2 metros|No hay distancia","Igual que escuelas y hospitales."],
    [3,"¿Se puede estacionar a 6 metros de la entrada de una escuela?","No|Si|Fuera del horario escolar|Las motos","Más de 10 metros."],
    [3,"¿Cuál de estos lugares no exige los 10 metros?","Supermercado|Hospital|Escuela|Templo","Hospitales, escuelas y templos."],
  ], // 5
  [
    [3,"¿Qué distancias corresponden a esquina y hospital?","5 y 10 metros|10 y 5 metros|2 y 10 metros|5 y 50 metros","Dos distancias distintas."],
    [3,"¿En la esquina se estaciona a 10 metros?","No, a 5 metros|Si|No, a 2 metros|No, a 20 metros","Al revés: 5 en la esquina, más de 10 en escuelas."],
    [3,"¿Qué moto está mal estacionada?","A 8 metros de un hospital|A 6 metros de la ochava|A 12 metros de un templo|A 15 metros de una escuela","Junto a hospitales se exigen más de 10."],
  ], // 6
  [
    [1,"¿Está permitido estacionar en una rotonda?","No|Si|Del lado interno|De noche","No se puede detener ni estacionar."],
    [2,"¿Se puede parar un momento en una rotonda?","No|Si|Con balizas|En motocicleta","Prohibido en rotondas."],
    [3,"¿Qué está prohibido en una rotonda?","Detenerse y estacionar|Circular en moto|Circular con acompañante|Usar la luz de giro","Ley 24.449."],
  ], // 7
  [
    [3,"¿Los 5 metros se miden desde la prolongación de la ochava?","Si|No, desde el semáforo|No, desde la senda|No, desde el centro","Línea de edificación transversal."],
    [3,"¿Los 5 metros se cuentan desde el centro del cruce?","No|Si|En avenidas|En calles","Se cuentan desde la línea de edificación transversal."],
    [3,"¿Qué se prolonga para formar la línea de edificación transversal?","La ochava|El cordón|La senda peatonal|La línea de frenado","Referencia para los 5 metros."],
  ], // 8
];

V.vias = [
  [
    [2,"¿La semiautopista tiene cruces a nivel?","Si|No|Solo de noche|Solo puentes","Esa es la diferencia con la autopista."],
    [2,"¿Qué diferencia a una semiautopista de una autopista?","Tiene cruces a nivel|Tiene un solo carril|No admite motos|Es de ripio","Cruces a nivel."],
    [3,"¿Qué vía rápida tiene cruces a nivel?","La semiautopista|La autopista|La calle|La ciclovía","La autopista no tiene cruces a nivel."],
  ], // 0
  [
    [2,"¿Al entrar a una semiautopista tienen prioridad los que circulan?","Si|No|Si vienen por la derecha|Solo camiones","Se les cede el paso."],
    [2,"¿Quién debe ceder al ingresar a una semiautopista?","El que ingresa|El que circula|El más grande|Ninguno","Ya circula: tiene prioridad."],
    [3,"¿El que ingresa a la semiautopista por la derecha tiene prioridad?","No|Si|En motocicleta|Si va rápido","Al ingresar se cede el paso."],
  ], // 1
  [
    [2,"¿El carril de ingreso a la autopista es el de aceleración?","Si|No, la banquina|No, el exclusivo|No, el izquierdo","Carril de aceleración."],
    [3,"¿Se usa la banquina para incorporarse a la autopista?","No|Si|De noche|En motocicleta","Se usa el carril de aceleración; la banquina es para emergencias."],
    [3,"¿Para qué sirve el carril de aceleración?","Para incorporarse a la autopista|Para adelantar|Para detenerse|Para motos","Es el de ingreso."],
  ], // 2
  [
    [1,"¿La banquina es solo para emergencias?","Si|No|Para motos no|Solo de noche","Zona auxiliar."],
    [2,"¿Puede una moto avanzar por la banquina en un embotellamiento?","No|Si|Despacio|Con balizas","No es un carril de circulación."],
    [3,"¿Qué justifica usar la banquina?","Una pinchadura|Adelantar|Contestar un mensaje|Estirar las piernas","Extrema necesidad."],
  ], // 3
  [
    [2,"¿El carril izquierdo es para la mayor velocidad?","Si|No, para lentos|No, para detenerse|No, para camiones","Los lentos van a la derecha."],
    [3,"¿El vehículo lento debe ir por el carril izquierdo extremo?","No|Si|De noche|En motocicleta","Ese carril es para máxima velocidad."],
    [3,"A velocidad moderada, ¿qué carril no se debe ocupar?","El izquierdo extremo|El derecho|El del medio|El de aceleración al ingresar","Izquierdo = máxima velocidad."],
  ], // 4
  [
    [2,"¿La tracción a sangre puede circular por autopista?","No|Si|De día|Por la derecha","Igual que peatones."],
    [2,"¿Cuál puede circular por una autopista?","Una moto a 90 km/h|Un carro a caballo|Un peatón|Un vehículo que no supera 40 km/h","Los otros tres están prohibidos."],
    [3,"¿Cuál tiene prohibido circular por autopista?","Carro a caballo|Camión con acoplado|Colectivo|Moto con acompañante","Tracción a sangre."],
  ], // 5
  [
    [1,"¿Puede un peatón caminar por la banquina de una autopista?","No|Si|De frente al tránsito|De noche","Tienen prohibido circular."],
    [2,"¿Se puede cruzar a pie una autopista?","No|Si|Si no vienen autos|De día","Peatones prohibidos."],
    [3,"¿En qué vía está prohibido circular como peatón?","Autopista|Ruta|Avenida|Calle","En zona rural puede ir por el costado de la banquina."],
  ], // 6
  [
    [2,"¿Está permitido circular con balizas en la niebla?","No|Si|En ruta|En motocicleta","Confunden a los demás."],
    [3,"¿Las balizas ayudan al circular en niebla?","No, confunden|Si|De día|En autopista","Pueden confundir: no se usan circulando."],
    [3,"¿Qué luces no corresponden al circular con niebla?","Las balizas|Las bajas|Las rompenieblas|Las de posición","Balizas circulando: no."],
  ], // 7
  [
    [2,"¿Conviene alejarse lo más posible de los carriles al detenerse?","Si|No|Solo de noche|Solo con niebla","Y de la banquina."],
    [3,"¿Con niebla es seguro detenerse pegado a la banquina?","No|Si|Con balizas|Con luces altas","Nunca detenerse en la banquina."],
    [3,"Si se rompe la moto en ruta, ¿dónde conviene dejarla?","Lejos de los carriles y la banquina|Pegada al carril|En el carril derecho|A la salida de una curva","Cuanto más lejos del tránsito, mejor."],
  ], // 8
];

})(window.VARIANTES = window.VARIANTES || {});
