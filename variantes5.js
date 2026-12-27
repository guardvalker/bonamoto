// Variantes: clima, frenado y señalización. Formato explicado en variantes1.js.
(function (V) {
V.clima = [
  [ // 0 acuaplaning
    [1, "El acuaplaning es cuando la rueda se desliza sobre una película de agua.", true, "O hidroplaneo."],
    [2, "Vas en auto bajo la lluvia y de golpe la dirección se siente «flotando». ¿Qué está pasando?", "Hidroplaneo (acuaplaning)|Encandilamiento|Frenado progresivo|Falta de puesta a punto", "El agua no se despeja."],
    [4, "¿Puede sufrir acuaplaning un camión además de una moto?", "Sí: ocurre cuando los neumáticos no alcanzan a despejar el agua|No: sólo les pasa a las motos porque tienen dos ruedas|No: el peso del camión impide siempre que se deslice|Sólo si lleva acoplado y circula a menos de 55 km/h", "Es un fenómeno del neumático sobre agua."],
  ],
  [ // 1 por qué 55
    [2, "Por encima de unos 55 km/h con lluvia, el dibujo del neumático deja de despejar el agua.", true, "Y aparece el acuaplaning."],
    [3, "El acuaplaning aparece sobre todo cuando se circula muy despacio con lluvia.", false, "Aparece al aumentar la velocidad."],
    [4, "¿Cuál es el trabajo del dibujo del neumático que se pierde al ir rápido bajo lluvia?", "Despejar el agua|Enfriar los frenos|Alumbrar el camino|Amortiguar los pozos", "Sin eso, la rueda patina sobre el agua."],
  ],
  [ // 2 cuneta
    [1, "Una cuneta se cruza en forma perpendicular y suave.", true, "Sin desviar la marcha."],
    [2, "Llegás a una cuneta en una esquina. ¿Cómo la pasás con la moto?", "Derecho y suavemente|En diagonal para que no golpee|Acelerando fuerte|Frenando de golpe arriba", "Perpendicular y suave."],
    [4, "Para que la moto golpee menos, lo correcto es cruzar la cuneta en diagonal.", false, "Se cruza perpendicular, sin desviar la marcha."],
  ],
  [ // 3 curva
    [1, "En una curva no conviene frenar al entrar y se acelera al salir.", true, "La velocidad se regula antes."],
    [2, "Vas en moto y se acerca una curva cerrada. ¿Qué hacés?", "Llego despacio, la acompaño y acelero al salir|Entro rápido y freno en el medio|Acelero al entrar y freno al salir|Me abro al carril contrario", "Entrar ya reducido."],
    [4, "¿Cuál es la secuencia correcta en una curva?", "Entrar despacio sin frenar, acompañar y acelerar al salir|Frenar al entrar, frenar en el medio y acelerar|Acelerar al entrar, acompañar y frenar al salir|Entrar rápido, frenar fuerte y salir despacio", "Así la enseña la guía."],
  ],
  [ // 4 acelerar en curva
    [2, "En una curva se acelera al salir.", true, "A la salida."],
    [3, "Lo correcto es acelerar a fondo al entrar en la curva.", false, "Se acelera al salir."],
    [4, "Manejás un camión en una ruta con curvas. ¿En qué parte de cada curva acelerás?", "En la salida|En la entrada|Justo en el punto más cerrado|Antes de verla", "Vale para cualquier vehículo."],
  ],
  [ // 5 V invertida
    [3, "Las V invertidas señalan una zona de niebla.", true, "Zonas de niebla."],
    [3, "Ves V invertidas pintadas en la ruta. ¿Qué indican?", "Zona de niebla|Cruce ferroviario|Lugar de un accidente fatal|Carril de aceleración", "V = niebla."],
    [4, "¿Cuál de estas marcas corresponde a niebla (y no a otra cosa)?", "La V invertida|La Cruz de San Andrés|La estrella amarilla|Las líneas oblicuas de una isleta", "Cada símbolo tiene su uso."],
  ],
  [ // 6 una V
    [2, "Si ves una sola V en zona de niebla, no superás 40 km/h.", true, "Una V: 40."],
    [3, "Con una sola V visible podés ir a 60 km/h.", false, "Con una V el máximo es 40."],
    [4, "Manejás un auto con niebla y sólo alcanzás a ver una V, en una vía donde la máxima es 120. ¿Tu máximo?", "40 km/h|120 km/h|60 km/h|65 km/h", "La niebla manda sobre la máxima de la vía."],
  ],
  [ // 7 dos V
    [2, "Si se ven dos V, el máximo es 60 km/h.", true, "Dos V: 60."],
    [3, "Con dos V visibles, ¿a cuánto podés ir como máximo en moto?", "60 km/h|40 km/h|80 km/h|120 km/h", "Dos V: 60."],
    [4, "La niebla se cierra y pasás de ver dos V a ver una. ¿Cómo cambia tu máximo?", "De 60 a 40 km/h|De 40 a 60 km/h|De 80 a 60 km/h|No cambia", "Menos V, menos velocidad."],
  ],
  [ // 8 banco de niebla
    [2, "Ante un banco de niebla en semiautopista conviene detenerse.", false, "Disminuir la velocidad y no detenerse."],
    [2, "Vas en camión y entrás en niebla en una semiautopista. ¿Qué hacés?", "Bajo la velocidad, pongo luces medias y sigo sin detenerme|Freno y espero en mi carril|Pongo balizas y sigo igual|Pongo luz alta", "No detenerse."],
    [4, "¿Cuál de estas acciones es un ERROR dentro de un banco de niebla?", "Detenerse|Bajar la velocidad|Usar luces bajas o rompenieblas|Seguir avanzando con precaución", "Detenerse provoca choques."],
  ],
  [ // 9 luces niebla
    [1, "Con niebla conviene usar luz alta para ver más lejos.", false, "Se recomiendan bajas o rompenieblas."],
    [2, "Hay niebla densa de noche y vas en auto. ¿Qué encendés?", "Luces bajas o rompenieblas|Luces altas|Balizas mientras circulo|Sólo las de posición", "Bajas o rompenieblas."],
    [4, "Las rompenieblas son el único agregado luminoso permitido y además se recomiendan con niebla.", true, "Ambas cosas figuran en la guía."],
  ],
  [ // 10 noche
    [2, "La conducción nocturna es la más peligrosa porque los objetos se ven menos contrastados.", true, "Menos contraste."],
    [2, "¿Qué hace más riesgoso manejar un auto de noche?", "Que todo se ve con menos contraste|Que los neumáticos agarran menos|Que rigen otras prioridades|Que las señales pierden validez", "Se distingue peor."],
    [4, "Según la guía, ¿cuál es la conducción más peligrosa?", "La nocturna|La urbana de día|La de autopista de día|La de fin de semana", "La nocturna."],
  ],
  [ // 11 encandilamiento
    [1, "Si te encandilan, desviás la vista y bajás la velocidad.", true, "Lo aconsejable."],
    [2, "De noche en ruta, un camión de frente te encandila. Vas en moto. ¿Qué hacés?", "Desvío la vista y reduzco|Le respondo con luz alta|Miro fijo sus faros|Acelero para pasarlo pronto", "No mirar la luz de frente."],
    [4, "Un auto de frente no baja las luces. ¿Cuál es la respuesta correcta?", "Desviar la vista y bajar la velocidad|Encender mi luz alta para que aprenda|Frenar en seco en el carril|Poner balizas y seguir igual", "Encandilar al otro suma peligro."],
  ],
];

V.frenado = [
  [ // 0 definición
    [2, "La distancia de frenado va desde que decidís frenar hasta que te detenés.", true, "Incluye la reacción."],
    [3, "La distancia de frenado empieza a contarse recién cuando los frenos tocan el disco.", false, "Se cuenta desde que se decide frenar."],
    [4, "Un peatón aparece, decidís frenar y el auto se detiene 30 metros después; las marcas en el piso miden 18. ¿Cuál es la distancia de frenado?", "30 metros|18 metros|12 metros|48 metros", "Cuenta desde la decisión, no desde la marca."],
  ],
  [ // 1 60 seco
    [2, "A 60 km/h en seco se necesitan 36 metros para frenar.", true, "36 m."],
    [3, "Vas en auto a 60 por una avenida seca. ¿Distancia de frenado?", "36 metros|54 metros|26 metros|60 metros", "36 m seco."],
    [4, "Una moto a 60 km/h en seco ve un obstáculo a 30 metros. Según la tabla de la guía, ¿alcanza a frenar?", "No, necesita 36 metros|Sí, le sobran 6 metros|Sí, necesita 18 metros|Sí, justo 30 metros", "Faltan 6 metros."],
  ],
  [ // 2 80 seco
    [2, "A 80 km/h en seco la distancia de frenado es de 60 metros.", true, "60 m."],
    [3, "Manejás a 80 km/h en ruta seca. ¿Cuántos metros necesitás para frenar?", "60 metros|80 metros|48 metros|98 metros", "60 m seco."],
    [4, "¿Cuántos metros más necesita un auto para frenar en seco a 80 que a 60 km/h?", "24 metros|20 metros|36 metros|44 metros", "60 − 36 = 24."],
  ],
  [ // 3 100 seco
    [3, "A 100 km/h en seco se necesitan 100 metros para frenar.", false, "Son 140 metros."],
    [3, "Un auto frena en seco desde 100 km/h. ¿Qué distancia recorre?", "140 metros|100 metros|120 metros|201 metros", "140 m."],
    [4, "A 100 km/h en seco ves un corte a 130 metros. ¿Alcanzás a detenerte según la guía?", "No, se necesitan 140 metros|Sí, se necesitan 100 metros|Sí, se necesitan 60 metros|Sí, justo 130 metros", "Faltan 10 metros."],
  ],
  [ // 4 120 seco
    [3, "A 120 km/h en seco la distancia de frenado es de 188 metros.", true, "188 m."],
    [3, "A 120 km/h en seco alcanzan 140 metros para frenar.", false, "140 es a 100 km/h; a 120 son 188."],
    [4, "¿Cuántos metros más se necesitan en seco a 120 que a 100 km/h?", "48 metros|20 metros|40 metros|61 metros", "188 − 140 = 48."],
  ],
  [ // 5 60 húmedo
    [2, "A 60 km/h con piso mojado se necesitan 54 metros.", true, "54 m."],
    [3, "Llueve y vas a 60 km/h en auto. ¿Distancia de frenado?", "54 metros|36 metros|60 metros|45 metros", "54 m húmedo."],
    [4, "A 60 km/h, ¿cuántos metros más necesitás en mojado que en seco?", "18 metros|36 metros|38 metros|12 metros", "54 − 36 = 18."],
  ],
  [ // 6 80 húmedo
    [2, "A 80 km/h en mojado se necesitan 98 metros.", true, "98 m."],
    [3, "Un camión va a 80 km/h por una ruta mojada. Según la tabla de la guía, ¿cuánto necesita para frenar?", "98 metros|60 metros|140 metros|88 metros", "98 m."],
    [4, "A 80 km/h en mojado ves un animal a 90 metros. ¿Alcanzás a frenar?", "No, se necesitan 98 metros|Sí, se necesitan 60|Sí, se necesitan 80|Sí, se necesitan 54", "Faltan 8 metros."],
  ],
  [ // 7 100 húmedo
    [3, "A 100 km/h en mojado la distancia de frenado es de 201 metros.", true, "201 m."],
    [3, "Con pavimento húmedo a 100 km/h alcanzan 140 metros para frenar.", false, "140 es en seco; mojado son 201."],
    [4, "¿Qué situación necesita MÁS metros para frenar?", "100 km/h en mojado|120 km/h en seco|80 km/h en mojado|100 km/h en seco", "201 > 188 > 140 > 98."],
  ],
  [ // 8 120 húmedo
    [3, "A 120 km/h en mojado se necesitan 279 metros.", true, "279 m."],
    [3, "Un auto va a 120 km/h bajo lluvia. ¿Cuánto necesita para frenar?", "279 metros|188 metros|201 metros|254 metros", "279 m."],
    [4, "A 120 km/h, ¿cuántos metros más se necesitan en mojado que en seco?", "91 metros|61 metros|38 metros|139 metros", "279 − 188 = 91."],
  ],
  [ // 9 inversa 140
    [3, "Una distancia de frenado en seco de 36 metros corresponde a 60 km/h.", true, "36 m = 60 km/h."],
    [3, "Una moto frena en seco y necesita 60 metros. ¿A qué velocidad iba?", "80 km/h|60 km/h|100 km/h|50 km/h", "60 m en seco = 80 km/h."],
    [4, "Con ruta mojada un auto necesitó 98 metros para frenar; una moto que iba a la misma velocidad frenó en seco. Según la tabla, ¿cuántos metros necesitó la moto?", "60 metros|98 metros|36 metros|140 metros", "98 m en mojado es 80 km/h; en seco, a 80 km/h, son 60 m."],
  ],
  [ // 10 diferencia 80
    [3, "A 80 km/h la diferencia entre frenar en mojado y en seco es de 38 metros.", true, "98 − 60."],
    [3, "A 100 km/h, ¿cuántos metros más necesitás en mojado que en seco?", "61 metros|38 metros|40 metros|91 metros", "201 − 140 = 61."],
    [4, "¿A qué velocidad el piso mojado agrega 61 metros a la frenada?", "100 km/h|80 km/h|120 km/h|60 km/h", "Diferencias: 18 (60), 38 (80), 61 (100), 91 (120)."],
  ],
  [ // 11 2 segundos
    [1, "Hay que seguir al vehículo de adelante a 2 segundos como mínimo.", true, "Distancia mínima."],
    [2, "Vas en auto detrás de un camión y pasás por un poste 1 segundo después que él. ¿Vas a buena distancia?", "No, el mínimo son 2 segundos|Sí, con 1 segundo alcanza|Sí, porque el auto frena mejor|No, deben ser 10 segundos", "Mínimo 2 segundos."],
    [4, "La separación mínima con el de adelante, medida en tiempo, ¿cambia si vas en moto en vez de auto?", "No: son al menos 2 segundos|Sí: en moto alcanza 1 segundo|Sí: en moto son 10 segundos|Sí: en moto no hay mínimo", "Vale para todos."],
  ],
  [ // 12 11 m/s
    [2, "A 40 km/h se recorren unos 11 metros por segundo.", true, "11 m/s."],
    [3, "Mirás el celular 1 segundo yendo a 40 km/h. ¿Cuántos metros avanzaste sin ver?", "11 metros|1 metro|4 metros|40 metros", "40 km/h ≈ 11 m/s."],
    [4, "A 40 km/h, te distraés 2 segundos. ¿Cuánto recorriste?", "22 metros|11 metros|8 metros|80 metros", "11 × 2."],
  ],
  [ // 13 22 m
    [3, "Dos segundos a 40 km/h equivalen a unos 22 metros.", true, "22 m."],
    [3, "Vas en camión a 40 km/h respetando los 2 segundos. ¿Qué distancia aproximada dejás?", "22 metros|11 metros|40 metros|5 metros", "11 m/s × 2."],
    [4, "A 40 km/h vas 11 metros detrás de una moto. ¿Cumplís la distancia mínima?", "No, equivale a 1 segundo y se necesitan 2|Sí, porque 11 metros equivalen a 2 segundos a esa velocidad|Sí, porque en la ciudad alcanza con 1 segundo de separación|No, porque a 40 km/h se necesitan 40 metros como mínimo", "Faltan otros 11 metros."],
  ],
  [ // 14 pedal progresivo
    [2, "La fuerza sobre el freno debe ser suave al comienzo e ir aumentando.", true, "Progresiva."],
    [2, "Vas a detenerte en un semáforo. ¿Cómo apretás el freno?", "Suave primero y aumentando al acercarme|De golpe al final|A fondo desde el principio|Fuerte primero y soltando", "Progresivo."],
    [4, "Frenar a fondo desde el primer instante es la forma correcta según la guía.", false, "Se empieza suave y se aumenta."],
  ],
  [ // 15 orden de freno
    [2, "Según la guía, en la moto se frena primero con el pedal y luego con el del manillar.", true, "Pedal y después manillar."],
    [3, "La guía indica apretar primero la maneta del manillar y recién después el pedal.", false, "Es al revés."],
    [4, "Vas en moto y tenés que detenerte. ¿Cuál es la secuencia que enseña la guía?", "Pedal de freno primero, freno del manillar después, suave y aumentando|Freno del manillar primero y pedal después, fuerte desde el inicio|Sólo el pedal de freno, a fondo y sin tocar el del manillar|Los dos frenos juntos, al máximo desde el primer instante", "Orden y progresividad."],
  ],
  [ // 16 húmedo mayor
    [1, "En mojado se frena en menos metros porque el agua enfría los neumáticos.", false, "Se necesita más distancia."],
    [2, "Empieza a llover. ¿Qué hacés con la distancia respecto del auto de adelante?", "La aumento|La reduzco para ver sus luces|La mantengo pegada|No importa si voy en moto", "La frenada se alarga."],
    [4, "A la misma velocidad, ¿dónde necesita un auto más distancia para frenar: en mojado o en seco?", "En mojado|En seco|Es igual|Depende sólo del color del pavimento", "Siempre más en mojado."],
  ],
  [ // 17 duplicar
    [3, "Al duplicar la velocidad, la distancia de frenado se duplica exactamente.", false, "Crece mucho más: de 36 m a 188 m entre 60 y 120."],
    [3, "A 60 km/h en seco frenás en 36 m. ¿Y a 120 km/h?", "188 metros|72 metros|108 metros|140 metros", "Más de cinco veces."],
    [4, "En mojado, de 60 a 120 km/h la distancia de frenado pasa de…", "54 a 279 metros|54 a 108 metros|36 a 188 metros|98 a 201 metros", "54 m y 279 m."],
  ],
];

V.senalizacion = [
  [ // 0 estrella
    [1, "La estrella amarilla señala un lugar donde hubo víctimas fatales en un siniestro vial.", true, "Estrellas amarillas."],
    [2, "Vas en auto y ves una estrella amarilla pintada en la calzada. ¿Qué significa?", "Allí murió al menos una persona en un siniestro vial|Hay un hospital cerca|Empieza una zona de niebla|Es una parada obligatoria", "Llama a manejar con precaución."],
    [4, "La estrella amarilla obliga a detenerse como un PARE.", false, "Es un recordatorio de las víctimas y un llamado de atención."],
  ],
  [ // 1 cinco puntas
    [3, "Una de las puntas de la estrella amarilla representa la Memoria.", true, "Memoria, Prevención, Ley, Justicia y Educación."],
    [3, "¿Cuál de estas palabras corresponde a una punta de la estrella amarilla?", "Justicia|Velocidad|Libertad|Trabajo", "Memoria, Prevención, Ley, Justicia y Educación."],
    [4, "¿Cuál de estas NO es una de las cinco puntas de la estrella amarilla?", "Solidaridad|Memoria|Prevención|Educación", "Las otras dos son Ley y Justicia."],
  ],
  [ // 2 isletas
    [2, "Las isletas son marcas con líneas oblicuas que orientan la circulación.", true, "Pintadas en el pavimento."],
    [2, "Ves en el pavimento una zona rayada en diagonal. ¿Qué es?", "Una isleta|Una senda peatonal|Un carril exclusivo|Una zona de estacionamiento de motos", "Isleta."],
    [4, "¿Para qué sirven las isletas?", "Para orientar la circulación; no se transita sobre ellas|Para que las motos esperen el verde|Para que crucen los peatones|Para estacionar brevemente", "Canalizan el tránsito."],
  ],
  [ // 3 quién circula por isletas
    [2, "Las motos pueden circular sobre las isletas si no hay autos.", false, "Nadie puede transitar sobre ellas."],
    [2, "¿Puede un peatón caminar sobre una isleta pintada?", "No|Sí, para acortar camino|Sí, si no vienen autos|Sí, es su lugar de cruce", "Ni peatones ni vehículos."],
    [4, "Un auto pisa la isleta para llegar antes al carril de giro. ¿Está permitido?", "No, no se transita sobre las isletas|Sí, con luz de giro|Sí, si es para doblar|Sí, las isletas sólo valen para camiones", "Sin excepciones."],
  ],
  [ // 4 San Andrés
    [1, "La Cruz de San Andrés identifica un cruce de vías férreas.", true, "Una o más vías."],
    [2, "Ves una señal en forma de cruz en X antes de unas vías. ¿Qué identifica?", "Un cruce ferroviario|Un puesto sanitario|Un cruce de rutas|Una zona escolar", "Cruz de San Andrés."],
    [4, "La Cruz de San Andrés sólo se usa cuando hay una única vía.", false, "Identifica el cruce de una o más vías."],
  ],
  [ // 5 rombo amarillo
    [1, "Las señales preventivas sobre la vía suelen ser rombos amarillos.", true, "Advierten."],
    [2, "Ves un rombo amarillo con una curva dibujada. ¿Qué tipo de señal es?", "Preventiva|Reglamentaria|Informativa de servicios|De obra transitoria", "Rombo amarillo = prevención."],
    [4, "¿Qué diferencia un rombo amarillo de un círculo con borde rojo?", "El rombo advierte; el círculo prohíbe o restringe|El rombo prohíbe; el círculo advierte|Los dos informan servicios|Ninguna, significan lo mismo", "Advertencia frente a obligación."],
  ],
  [ // 6 círculo rojo
    [2, "Un círculo con borde rojo es una señal reglamentaria.", true, "Prohibición o restricción."],
    [2, "¿Cómo se reconoce normalmente una señal de prohibición?", "Círculo con borde rojo|Rombo amarillo|Rectángulo verde|Rombo naranja", "Reglamentarias."],
    [4, "Las señales reglamentarias circulares son sólo una sugerencia.", false, "Son de cumplimiento obligatorio."],
  ],
  [ // 7 naranja
    [2, "El naranja identifica la señalización transitoria de obra.", true, "Temporal."],
    [2, "Ves un cartel en forma de rombo naranja en la ruta. ¿Qué anuncia?", "Obras o una situación transitoria|Un atractivo turístico|Un hospital|Una autopista", "Naranja = obra."],
    [4, "Una señal amarilla y una naranja, ¿en qué se diferencian?", "La naranja es transitoria (obras); la amarilla es prevención permanente|La amarilla es transitoria (obras); la naranja es prevención permanente|Las dos prohíben maniobras, pero la naranja sólo rige de noche|Las dos son informativas, pero la naranja anuncia servicios", "Color según la duración."],
  ],
  [ // 8 octógono
    [1, "El PARE es la señal con forma de octógono rojo.", true, "Inconfundible."],
    [2, "Desde atrás ves un cartel de ocho lados. ¿Qué señal es?", "PARE|Ceda el paso|Cruz de San Andrés|Velocidad máxima", "Sólo el PARE es octogonal."],
    [4, "¿Qué debe hacer un auto ante la señal octogonal?", "Detenerse totalmente y seguir sin peligro|Reducir y ceder si hace falta|Tocar bocina y pasar|Detenerse sólo si hay peatones", "Es un PARE."],
  ],
];
})((window.VARIANTES = window.VARIANTES || {}));
