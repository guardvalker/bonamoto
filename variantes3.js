// Variantes: velocidad, prioridad y semáforos. Formato explicado en variantes1.js.
(function (V) {
V.velocidad = [
  [
    [1,"¿Cuál es el límite de velocidad en una calle sin carteles?","40 km/h|60 km/h|30 km/h|50 km/h","Calles: máxima 40."],
    [2,"¿Se puede circular a 55 km/h por una calle?","No|Si|Si no hay tránsito|Solo de noche","La máxima en calles es 40."],
    [3,"¿Se puede circular a 45 km/h por una calle sin carteles?","No|Si|Si es en motocicleta|Si no viene nadie","El límite en calles es 40."],
  ], // 0
  [
    [2,"¿La velocidad mínima en calles es de 20 km/h?","Si|No, 10 km/h|No, 30 km/h|No hay mínima","La mitad de la máxima."],
    [3,"¿Existe velocidad mínima en las calles?","Si|No|Solo en avenidas|Solo de día","La mínima es 20."],
    [3,"¿Entre qué velocidades se circula en calles?","20 y 40 km/h|10 y 40 km/h|30 y 60 km/h|20 y 60 km/h","Calle: 20 a 40."],
  ], // 1
  [
    [1,"¿Cuál es el límite de velocidad en una avenida sin carteles?","60 km/h|40 km/h|80 km/h|70 km/h","Avenidas: 60."],
    [2,"¿La velocidad máxima en avenidas es de 70 km/h?","No, 60 km/h|Si|No, 50 km/h|No, 80 km/h","Es de 60."],
    [3,"¿Cuáles son las máximas en calles y avenidas?","40 y 60 km/h|40 y 70 km/h|30 y 60 km/h|60 y 80 km/h","Avenida 60, calle 40."],
  ], // 2
  [
    [2,"¿La velocidad mínima en avenidas es de 30 km/h?","Si|No, 20 km/h|No, 40 km/h|No hay mínima","Avenida: 60/30."],
    [3,"¿Es igual la velocidad mínima en calles y avenidas?","No|Si|Solo de día|Solo sin carteles","En avenidas es 30."],
    [3,"¿Se puede circular sin motivo a 25 km/h por una avenida?","No|Si|Por la derecha|En motocicleta","Mínimas: calle 20, avenida 30."],
  ], // 3
  [
    [1,"¿A qué velocidad máxima se debe circular frente a un hospital?","20 km/h|40 km/h|30 km/h|60 km/h","Proximidad de escuelas y hospitales: 20."],
    [2,"¿Se puede circular a 60 km/h frente a una escuela?","No|Si|En avenidas|Fuera del horario escolar","En proximidad de escuelas no se debe exceder 20."],
    [3,"¿Cuál es la velocidad máxima al pasar por una escuela?","20 km/h|30 km/h|40 km/h|10 km/h","Calle 40; junto a la escuela, 20."],
  ], // 4
  [
    [2,"¿A qué velocidad se cruza un paso a nivel sin señalización?","20 km/h|40 km/h|30 km/h|60 km/h","Para poder frenar."],
    [3,"¿Cuál es la máxima en un cruce ferroviario sin barreras?","20 km/h|40 km/h|30 km/h|80 km/h","Vale para todos los vehículos, motos incluidas."],
    [3,"¿En qué lugar la velocidad máxima es de 20 km/h?","Cruce ferroviario sin barreras|Calle|Avenida|Semiautopista","Las dos son 20 km/h."],
  ], // 5
  [
    [1,"¿La velocidad máxima en autopista es de 130 km/h?","Si|No, 120 km/h|No, 110 km/h|No, 100 km/h","Autopista: 130."],
    [2,"¿A qué velocidad máxima puede circular una motocicleta en autopista?","130 km/h|120 km/h|110 km/h|100 km/h","130 si no se indica otra cosa."],
    [3,"¿Cuáles son las máximas en semiautopista y autopista?","120 y 130 km/h|110 y 130 km/h|100 y 120 km/h|120 y 140 km/h","Semiautopista 120; autopista 130."],
  ], // 6
  [
    [3,"¿La velocidad mínima en autopista es de 65 km/h?","Si|No, 60 km/h|No, 50 km/h|No hay mínima","65 km/h."],
    [3,"¿La velocidad mínima en autopista es de 60 km/h?","No, 65 km/h|Si|No, 50 km/h|No, 80 km/h","60 es la de semiautopista; autopista: 65."],
    [3,"¿Se puede circular sin motivo a 62 km/h por una autopista?","No|Si|Por la derecha|En motocicleta","Mínimas: semiautopista 60, autopista 65."],
  ], // 7
  [
    [2,"¿En las autopistas de CABA la máxima es de 100 km/h?","Si|No, 130 km/h|No, 120 km/h|No, 80 km/h","AUSA: 100."],
    [3,"¿Se puede circular a 130 km/h en las autopistas de CABA?","No|Si|Por la izquierda|De noche","La máxima es 100."],
    [3,"¿Cuál es la máxima en las autopistas AUSA?","100 km/h|110 km/h|120 km/h|130 km/h","Provincia 130; CABA (AUSA) 100."],
  ], // 8
  [
    [2,"¿La velocidad máxima en semiautopista es de 120 km/h?","Si|No, 130 km/h|No, 110 km/h|No, 100 km/h","120 km/h."],
    [3,"¿Se puede circular a 130 km/h en semiautopista?","No|Si|Por la izquierda|De día","130 es autopista; semiautopista, 120."],
    [3,"¿Cuál es el límite en una semiautopista sin carteles?","120 km/h|130 km/h|110 km/h|100 km/h","Con cruces a nivel es semiautopista: 120."],
  ], // 9
  [
    [3,"¿La velocidad mínima en semiautopista es de 60 km/h?","Si|No, 65 km/h|No, 50 km/h|No hay mínima","Semiautopista 120/60."],
    [3,"¿La velocidad mínima en semiautopista es de 65 km/h?","No, 60 km/h|Si|No, 50 km/h|No, 40 km/h","65 es la de autopista."],
    [3,"¿Cuáles son las mínimas en semiautopista y autopista?","60 y 65 km/h|65 y 60 km/h|50 y 65 km/h|60 y 50 km/h","Semi 60, autopista 65."],
  ], // 10
  [
    [2,"¿La motocicleta tiene la misma máxima que el automóvil en ruta?","Si|No, menor|No, mayor|Solo de día","Autos, camionetas y motos: 110."],
    [2,"¿A qué velocidad máxima se circula en ruta en motocicleta?","110 km/h|90 km/h|80 km/h|130 km/h","Autos, camionetas y motos: 110."],
    [3,"¿Cuáles son las máximas en ruta de motos, colectivos y camiones?","110, 90 y 80 km/h|110, 80 y 90 km/h|90, 90 y 80 km/h|130, 90 y 80 km/h","Moto 110, pasajeros 90, camión 80."],
  ], // 11
  [
    [3,"¿La máxima de los camiones en ruta es de 80 km/h?","Si|No, 90 km/h|No, 110 km/h|No, 60 km/h","Camiones y acoplados: 80."],
    [3,"¿Un auto con casa rodante puede circular a 110 km/h en ruta?","No|Si|Por la izquierda|De día","Su máxima es 80."],
    [3,"¿Cuál es la máxima en ruta de un auto con casa rodante acoplada?","80 km/h|110 km/h|90 km/h|100 km/h","Casas rodantes acopladas: 80."],
  ], // 12
  [
    [2,"¿La máxima del transporte de pasajeros en ruta es de 90 km/h?","Si|No, 80 km/h|No, 100 km/h|No, 110 km/h","Transporte de pasajeros: 90."],
    [3,"¿Colectivos y camiones tienen la misma máxima en ruta?","No|Si|Solo de día|Solo en autopista","Pasajeros 90, camiones 80."],
    [3,"¿Qué vehículo tiene máxima de 90 km/h en ruta?","El colectivo|El camión|La motocicleta|El automóvil","90 − 80."],
  ], // 13
  [
    [1,"¿Con lluvia se aconseja no superar los 55 km/h?","Si|No, 80 km/h|No, 90 km/h|No, 110 km/h","Para evitar el acuaplaning."],
    [2,"¿Cuál es la velocidad aconsejable bajo lluvia?","55 km/h|110 km/h|90 km/h|80 km/h","La recomendación vale aunque la máxima sea mayor."],
    [3,"¿Con lluvia se puede mantener la máxima de la ruta?","No, se aconseja 55 km/h|Si|Si, en motocicleta|Si, de día","Avenida 60; lluvia 55."],
  ], // 14
  [
    [2,"¿Puede circular por autopista un vehículo que no alcanza los 50 km/h?","No|Si|Por la derecha|Por la banquina","Está prohibido."],
    [3,"¿Puede un tractor circular por autopista?","No|Si|Por la derecha|De día","Los vehículos de menos de 50 km/h no pueden circular en autopista."],
    [3,"¿Qué vehículo no puede entrar a una autopista?","El que no supera los 45 km/h|El camión|El colectivo|La motocicleta de 250 cc","Menos de 50 queda afuera."],
  ], // 15
  [
    [3,"¿Cuáles son la máxima y la mínima en calles?","40 y 20 km/h|40 y 10 km/h|60 y 30 km/h|30 y 20 km/h","40/20."],
    [3,"¿En avenidas la mínima es de 20 km/h?","No, 30 km/h|Si|No, 40 km/h|No hay mínima","Es 60 / 30."],
    [3,"¿Cuál de estas máximas y mínimas es incorrecta?","Autopista 130 y 60|Calle 40 y 20|Avenida 60 y 30|Semiautopista 120 y 60","La mínima de autopista es 65."],
  ], // 16
  [
    [3,"¿En semiautopista la máxima es 120 y la mínima 60?","Si|No, 130 y 65|No, 110 y 55|No, 100 y 50","120/60."],
    [3,"¿En semiautopista la máxima es 130 y la mínima 65?","No, 120 y 60|Si|No, 110 y 55|No, 100 y 50","Esos son los valores de autopista."],
    [3,"¿Cuáles son los límites de una semiautopista?","120 máxima y 60 mínima|130 máxima y 65 mínima|110 máxima y 55 mínima|100 máxima y 50 mínima","Es una semiautopista."],
  ], // 17
  [
    [1,"¿Se puede circular a 55 km/h por una avenida?","Si|No|Solo de noche|Solo por la izquierda","Avenida: 60."],
    [2,"¿Se puede circular a 65 km/h por una avenida sin carteles?","No|Si|Por la izquierda|En motocicleta","Avenida: 60."],
    [3,"¿Qué velocidad supera el límite en una avenida?","65 km/h|40 km/h|50 km/h|55 km/h","60 es el máximo permitido; 62 lo supera."],
  ], // 18
  [
    [1,"¿Cuál es el límite en las calles de Vicente López sin carteles?","40 km/h|60 km/h|30 km/h|20 km/h","Calle: 40."],
    [2,"¿Se puede circular a 60 km/h por una calle?","No|Si|Si no hay peatones|Solo de noche","La máxima es 40."],
    [3,"¿Se puede circular a 38 km/h frente a un hospital?","No|Si|De noche|En motocicleta","Cerca de hospitales: 20."],
  ], // 19
];

V.prioridad = [
  [
    [1,"En un cruce sin señales, ¿quién pasa primero?","El que viene por la derecha|El que viene por la izquierda|El más grande|El más rápido","Prioridad de la derecha."],
    [2,"¿Tiene prioridad el vehículo que viene por la izquierda?","No|Si|Si es más grande|Si llega primero","Si el otro está a tu izquierda, vos estás a su derecha."],
    [3,"En una bocacalle sin semáforo, ¿a quién se le cede el paso?","Al que viene por la derecha|Al que viene por la izquierda|Al que viene más rápido|A ninguno","Si el camión está a tu izquierda, vos venís por su derecha."],
  ], // 0
  [
    [2,"¿El que viene por la derecha y se incorpora a la vía pierde la prioridad?","Si|No|Solo en avenidas|Solo de noche","Al incorporarse a tu vía la pierde."],
    [3,"¿Quién tiene prioridad ante un vehículo que se incorpora a la vía?","El que ya circula por ella|El que se incorpora|El más grande|El que toca bocina","Seguir derecho conserva la prioridad; incorporarse la quita."],
    [3,"¿Se mantiene la prioridad de la derecha al incorporarse a una vía?","No|Si|Solo las motos|Solo los camiones","El que se incorpora a tu vía pierde la prioridad."],
  ], // 1
  [
    [1,"¿Tiene prioridad el que circula por el camino principal?","Si|No|Solo si viene por la derecha|Solo de día","Manda la arteria principal."],
    [2,"¿Quién debe ceder al llegar a un camino principal?","El que viene del secundario|El que va por el principal|El más chico|El más lento","Principal antes que secundaria."],
    [3,"¿La prioridad de la derecha vale saliendo de un camino secundario?","No|Si|En motocicleta|De noche","La regla de la derecha cede ante la vía principal."],
  ], // 2
  [
    [1,"¿En una pendiente tiene prioridad el que sube?","Si|No|Solo los camiones|Solo de día","Quien asciende."],
    [2,"¿Quién debe ceder el paso en una subida angosta?","El que baja|El que sube|El más chico|El más lento","La prioridad es del que asciende."],
    [3,"¿El que desciende una pendiente tiene prioridad?","No|Si|Si es más grande|Si viene rápido","El que desciende cede."],
  ], // 3
  [
    [1,"Si nuestra mano está obstruida, ¿quién tiene prioridad?","El que viene de frente por su mano libre|Nosotros|El que toque bocina|El más chico","La obstrucción está en tu carril: esperás."],
    [2,"¿Con la mano obstruida se tiene prioridad para pasar al otro carril?","No|Si|En motocicleta|Con balizas","La prioridad es de quien circula por el carril libre."],
    [3,"¿Quién debe esperar si una mano está obstruida?","El que tiene el obstáculo|El que tiene la mano libre|El más grande|Ninguno","El tamaño no cambia la regla."],
  ], // 4
  [
    [1,"¿Se debe detener en un PARE aunque no venga nadie?","Si|No|Solo de noche|Solo en avenidas","La detención es total siempre."],
    [2,"¿Se puede pasar un PARE sin frenar si hay buena visibilidad?","No|Si|En motocicleta|De día","Hay que detenerse totalmente."],
    [3,"¿Cuándo se reanuda la marcha después de un PARE?","Cuando no haya peligro|A los dos segundos|Cuando toquen bocina|Cuando no venga nadie por la derecha","Detenerse y seguir sólo sin peligro."],
  ], // 5
  [
    [2,"¿En motocicleta se puede pasar un PARE en primera sin detenerse?","No|Si|Si no viene nadie|De día","La detención debe ser total."],
    [2,"¿La detención en un PARE debe ser total?","Si|No|Solo en rutas|Solo con tránsito","Sin excepciones."],
    [3,"¿Qué señal obliga a detenerse siempre?","PARE|Ceda el paso|Curva|Escolares","Detención total."],
  ], // 6
  [
    [1,"¿Se debe ceder el paso a una ambulancia en emergencia?","Si|No|Solo si viene por la derecha|Solo en avenidas","Emergencias: prioridad siempre."],
    [2,"¿Los bomberos en emergencia tienen prioridad?","Si|No|Solo con semáforo verde|Solo de noche","Ambulancias, bomberos y policía."],
    [3,"¿Cuál de estos no tiene prioridad de emergencia?","Colectivo|Ambulancia|Bomberos|Policía","Emergencia: ambulancias, bomberos y policía."],
  ], // 7
  [
    [2,"¿Tiene prioridad el que está cruzando un paso a nivel?","Si|No|Solo si viene por la derecha|Solo si es camión","Siempre."],
    [3,"¿Se debe ceder al que cruza las vías por nuestra izquierda?","Si|No|Solo de noche|Solo si es más grande","Primero hay que despejar las vías."],
    [3,"En un paso a nivel, ¿quién tiene prioridad?","El que cruza las vías|El que circula al costado|El que viene por la derecha|El más rápido","Regla propia del paso a nivel."],
  ], // 8
  [
    [1,"¿Tiene prioridad el que circula por la rotonda?","Si|No|Solo los colectivos|Solo si viene por la derecha","Ley 24.449."],
    [2,"¿El que ingresa a una rotonda tiene prioridad?","No|Si|Si viene por la derecha|En motocicleta","Adentro manda."],
    [3,"¿Se aplica la prioridad de la derecha para ingresar a una rotonda?","No|Si|Solo de día|Solo para camiones","La prioridad es de quien circula por ella."],
  ], // 9
  [
    [1,"¿Se debe ceder el paso al peatón en un cruce sin semáforo?","Si|No|Solo en avenidas|Solo si es un niño","Se cede el paso al peatón."],
    [2,"¿La prioridad de la derecha vale sobre el peatón?","No|Si|En avenidas|En motocicleta","Sin semáforo ni agente, se le cede el paso."],
    [3,"¿Quién tiene prioridad en un cruce sin semáforo, el peatón o la moto?","El peatón|La moto|El que llegue primero|El que venga por la derecha","La vía principal no te da prioridad sobre el peatón."],
  ], // 10
  [
    [2,"¿La prolongación de la vereda es senda peatonal aunque no esté pintada?","Si|No|Solo en avenidas|Solo de día","Senda no marcada."],
    [3,"¿El peatón puede cruzar por cualquier parte si no hay senda pintada?","No|Si|En calles|De noche","Debe cruzar por la prolongación de la vereda."],
    [3,"¿Dónde está la senda peatonal no marcada?","En la continuación de la vereda|A mitad de cuadra|En el centro del cruce|No existe","La senda existe aunque no esté marcada."],
  ], // 11
  [
    [1,"¿El peatón debe cruzar por la senda peatonal?","Si|No|Solo en avenidas|Solo con semáforo","Es el único lugar."],
    [2,"¿Puede el peatón cruzar en diagonal una avenida?","No|Si|Si no vienen vehículos|De día","Sólo por la senda."],
    [3,"¿Puede el peatón cruzar a mitad de cuadra?","No|Si|Si no viene nadie|En calles","El único lugar es la senda."],
  ], // 12
  [
    [2,"¿En zona rural el peatón camina de frente al tránsito?","Si|No|Solo de noche|Solo de día","Así ve venir los vehículos."],
    [3,"¿El peatón en ruta debe caminar en el mismo sentido que los vehículos?","No|Si|De noche|Con lluvia","Debe ir en sentido contrario."],
    [3,"¿Por dónde camina el peatón en una ruta?","Por la banquina, de frente al tránsito|Por el carril derecho|Por la línea central|Por la banquina, de espaldas","Sentido contrario al tránsito adyacente."],
  ], // 13
  [
    [2,"¿Qué define la prioridad en una esquina sin señales?","Venir por la derecha|El tamaño del vehículo|La velocidad|La bocina","Sólo manda el de la derecha."],
    [3,"¿Los camiones tienen prioridad por su tamaño?","No|Si|En avenidas|De noche","La prioridad la da venir por la derecha, no el tamaño."],
    [3,"¿Una bicicleta que viene por la derecha tiene prioridad?","Si|No|Solo de día|Solo si va rápido","Ni la velocidad ni el tamaño cambian la regla."],
  ], // 14
  [
    [2,"¿El que sale de una calle secundaria por la derecha tiene prioridad sobre la avenida?","No|Si|De noche|En motocicleta","La vía principal tiene prioridad."],
    [3,"¿Quién tiene prioridad entre una ruta y un camino de tierra?","El de la ruta|El del camino de tierra|El más chico|El que frene último","Principal sobre secundaria."],
    [3,"¿Cuándo puede tener prioridad el que viene por la izquierda?","Cuando circula por la vía principal|Cuando es un camión|Cuando va más rápido|Nunca","La jerarquía de la vía puede pesar más que la derecha."],
  ], // 15
  [
    [2,"¿En una cuesta angosta cede el que desciende?","Si|No, el que sube|El más chico|El más lento","Prioridad al que asciende."],
    [3,"Entre dos motocicletas en una pendiente angosta, ¿cuál tiene prioridad?","La que sube|La que baja|La de la derecha|La más rápida","Asciende = prioridad."],
    [3,"¿Qué vehículo tiene prioridad en una pendiente?","El que sube|El que baja|El camión|El que haga luces","La guía sólo mira quién asciende."],
  ], // 16
  [
    [3,"¿La prioridad de la derecha se aplica contra quien cruza las vías?","No|Si|En motocicleta|De día","Él tiene prioridad."],
    [3,"¿Cuándo se aplica la prioridad de la derecha?","En una esquina sin señales|En un paso a nivel|Ante una ambulancia|Al entrar a una rotonda","En las otras hay una regla específica."],
    [3,"¿Cuándo pierde la prioridad el que viene por la derecha?","Cuando se incorpora a la vía|Cuando es más chico|Cuando va más lento|Cuando no toca bocina","Incorporarse a tu vía le quita la prioridad."],
  ], // 17
];

V.semaforos = [
  [
    [2,"¿La luz verde con amarilla intermitente avisa de un vehículo en emergencia?","Si|No|Solo de noche|Solo en rutas","Según la guía."],
    [3,"¿La luz verde con amarilla intermitente significa que el semáforo está roto?","No|Si|Solo de noche|Solo con lluvia","Avisa de un vehículo de emergencia."],
    [3,"¿Cómo avisa un semáforo que circula un vehículo en emergencia?","Con verde y amarilla intermitente|Con rojo intermitente|Con amarilla sola|Con todas las luces","No confundir con el amarillo intermitente solo."],
  ], // 0
  [
    [1,"¿Qué se debe hacer ante una luz amarilla intermitente?","Circular con precaución|Esperar el verde|Acelerar|Retroceder","Cruce peligroso o semáforo que no funciona bien."],
    [2,"¿Hay que detenerse obligatoriamente ante la amarilla intermitente?","No, circular con precaución|Si|Solo de noche|Solo en avenidas","Precaución."],
    [3,"¿Qué diferencia a la amarilla de la roja intermitente?","Con amarilla se circula con precaución y con roja se detiene|Ambas obligan a detenerse|Con amarilla se detiene y con roja se avanza|No hay diferencia","Rojo intermitente funciona como un PARE."],
  ], // 1
  [
    [1,"¿Qué se debe hacer ante una luz roja intermitente?","Detenerse, observar y continuar|Esperar el verde|Reducir y pasar|Girar","Y seguir sólo si no hay peligro."],
    [2,"¿Se puede pasar una roja intermitente sin detenerse?","No|Si|Si no viene nadie|En motocicleta","La detención debe ser total."],
    [3,"Detenido ante una roja intermitente sin peligro, ¿qué se hace?","Se continúa la marcha|Se espera el verde|Se espera a un agente|Se retrocede","No hay que esperar el verde."],
  ], // 2
  [
    [2,"¿La roja intermitente obliga a lo mismo que un PARE?","Si|No|Solo de noche|Solo en rutas","Detención total."],
    [3,"¿La roja intermitente equivale a ceda el paso?","No, a PARE|Si|No, a contramano|No, a precaución","Exige detenerse totalmente."],
    [3,"¿Ante qué luz se actúa igual que ante un PARE?","Roja intermitente|Amarilla intermitente|Verde|Amarilla fija","Frenar del todo, mirar y seguir."],
  ], // 3
  [
    [1,"¿En un semáforo conviene pegarse al vehículo de adelante?","No|Si|En motocicleta|Con mucho tránsito","Dejá distancia para salir en una sola maniobra."],
    [2,"¿Cuánto espacio se deja al detenerse detrás de otro vehículo?","El necesario para salir en una maniobra|El mínimo posible|Un metro exacto|30 metros","Si no arranca, tenés que poder salir."],
    [3,"¿Para qué se deja espacio en el semáforo?","Para salir en una sola maniobra|Para que pasen motos|Para estacionar|Para acelerar antes","Una sola maniobra, sin retroceder."],
  ], // 4
  [
    [2,"¿Con luz verde se puede quedar detenido en la bocacalle?","No|Si|Por poco tiempo|En motocicleta","No está permitido iniciar el cruce."],
    [2,"¿Qué se debe hacer si la salida del cruce está ocupada?","Esperar antes del cruce|Avanzar hasta el medio|Usar la senda peatonal|Pasar por la mano contraria","Sólo se cruza si se puede completar."],
    [3,"¿Cuándo no se debe iniciar el cruce con luz verde?","Cuando no se puede completar|Cuando se va en moto|Cuando es de día|Cuando no hay peatones","El verde no autoriza a quedar trabado."],
  ], // 5
  [
    [2,"¿Se debe completar el cruce si aparece el amarillo dentro de la bocacalle?","Si|No|Solo en motocicleta|Solo en avenidas","Detenerte obstruiría."],
    [3,"¿Se debe frenar en medio del cruce al aparecer el amarillo?","No|Si|Si no viene nadie|De noche","No obstruir."],
    [3,"¿Por qué no se frena en medio del cruce?","Porque se obstruye el cruce|Porque el amarillo da prioridad|Porque gasta los frenos|Porque el rojo tarda mucho","Completar y despejar."],
  ], // 6
  [
    [1,"¿Con verde, quién tiene prioridad si un peatón no terminó de cruzar?","El peatón|El vehículo|El más rápido|La motocicleta","No se inicia el cruce."],
    [2,"¿La luz verde permite avanzar aunque haya peatones terminando el cruce?","No|Si|Con bocina|En avenidas","Primero deben completar el cruce."],
    [3,"¿Aún con semáforo verde, qué precaución se debe tomar antes de arrancar?","Que no queden peatones ni vehículos cruzando|Ninguna|Tocar bocina|Acelerar para despejar","Vale para peatones y vehículos."],
  ], // 7
  [
    [3,"¿Con flecha verde de giro a la izquierda el peatón tiene prioridad?","No|Si|Solo de día|Solo en calles","Por eso el peatón no tiene prioridad."],
    [3,"¿Al girar a la derecha con semáforo se debe ceder el paso al peatón?","Si|No|Solo en avenidas|Solo de noche","Con la flecha habilitada su semáforo está en rojo."],
    [3,"¿Cuándo el peatón no tiene prioridad?","En giros a la izquierda con semáforo para vehículos en avenidas|Al girar a la derecha|Con amarilla intermitente|Cuando el vehículo es una moto","En el resto de los semáforos la prioridad es del peatón."],
  ], // 8
  [
    [1,"¿Se debe frenar con amarillo si todavía no se entró al cruce?","Si|No|Solo de noche|Solo en avenidas","No se inicia el cruce en amarillo."],
    [2,"¿Se debe acelerar al ver la luz amarilla?","No|Si|En motocicleta|Si no viene nadie","Hay distancia para detenerse."],
    [3,"¿Qué indica la luz amarilla antes del cruce?","Detenerse|Avanzar|Acelerar|Girar","La clave es si ya entraste."],
  ], // 9
];

})(window.VARIANTES = window.VARIANTES || {});
