// Variantes: velocidad, prioridad y semáforos. Formato explicado en variantes1.js.
(function (V) {
V.velocidad = [
  [ // 0 máx calle
    [1, "Vas en moto por una calle sin carteles. ¿Cuál es tu velocidad máxima?", "40 km/h|60 km/h|30 km/h|50 km/h", "Calles: máxima 40."],
    [2, "En una calle, una moto puede ir a 55 km/h si no hay tránsito.", false, "La máxima en calles es 40."],
    [4, "Vas en moto a 45 km/h por una calle sin carteles y delante va un auto a 38. ¿Quién excede la máxima?", "Sólo yo|Sólo el auto|Los dos|Ninguno", "El límite en calles es 40."],
  ],
  [ // 1 mín calle
    [2, "La velocidad mínima en calles es de 20 km/h.", true, "La mitad de la máxima."],
    [3, "En una calle se puede circular sin necesidad a 10 km/h porque no existe velocidad mínima.", false, "La mínima es 20."],
    [4, "¿Entre qué valores se circula normalmente por una calle sin señalización especial?", "Entre 20 y 40 km/h|Entre 10 y 40 km/h|Entre 30 y 60 km/h|Entre 20 y 60 km/h", "Calle: 20 a 40."],
  ],
  [ // 2 máx avenida
    [1, "Vas en moto por una avenida sin carteles. ¿Máxima?", "60 km/h|40 km/h|80 km/h|70 km/h", "Avenidas: 60."],
    [2, "Sin señalización en contrario, la máxima en avenidas es de 70 km/h.", false, "Es de 60."],
    [4, "Doblás con la moto desde una avenida hacia una calle, sin carteles en ninguna. ¿Cómo cambia tu velocidad máxima?", "Baja de 60 a 40 km/h|Baja de 70 a 40 km/h|Baja de 60 a 30 km/h|No cambia", "Avenida 60, calle 40."],
  ],
  [ // 3 mín avenida
    [2, "La velocidad mínima en avenidas es de 30 km/h.", true, "Avenida: 60/30."],
    [3, "En avenidas la mínima es de 20 km/h, igual que en calles.", false, "En avenidas es 30."],
    [4, "Una moto circula sin motivo a 25 km/h. ¿Dónde está por debajo de la mínima?", "En una avenida, pero no en una calle|En una calle, pero no en una avenida|En los dos lugares|En ninguno", "Mínimas: calle 20, avenida 30."],
  ],
  [ // 4 escuelas
    [1, "Pasás en moto frente a un hospital. ¿Cuál es la máxima?", "20 km/h|40 km/h|30 km/h|60 km/h", "Proximidad de escuelas y hospitales: 20."],
    [2, "Frente a una escuela en una avenida se puede seguir a 60 km/h.", false, "En proximidad de escuelas no se debe exceder 20."],
    [4, "Vas por una calle y te acercás a una escuela. ¿Qué pasa con tu máxima?", "Baja de 40 a 20 km/h|Baja de 40 a 30 km/h|Sigue en 40 si no hay chicos a la vista|Baja de 60 a 20 km/h", "Calle 40; junto a la escuela, 20."],
  ],
  [ // 5 ferro
    [2, "En un paso a nivel sin barreras ni señales, la máxima es de 20 km/h.", true, "Para poder frenar."],
    [3, "Vas en moto y llegás a un cruce de vías sin señalización ni barreras. ¿Velocidad máxima?", "20 km/h|40 km/h|30 km/h|80 km/h", "Vale para todos los vehículos, motos incluidas."],
    [4, "¿En cuál de estos casos la máxima es la misma que en un paso a nivel sin señales ni barreras?", "Junto a un hospital|En una calle cualquiera|En niebla con una sola V|Bajo lluvia", "Las dos son 20 km/h."],
  ],
  [ // 6 máx autopista
    [1, "En autopista, sin carteles, una moto puede ir como máximo a 130 km/h.", true, "Autopista: 130."],
    [2, "Vas en moto por una autopista de la Provincia sin carteles. ¿Máxima?", "130 km/h|120 km/h|110 km/h|140 km/h", "130 si no se indica otra cosa."],
    [4, "Salís de una semiautopista y entrás a una autopista, sin carteles. ¿Cómo cambia la máxima?", "Sube de 120 a 130 km/h|Sube de 110 a 130 km/h|Sube de 100 a 120 km/h|Sigue en 120 km/h", "Semiautopista 120; autopista 130."],
  ],
  [ // 7 mín autopista
    [3, "La velocidad mínima en autopista, salvo señalización, es de 65 km/h.", true, "65 km/h."],
    [3, "La mínima en autopista es de 60 km/h.", false, "60 es la de semiautopista; autopista: 65."],
    [4, "Vas en moto a 62 km/h sin motivo y sin carteles que indiquen otra cosa. ¿Dónde estás por debajo de la mínima?", "En autopista, pero no en semiautopista|En semiautopista, pero no en autopista|En las dos|En ninguna", "Mínimas: semiautopista 60, autopista 65."],
  ],
  [ // 8 AUSA
    [2, "En las autopistas de CABA la máxima es de 100 km/h.", true, "AUSA: 100."],
    [3, "En las autopistas de la Ciudad de Buenos Aires se puede ir a 130 km/h.", false, "La máxima es 100."],
    [4, "Entrás en moto desde una autopista provincial sin carteles a una autopista de CABA. ¿La máxima pasa de…?", "130 a 100 km/h|130 a 120 km/h|120 a 100 km/h|110 a 80 km/h", "Provincia 130; CABA (AUSA) 100."],
  ],
  [ // 9 máx semi
    [2, "La máxima en semiautopista sin carteles es de 120 km/h.", true, "120 km/h."],
    [3, "En una semiautopista sin carteles se puede circular a 130 km/h.", false, "130 es autopista; semiautopista, 120."],
    [4, "Una vía rápida tiene cruces a nivel y ningún cartel de velocidad. ¿Cuál es la máxima?", "120 km/h|130 km/h|110 km/h|100 km/h", "Con cruces a nivel es semiautopista: 120."],
  ],
  [ // 10 mín semi
    [3, "La mínima en semiautopista es de 60 km/h.", true, "Semiautopista 120/60."],
    [3, "La mínima en semiautopista es de 65 km/h.", false, "65 es la de autopista."],
    [4, "¿Qué par de mínimas es correcto? (semiautopista / autopista)", "60 / 65 km/h|65 / 60 km/h|50 / 65 km/h|60 / 50 km/h", "Semi 60, autopista 65."],
  ],
  [ // 11 rural motos
    [2, "En ruta, la moto tiene la misma máxima que un auto: 110 km/h.", true, "Autos, camionetas y motos: 110."],
    [2, "Vas en moto por una ruta rural sin carteles. ¿Máxima?", "110 km/h|90 km/h|80 km/h|130 km/h", "Autos, camionetas y motos: 110."],
    [4, "En una ruta vas en moto, delante va un colectivo y más adelante un camión. ¿Las máximas de tu moto, el colectivo y el camión, en ese orden?", "110, 90 y 80 km/h|110, 80 y 90 km/h|90, 90 y 80 km/h|130, 90 y 80 km/h", "Moto 110, pasajeros 90, camión 80."],
  ],
  [ // 12 camiones
    [3, "Vas en moto detrás de un camión en zona rural: la máxima de ese camión es de 80 km/h.", true, "Camiones y acoplados: 80."],
    [3, "En ruta, un auto que arrastra una casa rodante puede ir a la misma máxima que tu moto: 110 km/h.", false, "Su máxima es 80."],
    [4, "Vas en moto detrás de un auto que remolca una casa rodante por la ruta. ¿Cuál es la máxima para ese conjunto?", "80 km/h|110 km/h|90 km/h|100 km/h", "Casas rodantes acopladas: 80."],
  ],
  [ // 13 pasajeros
    [2, "Vas en moto detrás de un ómnibus de larga distancia: en ruta su máxima es de 90 km/h.", true, "Transporte de pasajeros: 90."],
    [3, "En ruta, los colectivos y los camiones que compartís con tu moto tienen la misma máxima.", false, "Pasajeros 90, camiones 80."],
    [4, "Vas en moto por una ruta rural. ¿Cuántos km/h más que un camión puede ir un micro?", "10 km/h|20 km/h|30 km/h|Ninguno", "90 − 80."],
  ],
  [ // 14 lluvia
    [1, "Con lluvia conviene no superar los 55 km/h.", true, "Para evitar el acuaplaning."],
    [2, "Llueve fuerte y vas en moto por una ruta de máxima 110. ¿A cuánto conviene ir como mucho?", "55 km/h|110 km/h|90 km/h|80 km/h", "La recomendación vale aunque la máxima sea mayor."],
    [4, "Llueve en una avenida. Comparada con la máxima legal, la velocidad aconsejable bajo lluvia es…", "5 km/h menor (55 frente a 60)|20 km/h menor (40 frente a 60)|Igual, 60 km/h|25 km/h menor (55 frente a 80)", "Avenida 60; lluvia 55."],
  ],
  [ // 15 < 50 autopista
    [2, "Por una autopista no puede circular un vehículo que vaya a menos de 50 km/h.", true, "Está prohibido."],
    [3, "Un tractor que no pasa de 40 km/h puede usar la autopista si va por la derecha.", false, "Los vehículos de menos de 50 km/h no pueden circular en autopista."],
    [4, "¿Cuál de estos NO puede entrar a una autopista?", "Una moto que como mucho alcanza los 45 km/h|Un camión a 80 km/h|Un colectivo a 90 km/h|Una moto a 100 km/h", "Menos de 50 queda afuera."],
  ],
  [ // 16 combos
    [3, "La combinación correcta para una calle es máxima 40 y mínima 20.", true, "40/20."],
    [3, "En avenidas la combinación es máxima 60 y mínima 20.", false, "Es 60 / 30."],
    [4, "¿Cuál de estas combinaciones máxima/mínima está MAL?", "Autopista: 130 / 60|Calle: 40 / 20|Avenida: 60 / 30|Semiautopista: 120 / 60", "La mínima de autopista es 65."],
  ],
  [ // 17 combo semi
    [3, "Semiautopista: máxima 120 y mínima 60.", true, "120/60."],
    [3, "Semiautopista: máxima 130 y mínima 65.", false, "Esos son los valores de autopista."],
    [4, "Un camino tiene características de autopista pero con cruces a nivel. ¿Máxima y mínima sin carteles?", "120 y 60 km/h|130 y 65 km/h|110 y 55 km/h|100 y 50 km/h", "Es una semiautopista."],
  ],
  [ // 18 avenida escenario
    [1, "Vas en moto por una avenida sin carteles a 55 km/h. ¿Estás dentro del límite?", "Sí, la máxima es 60|No, la máxima es 40|No, la máxima de las motos es 50|Sí, la máxima es 80", "Avenida: 60."],
    [2, "Vas en moto a 65 km/h por una avenida sin carteles. ¿Excedés la máxima?", "Sí, la máxima es 60|No, la máxima es 80|No, la máxima es 70|No, las motos no tienen límite en avenidas", "Avenida: 60."],
    [4, "En una avenida sin carteles vas en moto a 62 km/h y un auto va a 60. ¿Quién está en infracción?", "Sólo yo|Sólo el auto|Los dos|Ninguno", "60 es el máximo permitido; 62 lo supera."],
  ],
  [ // 19 calle escenario
    [1, "Vas en moto por una calle de Olivos sin señalización. ¿Máxima?", "40 km/h|60 km/h|30 km/h|20 km/h", "Calle: 40."],
    [2, "Por una calle de barrio sin carteles se puede circular a 60 km/h.", false, "La máxima es 40."],
    [4, "Vas a 38 km/h por una calle y pasás junto a un hospital. ¿Estás en regla?", "No: ahí la máxima es 20 km/h|Sí: la máxima de calles es 40|Sí: la máxima ahí es 40 y la mínima 20|No: la máxima de calles es 30", "Cerca de hospitales: 20."],
  ],
];

V.prioridad = [
  [ // 0 derecha
    [1, "Llegás en moto a una esquina sin señales ni semáforo al mismo tiempo que otro vehículo. ¿Quién pasa primero?", "El que viene por la derecha|El que viene por la izquierda|El más nuevo|El que toca bocina", "Prioridad de la derecha."],
    [2, "Vas en moto y por tu izquierda llega un auto a una esquina sin señales, de calles iguales. ¿Quién tiene prioridad?", "Yo, porque para el auto vengo por la derecha|El auto, porque es más grande|El auto, porque viene por la izquierda|El que llegue más rápido", "Si el otro está a tu izquierda, vos estás a su derecha."],
    [4, "Vas en moto y llegás a un cruce sin señales a la vez que un camión, que está a tu izquierda. ¿Quién debe ceder?", "El camión|Yo|El que circule más lento|Los dos deben retroceder", "Si el camión está a tu izquierda, vos venís por su derecha."],
  ],
  [ // 1 pierde la derecha
    [2, "El que viene por tu derecha pero dobla para incorporarse a tu calle, pierde la prioridad.", true, "Al incorporarse a tu vía la pierde."],
    [3, "Vas derecho en moto y un auto desde tu derecha va a doblar para sumarse a tu calle. ¿Quién tiene prioridad?", "Yo, porque el auto la pierde al incorporarse|El auto, por venir de la derecha|El auto, por ser más grande|Los dos por igual", "Seguir derecho conserva la prioridad; incorporarse la quita."],
    [4, "Vas en moto y por tu derecha llegan dos camiones: el primero va a cruzar tu calle derecho; el segundo va a doblar hacia tu calle. ¿A cuál le cedés el paso por prioridad de la derecha?", "Sólo al que cruza derecho|Sólo al que va a doblar|A los dos|A ninguno", "El que se incorpora a tu vía pierde la prioridad."],
  ],
  [ // 2 principal
    [1, "El que circula por el camino principal tiene prioridad sobre el del secundario.", true, "Manda la arteria principal."],
    [2, "Un camión sale de un camino secundario hacia la ruta principal por la que vas en moto. ¿Quién pasa?", "Yo, por circular por la principal|El camión, por ser más grande|El camión, si viene por mi derecha|El que acelere antes", "Principal antes que secundaria."],
    [4, "Llegás en moto desde una calle secundaria y por la principal viene un auto por tu izquierda. ¿Quién tiene prioridad?", "El auto, porque circula por la principal|Yo, porque para el auto vengo por la derecha|Yo, porque la moto frena en menos distancia|Ninguno, hay que negociarlo", "La regla de la derecha cede ante la vía principal."],
  ],
  [ // 3 pendiente
    [1, "En una pendiente tiene prioridad quien sube.", true, "Quien asciende."],
    [2, "Vas subiendo en moto por una cuesta donde pasa uno solo y de frente baja un camión. ¿Quién tiene prioridad?", "Yo, porque subo|El camión, porque baja|El camión, porque es más grande|El que viene más rápido", "La prioridad es del que asciende."],
    [4, "Vas bajando en moto por una calle empinada y angosta, y de frente suben una bicicleta y un auto. ¿Quién debe ceder?", "Yo, porque bajo|Ellos, porque son más lentos|Ellos, porque voy con impulso|Sólo la bicicleta", "El que desciende cede."],
  ],
  [ // 4 mano obstruida
    [1, "Vas en moto, hay un camión estacionado tapando tu mano y viene un auto de frente. ¿Quién pasa primero?", "El auto, que tiene su carril libre|Yo, porque llegué antes|El que haga luces|El vehículo más chico", "La obstrucción está en tu carril: esperás."],
    [2, "Si tu carril está obstruido, tenés prioridad para invadir el contrario.", false, "La prioridad es de quien circula por el carril libre."],
    [4, "Una obra tapa la mano por la que viene un camión; vos vas en moto por la mano libre de enfrente. ¿Quién tiene prioridad?", "Yo, por circular por el carril libre|El camión, porque no puede esquivar fácil|El camión, por ser más grande|Los dos a la vez, porque la moto es angosta", "El tamaño no cambia la regla."],
  ],
  [ // 5 PARE
    [1, "Llegás en moto a un PARE y no se ve a nadie. ¿Qué hacés?", "Me detengo totalmente y después sigo|Sigo despacio|Sigo si miré bien|Toco bocina y paso", "La detención es total siempre."],
    [2, "Frente a una señal de PARE se puede seguir sin frenar del todo si hay buena visibilidad.", false, "Hay que detenerse totalmente."],
    [4, "En un PARE te detenés por completo. ¿Cuándo podés arrancar?", "Cuando no haya peligro|Apenas pasen 2 segundos|Cuando no venga nadie por la derecha, aunque vengan por la izquierda|Cuando el de atrás toque bocina", "Detenerse y seguir sólo sin peligro."],
  ],
  [ // 6 PARE VF
    [2, "En moto, ante un PARE podés pasar en primera y muy lento, sin detenerte.", false, "La detención debe ser total."],
    [2, "Vas en moto y hacés un PARE apenas reduciendo, sin llegar a frenar porque no viene nadie. ¿Está bien?", "No, la detención debe ser total|Sí, porque no venía nadie|Sí, porque en moto cuesta arrancar|Sí, si mirás a los dos lados", "Sin excepciones."],
    [4, "¿Qué diferencia un PARE de simplemente «tener cuidado»?", "Obliga a detenerse totalmente aunque no venga nadie|Sólo obliga a frenar si viene alguien|Sólo obliga de noche|Obliga a tocar bocina", "Detención total."],
  ],
  [ // 7 emergencia
    [1, "Una ambulancia en emergencia se acerca y vos tenés prioridad por la derecha. ¿Quién pasa?", "La ambulancia|Yo|El que llegue primero|El que tenga verde, siempre", "Emergencias: prioridad siempre."],
    [2, "Los bomberos en una emergencia tienen prioridad de paso.", true, "Ambulancias, bomberos y policía."],
    [4, "Vas en moto. ¿Cuál de estos NO tiene la prioridad de emergencia que menciona la guía?", "Un colectivo atrasado|Una ambulancia|Un camión de bomberos|Un móvil policial", "Emergencia: ambulancias, bomberos y policía."],
  ],
  [ // 8 paso a nivel
    [2, "El vehículo que está cruzando un paso a nivel tiene prioridad, venga por la derecha o por la izquierda.", true, "Siempre."],
    [3, "Vas en moto y un camión cruza las vías viniendo por tu izquierda; vos estás por su derecha. ¿Quién tiene prioridad?", "El camión, porque está cruzando el paso a nivel|Yo, porque vengo por la derecha|El más chico|El que llegue primero a la esquina", "Primero hay que despejar las vías."],
    [4, "¿Por qué quien cruza las vías tiene prioridad aunque venga por la izquierda?", "La guía le da siempre prioridad al que cruza un paso a nivel|Porque en los pasos a nivel se circula siempre como en mano única|Porque el tren le traspasa su prioridad al que llega primero|No la tiene: en un paso a nivel sigue rigiendo la derecha", "Regla propia del paso a nivel."],
  ],
  [ // 9 rotonda
    [1, "En una rotonda tiene prioridad quien ya está circulando en ella.", true, "Ley 24.449."],
    [2, "Vas en moto a entrar a una rotonda y un auto circula dentro, por tu izquierda. ¿Quién pasa?", "El auto, porque ya está en la rotonda|Yo, porque la moto entra más rápido|Yo, porque para el auto vengo por la derecha|El que acelere primero", "Adentro manda."],
    [4, "Circulás en moto dentro de una rotonda y un camión quiere ingresar por tu derecha. ¿Quién tiene prioridad?", "Yo: en la rotonda no rige la derecha para el que ingresa|El camión, porque viene por mi derecha al querer ingresar|El camión, porque es de mayor porte y le cuesta más frenar|Yo, pero sólo si voy más rápido que él", "La prioridad es de quien circula por ella."],
  ],
  [ // 10 peatón
    [1, "En un cruce sin semáforo ni policía, un peatón está por cruzar. Vas en moto. ¿Qué hacés?", "Me detengo y le cedo el paso|Paso antes que él|Toco bocina|Lo rodeo", "Se cede el paso al peatón."],
    [2, "Si venís por la derecha, tenés prioridad también sobre el peatón que va a cruzar.", false, "Sin semáforo ni agente, se le cede el paso."],
    [4, "Vas en moto por una avenida principal, sin semáforo ni policía, y alguien se apresta a cruzar en la esquina. ¿Qué hacés?", "Detengo la marcha y le cedo el paso|Sigo, porque voy por la principal|Sigo si todavía no bajó del cordón y toco bocina|Lo paso por detrás sin frenar", "La vía principal no te da prioridad sobre el peatón."],
  ],
  [ // 11 senda imaginaria
    [2, "Sin senda pintada, el peatón cruza por la prolongación de la vereda.", true, "Senda no marcada."],
    [3, "Si no hay senda peatonal pintada, el peatón puede cruzar por cualquier parte.", false, "Debe cruzar por la prolongación de la vereda."],
    [4, "En una esquina sin líneas pintadas, ¿existe un lugar correcto para que cruce el peatón?", "Sí: la continuación de la vereda sobre la calzada|No: sin pintura no hay senda|Sí: el centro del cruce, en diagonal|Sí: a mitad de cuadra", "La senda existe aunque no esté marcada."],
  ],
  [ // 12 único lugar
    [1, "El peatón debe cruzar por la senda peatonal.", true, "Es el único lugar."],
    [2, "¿Dónde corresponde que un peatón cruce una avenida?", "Por la senda peatonal|Por donde esté más corta|Entre dos autos detenidos a mitad de cuadra|En diagonal en la esquina", "Sólo por la senda."],
    [4, "Una persona cruza a mitad de cuadra donde no viene nadie. ¿Lo hace correctamente?", "No: debe cruzar por la senda peatonal o su prolongación en la esquina|Sí, porque no vienen vehículos y no entorpece a nadie|Sí, porque en calles de 40 km/h se puede cruzar donde convenga|Sí, siempre que cruce rápido y en línea recta a la vereda", "El único lugar es la senda."],
  ],
  [ // 13 peatón rural
    [2, "En zona rural, el peatón camina en sentido contrario al tránsito del carril de al lado.", true, "Así ve venir los vehículos."],
    [3, "El peatón en la ruta debe caminar en el mismo sentido que los vehículos de ese lado.", false, "Debe ir en sentido contrario."],
    [4, "Vas en moto por una ruta. Un peatón que camina correctamente junto a tu carril, ¿cómo lo ves?", "Viene de frente hacia mí|De espaldas, en mi mismo sentido|Caminando por el medio del carril|Cruzando en diagonal", "Sentido contrario al tránsito adyacente."],
  ],
  [ // 14 moto derecha vs camión
    [2, "Vas en moto a una esquina sin señales: un auto llega por tu derecha y un camión por tu izquierda. ¿A quién le cedés el paso?", "Al auto|Al camión|A los dos|A ninguno, porque la moto pasa rápido", "Sólo manda el de la derecha."],
    [3, "Vas en moto y llegás a un cruce sin señales junto a un camión. Por ser mucho más grande, el camión tiene prioridad.", false, "La prioridad la da venir por la derecha, no el tamaño."],
    [4, "Vas en moto; por tu derecha llega una bicicleta lenta, que va a seguir derecho, y el cruce no tiene señales. ¿Qué corresponde?", "Cederle el paso a la bicicleta|Pasar primero porque llego antes|Pasar primero porque la moto es más rápida|Tocar bocina para que me ceda", "Ni la velocidad ni el tamaño cambian la regla."],
  ],
  [ // 15 principal vs derecha
    [2, "Si vas por una avenida, un vehículo que sale de una calle secundaria por tu derecha tiene prioridad.", false, "La vía principal tiene prioridad."],
    [3, "Vas en moto por una ruta principal y un auto llega por tu derecha desde un camino de tierra secundario. ¿Quién pasa?", "Yo, por ir por la principal|El auto, por la derecha|El auto, por ser más chico|El que frene último", "Principal sobre secundaria."],
    [4, "Vas en moto. ¿En cuál de estos casos tiene prioridad un vehículo que viene por tu IZQUIERDA?", "Cuando él circula por la vía principal y vos por una secundaria|Cuando es un camión y vos vas en moto|Cuando circula más rápido y llega antes a la esquina|Cuando es una esquina sin señales entre calles iguales", "La jerarquía de la vía puede pesar más que la derecha."],
  ],
  [ // 16 cuesta angosta
    [2, "En una cuesta angosta, el que baja debe cederle el paso al que sube.", true, "Prioridad al que asciende."],
    [3, "Dos motos se cruzan en una pendiente muy angosta. ¿Quién tiene prioridad?", "La que sube|La que baja|La que viene por la derecha|La que hace luces primero", "Asciende = prioridad."],
    [4, "Subís en moto por un camino angosto y de frente baja un camión cargado. ¿Quién tiene prioridad?", "Yo, porque subo|El camión, porque le cuesta más frenar|El camión, por tamaño|El que llegue antes a la parte angosta", "La guía sólo mira quién asciende."],
  ],
  [ // 17 cuándo no rige la derecha
    [3, "La regla de la derecha no se aplica contra un vehículo que está cruzando un paso a nivel.", true, "Él tiene prioridad."],
    [3, "¿Cuál de estas situaciones se resuelve por la regla de la derecha?", "Tu moto y un auto en una esquina sin señales, de calles iguales|Tu moto y un tren cruzando un paso a nivel|Tu moto y una ambulancia en emergencia|Tu moto en la rotonda y un auto que quiere entrar", "En las otras hay una regla específica."],
    [4, "¿En cuál de estos casos pierde su prioridad el que viene por la derecha?", "Cuando dobla para incorporarse a tu calle|Cuando es más chico|Cuando circula más lento|Cuando no toca bocina", "Incorporarse a tu vía le quita la prioridad."],
  ],
];

V.semaforos = [
  [ // 0 verde + amarilla intermitente
    [2, "Verde con amarilla intermitente avisa que circula un vehículo en emergencia por esa vía.", true, "Según la guía."],
    [3, "Verde con amarilla intermitente significa que el semáforo está averiado.", false, "Avisa de un vehículo de emergencia."],
    [4, "Tenés verde y además se enciende una amarilla intermitente. Vas en moto. ¿Qué te está avisando?", "Que por esa vía circula un vehículo de emergencia|Que el verde está por terminar y conviene acelerar|Que el semáforo no funciona bien y hay que detenerse|Que además está habilitado el giro a la izquierda", "No confundir con el amarillo intermitente solo."],
  ],
  [ // 1 amarillo intermitente
    [1, "La luz amarilla intermitente sola indica circular con precaución.", true, "Cruce peligroso o semáforo que no funciona bien."],
    [2, "Llegás en moto a un semáforo que sólo parpadea en amarillo. ¿Qué hacés?", "Cruzo con precaución|Me detengo hasta que se ponga verde|Acelero|Cruzo sin mirar porque no hay rojo", "Precaución."],
    [4, "¿Cuál es la diferencia entre amarillo intermitente y rojo intermitente?", "Con amarillo circulo con precaución; con rojo me detengo totalmente|Con los dos me detengo totalmente, miro y recién sigo|Con amarillo me detengo; con rojo paso con precaución|Con los dos paso con precaución, sin necesidad de frenar", "Rojo intermitente funciona como un PARE."],
  ],
  [ // 2 rojo intermitente
    [1, "Ante una roja intermitente hay que detenerse por completo.", true, "Y seguir sólo si no hay peligro."],
    [2, "Con luz roja intermitente se puede pasar sin detenerse si no viene nadie.", false, "La detención debe ser total."],
    [4, "Vas en moto, el semáforo parpadea en rojo, te detenés y mirás: no hay peligro. ¿Qué hacés?", "Continúo la marcha|Espero a que aparezca el verde|Espero a un inspector|Retrocedo y busco otra calle", "No hay que esperar el verde."],
  ],
  [ // 3 roja intermitente = PARE
    [2, "Una roja intermitente obliga a lo mismo que una señal de PARE.", true, "Detención total."],
    [3, "La luz roja intermitente equivale a un «ceda el paso»: alcanza con reducir.", false, "Exige detenerse totalmente."],
    [4, "¿Con cuál de estas situaciones se actúa igual que ante una roja intermitente?", "Una señal de PARE|Una amarilla intermitente|Una línea discontinua|Una verde con amarilla intermitente", "Frenar del todo, mirar y seguir."],
  ],
  [ // 4 distancia en rojo
    [1, "En un semáforo rojo conviene pegarse al paragolpes del de adelante.", false, "Dejá distancia para salir en una sola maniobra."],
    [2, "Vas en moto y frenás detrás de un camión en un semáforo. ¿Cuánto espacio dejás?", "El suficiente para salir en una sola maniobra|El mínimo posible|Me meto entre el camión y el cordón|Exactamente 30 metros", "Si no arranca, tenés que poder salir."],
    [4, "¿Para qué se deja espacio con el vehículo de adelante en un semáforo rojo?", "Para poder salir en una sola maniobra|Para que pasen motos en el medio|Para estacionar|Porque lo exige la regla de los 10 segundos", "Una sola maniobra, sin retroceder."],
  ],
  [ // 5 verde sin espacio
    [2, "Con verde podés entrar a la bocacalle aunque no haya lugar del otro lado.", false, "No está permitido iniciar el cruce."],
    [2, "Vas en moto, tenés verde y la fila de enfrente está trabada ocupando la salida. ¿Qué hacés?", "Espero antes del cruce|Avanzo hasta el medio|Me meto en la senda peatonal|Paso por la mano contraria", "Sólo se cruza si se puede completar."],
    [4, "Verde encendido, no vienen vehículos cruzando, pero no hay espacio para completar el cruce y sos una moto que entraría apretada. ¿Qué corresponde?", "No iniciar el cruce si no puedo cruzar totalmente|Cruzar, porque las motos entran en cualquier hueco|Cruzar y quedar sobre la senda|Cruzar, porque el verde me da derecho", "El verde no autoriza a quedar trabado."],
  ],
  [ // 6 amarillo dentro
    [2, "Si el semáforo cambia a amarillo cuando ya estás en la bocacalle, completás el cruce.", true, "Detenerte obstruiría."],
    [3, "Ya estás con la moto dentro del cruce y aparece el amarillo. ¿Qué tenés que hacer?", "Seguir hasta completar el cruce|Frenar en el lugar|Retroceder hasta la línea|Detenerse sobre la senda peatonal", "No obstruir."],
    [4, "¿Por qué no hay que frenar si el amarillo te agarra dentro de la bocacalle?", "Porque podés obstruir la senda peatonal y el cruce|Porque el amarillo te da prioridad sobre el que tiene verde|Porque el rojo tarda diez segundos en encenderse y alcanza|Porque frenar está prohibido mientras la luz está amarilla", "Completar y despejar."],
  ],
  [ // 7 peatones terminando
    [1, "Se puso verde pero queda una persona cruzando. ¿Arrancás?", "No, espero a que termine|Sí, por detrás de ella|Sí, tocando bocina|Sí, si voy en moto y paso fácil", "No se inicia el cruce."],
    [2, "Con luz verde, el vehículo tiene derecho a avanzar aunque haya peatones terminando de cruzar.", false, "Primero deben completar el cruce."],
    [4, "Te habilita el semáforo, pero un ciclista todavía no terminó el cruce transversal. ¿Qué hacés?", "No inicio el cruce hasta que termine|Arranco, porque mi luz es verde|Arranco por delante de él|Arranco si vengo por su derecha", "Vale para peatones y vehículos."],
  ],
  [ // 8 flecha y peatón
    [3, "Mientras la flecha verde habilita el giro a la izquierda, el semáforo peatonal de ese cruce está en rojo.", true, "Por eso el peatón no tiene prioridad."],
    [3, "El peatón nunca pierde la prioridad, ni siquiera frente a una flecha verde de giro.", false, "Con la flecha habilitada su semáforo está en rojo."],
    [4, "Según la guía, ¿en qué situación de semáforos el peatón NO tiene prioridad?", "Cuando la flecha habilita el giro a la izquierda en doble mano|Cuando el semáforo está en amarillo intermitente|Cuando el vehículo tiene verde común y el peatón todavía cruza|Cuando el vehículo es una moto", "En el resto de los semáforos la prioridad es del peatón."],
  ],
  [ // 9 amarillo antes de entrar
    [1, "Si aparece el amarillo antes de entrar al cruce y podés frenar, frenás.", true, "No se inicia el cruce en amarillo."],
    [2, "Vas en moto, todavía lejos de la esquina, y el semáforo pasa a amarillo. ¿Qué hacés?", "Freno antes del cruce|Acelero para pasar|Sigo igual, es amarillo|Toco bocina y cruzo", "Hay distancia para detenerse."],
    [4, "Dos situaciones: A) el amarillo aparece antes de entrar y podés frenar; B) aparece cuando ya estás en la bocacalle. ¿Qué hacés?", "En A freno; en B completo el cruce|En las dos freno|En las dos acelero|En A acelero; en B freno", "La clave es si ya entraste."],
  ],
];
})((window.VARIANTES = window.VARIANTES || {}));
