// Variantes: clima, frenado y señalización. Formato explicado en variantes1.js.
(function (V) {
V.clima = [
  [
    [1,"¿Qué es el acuaplaning?","El deslizamiento sobre una película de agua|El empañado del casco|El bloqueo de las ruedas|El encandilamiento","O hidroplaneo."],
    [2,"¿Cuál es otro nombre del acuaplaning?","Hidroplaneo|Derrape|Encandilamiento|Efecto túnel","El agua no se despeja."],
    [3,"¿Una motocicleta puede sufrir acuaplaning?","Si|No|Solo con acompañante|Solo a baja velocidad","Es un fenómeno del neumático sobre agua."],
  ], // 0
  [
    [2,"¿Con lluvia y a alta velocidad el neumático deja de despejar el agua?","Si|No|Solo si es nuevo|Solo en autopista","Y aparece el acuaplaning."],
    [3,"¿El acuaplaning se produce circulando muy despacio?","No|Si|Solo en moto|Solo de noche","Aparece al aumentar la velocidad."],
    [3,"¿Qué función cumple el dibujo del neumático con lluvia?","Despejar el agua|Enfriar los frenos|Amortiguar pozos|Reducir el consumo","Sin eso, la rueda patina sobre el agua."],
  ], // 1
  [
    [1,"¿La cuneta se cruza en forma perpendicular?","Si|No, en diagonal|No, acelerando|No, en zig-zag","Sin desviar la marcha."],
    [2,"¿Cuál es la forma correcta de pasar una cuneta?","Derecho y despacio|En diagonal|Acelerando|Frenando encima","Perpendicular y suave."],
    [3,"¿Conviene cruzar la cuneta en diagonal?","No|Si|En motocicleta|Con lluvia","Se cruza perpendicular, sin desviar la marcha."],
  ], // 2
  [
    [1,"¿En la curva se acelera al salir?","Si|No, al entrar|No, en el medio|No se acelera","La velocidad se regula antes."],
    [2,"¿Qué se debe hacer al tomar una curva cerrada?","Reducir antes y acelerar al salir|Acelerar al entrar|Frenar en el medio|Abrirse al carril contrario","Entrar ya reducido."],
    [3,"¿Se debe frenar en plena curva?","No|Si|A fondo|Solo con el delantero","Así la enseña la guía."],
  ], // 3
  [
    [2,"¿Se acelera al salir de la curva?","Si|No, al entrar|No, en el medio|No, nunca","A la salida."],
    [3,"¿Se debe acelerar a fondo al entrar en una curva?","No|Si|En ruta|En motocicleta","Se acelera al salir."],
    [3,"¿Dónde se acelera en una curva?","A la salida|A la entrada|En el punto más cerrado|Antes de llegar","Se acelera al salir de la curva."],
  ], // 4
  [
    [3,"¿Las V invertidas indican zona de niebla?","Si|No, escuela|No, cruce ferroviario|No, peaje","Zonas de niebla."],
    [3,"¿Qué indican las V invertidas pintadas en la ruta?","Zona de niebla|Cruce ferroviario|Lugar de un accidente|Carril de aceleración","V = niebla."],
    [3,"¿Con qué se señaliza la niebla en el pavimento?","V invertidas|Cruz de San Andrés|Estrella amarilla|Isletas","Cada símbolo tiene su uso."],
  ], // 5
  [
    [2,"¿Con una V visible la máxima es 40 km/h?","Si|No, 60|No, 20|No, 80","Una V: 40."],
    [3,"¿Con una sola V visible se puede circular a 60 km/h?","No|Si|En autopista|De día","Con una V el máximo es 40."],
    [3,"¿Una sola V en niebla a qué velocidad obliga?","40 km/h|120 km/h|60 km/h|65 km/h","La niebla manda sobre la máxima de la vía."],
  ], // 6
  [
    [2,"¿Con dos V visibles la máxima es 60 km/h?","Si|No, 40|No, 80|No, 100","Dos V: 60."],
    [3,"¿Dos V en niebla a qué velocidad máxima corresponden?","60 km/h|40 km/h|80 km/h|120 km/h","Dos V: 60."],
    [3,"¿Cuáles son las máximas con una y dos V?","40 y 60 km/h|60 y 40 km/h|60 y 80 km/h|20 y 40 km/h","Menos V, menos velocidad."],
  ], // 7
  [
    [2,"¿Conviene detenerse dentro de un banco de niebla?","No|Si|En el carril|Con balizas","Disminuir la velocidad y no detenerse."],
    [2,"¿Cómo se circula en niebla?","Despacio, con luces medias y sin detenerse|Detenido en el carril|Con balizas|Con luz alta","No detenerse."],
    [3,"¿Qué no se debe hacer en un banco de niebla?","Detenerse|Reducir la velocidad|Usar luces bajas|Circular con precaución","Detenerse provoca choques."],
  ], // 8
  [
    [1,"¿Con niebla se debe usar luz alta?","No|Si|De noche|En ruta","Se recomiendan bajas o rompenieblas."],
    [2,"¿Cuál es la luz correcta con niebla densa?","Baja o rompenieblas|Alta|Balizas|Solo posición","Bajas o rompenieblas."],
    [3,"¿Las luces rompenieblas se recomiendan con niebla?","Si|No|Solo en autos|Están prohibidas","Ambas cosas figuran en la guía."],
  ], // 9
  [
    [2,"¿De noche los objetos se ven menos contrastados?","Si|No|Solo en ruta|Solo con lluvia","Menos contraste."],
    [2,"¿Cuál es el principal riesgo de conducir de noche?","La menor visibilidad|El menor agarre|El cambio de prioridades|El calentamiento del motor","Se distingue peor."],
    [3,"¿Cuál es la conducción más peligrosa?","La nocturna|La urbana de día|La de autopista de día|La de fin de semana","La nocturna."],
  ], // 10
  [
    [1,"¿Ante un encandilamiento se baja la velocidad?","Si|No, se acelera|No, se pone luz alta|No se hace nada","Lo aconsejable."],
    [2,"¿Se debe responder con luz alta a quien encandila?","No|Si|En ruta|En motocicleta","No mirar la luz de frente."],
    [3,"Ante luces altas de frente, ¿qué es lo correcto?","No mirarlas y reducir la velocidad|Mirar fijo|Frenar en seco|Poner balizas","Encandilar al otro suma peligro."],
  ], // 11
];

V.frenado = [
  [
    [2,"¿La distancia de frenado empieza cuando se decide frenar?","Si|No, al tocar el freno|No, al bloquear la rueda|No, al detenerse","Incluye la reacción."],
    [3,"¿La distancia de frenado es solo la marca de la goma?","No|Si|En seco|En mojado","Se cuenta desde que se decide frenar."],
    [3,"¿Cómo se llama la distancia desde que decidimos frenar hasta detenernos?","Distancia de frenado|Distancia de seguridad|Distancia de sobrepaso|Distancia de estacionamiento","Cuenta desde la decisión, no desde la marca."],
  ], // 0
  [
    [2,"¿A 60 km/h en seco se frena en 36 metros?","Si|No, 54|No, 26|No, 60","36 m."],
    [3,"¿Cuántos metros se necesitan para frenar a 60 km/h en seco?","36 mts.|54 mts.|26 mts.|60 mts.","36 m seco."],
    [3,"¿Se puede frenar en 30 metros yendo a 60 km/h en seco?","No, se necesitan 36 metros|Si|No, se necesitan 60|No, se necesitan 98","Faltan 6 metros."],
  ], // 1
  [
    [2,"¿A 80 km/h en seco se frena en 60 metros?","Si|No, 80|No, 98|No, 48","60 m."],
    [3,"¿Cuántos metros se necesitan para frenar a 80 km/h en seco?","60 mts.|80 mts.|48 mts.|98 mts.","60 m seco."],
    [3,"¿Cuántos metros más se necesitan a 80 que a 60 km/h en seco?","24 mts.|20 mts.|36 mts.|44 mts.","60 − 36 = 24."],
  ], // 2
  [
    [3,"¿A 100 km/h en seco se frena en 100 metros?","No, en 140|Si|No, en 188|No, en 98","Son 140 metros."],
    [3,"¿Cuántos metros se necesitan para frenar a 100 km/h en seco?","140 mts.|100 mts.|120 mts.|201 mts.","140 m."],
    [3,"¿Se puede frenar en 130 metros yendo a 100 km/h en seco?","No, se necesitan 140|Si|No, se necesitan 188|No, se necesitan 201","Faltan 10 metros."],
  ], // 3
  [
    [3,"¿A 120 km/h en seco se frena en 188 metros?","Si|No, 140|No, 201|No, 279","188 m."],
    [3,"¿A 120 km/h en seco alcanzan 140 metros?","No, se necesitan 188|Si|No, se necesitan 201|No, se necesitan 279","140 es a 100 km/h; a 120 son 188."],
    [3,"¿Cuántos metros más se necesitan a 120 que a 100 km/h en seco?","48 mts.|20 mts.|40 mts.|61 mts.","188 − 140 = 48."],
  ], // 4
  [
    [2,"¿A 60 km/h en mojado se frena en 54 metros?","Si|No, 36|No, 60|No, 98","54 m."],
    [3,"¿Cuántos metros se necesitan a 60 km/h con lluvia?","54 mts.|36 mts.|60 mts.|45 mts.","54 m húmedo."],
    [3,"A 60 km/h, ¿cuántos metros más se necesitan en mojado que en seco?","18 mts.|36 mts.|38 mts.|12 mts.","54 − 36 = 18."],
  ], // 5
  [
    [2,"¿A 80 km/h en mojado se frena en 98 metros?","Si|No, 60|No, 140|No, 80","98 m."],
    [3,"¿Cuántos metros se necesitan a 80 km/h en pavimento húmedo?","98 mts.|60 mts.|140 mts.|88 mts.","98 m."],
    [3,"¿Se puede frenar en 90 metros yendo a 80 km/h en mojado?","No, se necesitan 98|Si|No, se necesitan 140|No, se necesitan 188","Faltan 8 metros."],
  ], // 6
  [
    [3,"¿A 100 km/h en mojado se frena en 201 metros?","Si|No, 140|No, 188|No, 279","201 m."],
    [3,"¿A 100 km/h en mojado alcanzan 140 metros?","No, se necesitan 201|Si|No, se necesitan 188|No, se necesitan 279","140 es en seco; mojado son 201."],
    [3,"¿Cuál de estas situaciones necesita más distancia de frenado?","100 km/h en mojado|120 km/h en seco|80 km/h en mojado|100 km/h en seco","201 > 188 > 140 > 98."],
  ], // 7
  [
    [3,"¿A 120 km/h en mojado se frena en 279 metros?","Si|No, 188|No, 201|No, 254","279 m."],
    [3,"¿Cuántos metros se necesitan a 120 km/h bajo lluvia?","279 mts.|188 mts.|201 mts.|254 mts.","279 m."],
    [3,"A 120 km/h, ¿cuántos metros más se necesitan en mojado que en seco?","91 mts.|61 mts.|38 mts.|139 mts.","279 − 188 = 91."],
  ], // 8
  [
    [3,"¿A qué velocidad la distancia de frenado en seco es de 36 metros?","60 km/h|80 km/h|40 km/h|100 km/h","36 m = 60 km/h."],
    [3,"¿A qué velocidad la distancia de frenado en seco es de 60 metros?","80 km/h|60 km/h|100 km/h|50 km/h","60 m en seco = 80 km/h."],
    [3,"¿A qué velocidad la distancia de frenado en mojado es de 98 metros?","80 km/h|60 km/h|100 km/h|120 km/h","98 m en mojado es 80 km/h; en seco, a 80 km/h, son 60 m."],
  ], // 9
  [
    [3,"¿A 80 km/h se frena en 60 m en seco y 98 m en mojado?","Si|No, 36 y 54|No, 80 y 100|No, 140 y 201","98 − 60."],
    [3,"A 100 km/h, ¿cuántos metros más se necesitan en mojado que en seco?","61 mts.|38 mts.|40 mts.|91 mts.","201 − 140 = 61."],
    [3,"¿Cuáles son las distancias a 100 km/h en seco y mojado?","140 y 201 mts.|100 y 140 mts.|188 y 279 mts.|60 y 98 mts.","Diferencias: 18 (60), 38 (80), 61 (100), 91 (120)."],
  ], // 10
  [
    [1,"¿La distancia mínima con el vehículo de adelante es de 2 segundos?","Si|No, 1 segundo|No, 5 segundos|No, 10 segundos","Distancia mínima."],
    [2,"¿Alcanza con 1 segundo de distancia con el vehículo de adelante?","No, 2 como mínimo|Si|En motocicleta|En ciudad","Mínimo 2 segundos."],
    [3,"¿Cuál es la separación mínima, en tiempo, para una motocicleta?","2 segundos|1 segundo|10 segundos|No hay mínimo","Vale para todos."],
  ], // 11
  [
    [2,"¿A 40 km/h se recorren unos 11 metros por segundo?","Si|No, 4|No, 22|No, 40","11 m/s."],
    [3,"¿Cuántos metros avanza en 1 segundo a 40 km/h?","11 mts.|1 mt.|4 mts.|40 mts.","40 km/h ≈ 11 m/s."],
    [3,"¿Cuántos metros avanza en 2 segundos a 40 km/h?","22 mts.|11 mts.|8 mts.|80 mts.","11 × 2."],
  ], // 12
  [
    [3,"¿Dos segundos a 40 km/h equivalen a 22 metros?","Si|No, 11|No, 40|No, 80","22 m."],
    [3,"¿Qué distancia se debe dejar a 40 km/h con el vehículo de adelante?","22 mts.|11 mts.|40 mts.|5 mts.","11 m/s × 2."],
    [3,"¿A 40 km/h alcanza con 11 metros de distancia?","No, se necesitan 22|Si|No, se necesitan 40|No, se necesitan 80","Faltan otros 11 metros."],
  ], // 13
  [
    [2,"¿Se frena suave al comienzo y aumentando la fuerza?","Si|No, al revés|No, a fondo|No, a golpes","Progresiva."],
    [2,"¿Cuál es la forma correcta de frenar normalmente?","En forma progresiva|De golpe|A fondo desde el inicio|A golpes cortos","Progresivo."],
    [3,"¿Se debe frenar a fondo desde el primer instante?","No|Si|En seco|En motocicleta","Se empieza suave y se aumenta."],
  ], // 14
  [
    [2,"¿Se frena primero con el pedal y luego con el manillar?","Si|No, al revés|No, solo el pedal|No, solo el manillar","Pedal y después manillar."],
    [3,"¿Se debe apretar primero la maneta del manillar?","No, primero el pedal|Si|Solo ese freno|Solo en mojado","Es al revés."],
    [3,"¿Cuál es el orden de los frenos en una detención normal?","Pedal y después manillar|Manillar y después pedal|Solo pedal|Solo manillar","Orden y progresividad."],
  ], // 15
  [
    [1,"¿En mojado se frena en menos metros que en seco?","No|Si|Es igual|En motocicleta","Se necesita más distancia."],
    [2,"¿Qué se debe hacer con la distancia de seguimiento cuando llueve?","Aumentarla|Reducirla|Mantenerla|No importa","La frenada se alarga."],
    [3,"¿Dónde se necesita más distancia para frenar?","En mojado|En seco|Es igual|Depende del color del piso","Siempre más en mojado."],
  ], // 16
  [
    [3,"¿Al duplicar la velocidad se duplica exactamente la distancia de frenado?","No, aumenta mucho más|Si|Aumenta menos|No cambia","Crece mucho más: de 36 m a 188 m entre 60 y 120."],
    [3,"¿Cuáles son las distancias de frenado en seco a 60 y 120 km/h?","36 y 188 mts.|36 y 72 mts.|60 y 120 mts.|54 y 279 mts.","Más de cinco veces."],
    [3,"¿Cuáles son las distancias de frenado en mojado a 60 y 120 km/h?","54 y 279 mts.|54 y 108 mts.|36 y 188 mts.|98 y 201 mts.","54 m y 279 m."],
  ], // 17
  [
    [2,"¿Cómo se frena más eficientemente ante una emergencia?","Freno y embrague al mismo tiempo|Primero el embrague y luego el freno|Primero el freno y luego el embrague|Solo con el embrague","En una frenada de emergencia se accionan freno y embrague al mismo tiempo."],
    [2,"En una frenada brusca, ¿se deben accionar freno y embrague a la vez?","Si|No, primero el embrague|No, primero el freno|No se usa el embrague","En una frenada de emergencia se accionan freno y embrague al mismo tiempo."],
    [3,"Para evitar un choque frenando de golpe, ¿primero se aprieta el embrague?","No, freno y embrague juntos|Si|Solo se usa el embrague|No se usa ningún freno","En una frenada de emergencia se accionan freno y embrague al mismo tiempo."],
  ], // 18
];

V.senalizacion = [
  [
    [1,"¿La estrella amarilla señala un siniestro con víctimas fatales?","Si|No, una escuela|No, un hospital|No, una obra","Estrellas amarillas."],
    [2,"¿Qué señal recuerda una víctima fatal de tránsito?","La estrella amarilla|La Cruz de San Andrés|La V invertida|El rombo naranja","Llama a manejar con precaución."],
    [3,"¿La estrella amarilla obliga a detenerse?","No|Si|De noche|En cruces","Es un recordatorio de las víctimas y un llamado de atención."],
  ], // 0
  [
    [3,"¿La Memoria es una de las puntas de la estrella amarilla?","Si|No|Solo en rutas|Solo en CABA","Memoria, Prevención, Ley, Justicia y Educación."],
    [3,"¿Cuál corresponde a una punta de la estrella amarilla?","Justicia|Velocidad|Libertad|Trabajo","Memoria, Prevención, Ley, Justicia y Educación."],
    [3,"¿Cuál no es una punta de la estrella amarilla?","Solidaridad|Memoria|Prevención|Educación","Las otras dos son Ley y Justicia."],
  ], // 1
  [
    [2,"¿Las isletas orientan la circulación?","Si|No, son para estacionar|No, son peatonales|No, son para motos","Pintadas en el pavimento."],
    [2,"¿Cómo se llaman las zonas pintadas con líneas oblicuas?","Isletas|Sendas peatonales|Carriles exclusivos|Banquinas","Isleta."],
    [3,"¿Para qué sirven las isletas?","Para orientar la circulación|Para esperar el verde|Para cruzar a pie|Para estacionar","Canalizan el tránsito."],
  ], // 2
  [
    [2,"¿Las motos pueden circular sobre las isletas?","No|Si|Si no hay autos|Para doblar","Nadie puede transitar sobre ellas."],
    [2,"¿Puede un peatón caminar sobre una isleta?","No|Si|Para acortar|De día","Ni peatones ni vehículos."],
    [3,"¿Se puede pisar una isleta para tomar el carril de giro?","No|Si|Con luz de giro|En motocicleta","Sin excepciones."],
  ], // 3
  [
    [1,"¿La Cruz de San Andrés indica un cruce ferroviario?","Si|No, un hospital|No, un puesto sanitario|No, una escuela","Una o más vías."],
    [2,"¿Cómo se llama la señal en forma de X de los pasos a nivel?","Cruz de San Andrés|Cruz roja|Encrucijada|Contramano","Cruz de San Andrés."],
    [3,"¿La Cruz de San Andrés se usa solo con una vía?","No|Si|Solo en rutas|Solo en ciudad","Identifica el cruce de una o más vías."],
  ], // 4
  [
    [1,"¿Los rombos amarillos son señales preventivas?","Si|No, son reglamentarias|No, son informativas|No, son de obra","Advierten."],
    [2,"¿Qué tipo de señal es un rombo amarillo?","Preventiva|Reglamentaria|Informativa|Transitoria","Rombo amarillo = prevención."],
    [3,"¿Qué señales advierten un peligro en el camino?","Las preventivas|Las reglamentarias|Las informativas|Las de servicios","Advertencia frente a obligación."],
  ], // 5
  [
    [2,"¿El círculo con borde rojo es una señal reglamentaria?","Si|No, preventiva|No, informativa|No, transitoria","Prohibición o restricción."],
    [2,"¿Cómo son normalmente las señales de prohibición?","Círculo con borde rojo|Rombo amarillo|Rectángulo verde|Rombo naranja","Reglamentarias."],
    [3,"¿Las señales reglamentarias son obligatorias?","Si|No|Solo de día|Solo en rutas","Son de cumplimiento obligatorio."],
  ], // 6
  [
    [2,"¿El naranja identifica la señalización de obras?","Si|No, el azul|No, el verde|No, el marrón","Temporal."],
    [2,"¿Qué anuncia un rombo naranja?","Obras o situación transitoria|Atractivo turístico|Hospital|Autopista","Naranja = obra."],
    [3,"¿En qué se diferencia una señal naranja de una amarilla?","La naranja es transitoria|La amarilla es transitoria|La naranja es informativa|No hay diferencia","Color según la duración."],
  ], // 7
  [
    [1,"¿El PARE es un octógono rojo?","Si|No, es un triángulo|No, es un rombo|No, es un círculo","Inconfundible."],
    [2,"¿Cuántos lados tiene la señal de PARE?","Ocho|Tres|Cuatro|Seis","Sólo el PARE es octogonal."],
    [3,"¿Qué se debe hacer ante la señal octogonal?","Detenerse totalmente|Reducir y ceder|Tocar bocina|Detenerse solo si hay peatones","Es un PARE."],
  ], // 8
];

})(window.VARIANTES = window.VARIANTES || {});
