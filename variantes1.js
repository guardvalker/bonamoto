// Variantes de las preguntas de preguntas.js (documentación, normas, acompañante).
//
// VARIANTES.tema[i] = versiones alternativas de PREGUNTAS.tema[i] (misma regla, otra situación).
// Formato: [nivel 1-3, texto, "correcta|mala|mala|mala", explicación]
// El id de cada variante es "tema:i.posición": agregar SIEMPRE al final, sin reordenar.
(function (V) {
V.documentacion = [
  [
    [1,"¿Cuál es la documentación personal obligatoria del conductor?","Licencia de conducir y DNI|Licencia de conducir y cédula verde|DNI y seguro|Cédula verde y V.T.V.","Personales: Licencia de Conducir y DNI. La cédula verde, el seguro y la VTV son del vehículo."],
    [2,"¿Alcanza con llevar solamente la licencia de conducir como documentación personal?","No, también el DNI|Sí|Sí, si está vigente|No, también la partida de nacimiento","La guía pide las dos cosas: Licencia de Conducir y DNI."],
    [3,"¿Es obligatorio llevar el DNI al conducir?","Si|No|Solo en ruta|Solo si no tiene licencia","La documentación personal son dos cosas: licencia y DNI."],
  ], // 0
  [
    [1,"¿Qué documentación de la motocicleta se debe llevar?","Patente, seguro, cédula verde y V.T.V.|Licencia de conducir y DNI|Cédula verde y factura de compra|Seguro y manual","Del vehículo: patente, seguro, Cédula Verde y VTV si corresponde. Licencia y DNI son personales."],
    [2,"¿Cuál de estos documentos es del vehículo?","Cédula verde|Licencia de conducir|DNI|Certificado de domicilio","La licencia es documentación personal, igual que el DNI."],
    [3,"¿Qué documentos son del vehículo?","Cédula verde, seguro y patente|Cédula verde, DNI y seguro|Licencia de conducir, V.T.V. y patente|Seguro, licencia de conducir y DNI","DNI y licencia son de la persona, no del vehículo."],
  ], // 1
  [
    [1,"¿Una motocicleta 0 km necesita V.T.V.?","No, recién al año|Sí, desde el primer día|Sí, a los 1.000 km|No, recién a los cinco años","La VTV se exige al tener un año desde 0 km."],
    [2,"¿A los cuántos años desde 0 km se exige la V.T.V.?","1 año|2 años|3 años|5 años","Según la guía se exige al año desde 0 km."],
    [3,"¿Es obligatoria la V.T.V. en una motocicleta con más de un año?","Si|No|Solo si circula por autopista|Solo si superó los 10.000 km","Lo que cuenta es el año desde 0 km, no los kilómetros recorridos."],
  ], // 2
  [
    [1,"¿Qué cobertura mínima debe tener el seguro de la motocicleta?","Responsabilidad civil hacia terceros|Todo riesgo|Robo e incendio|Daños propios","El mínimo obligatorio es la responsabilidad civil."],
    [2,"¿Para circular alcanza con un seguro contra robo?","No|Si|Solo en calles|Solo de día","Lo obligatorio es cubrir los daños a terceros (responsabilidad civil)."],
    [3,"¿Es obligatorio tener seguro de responsabilidad civil?","Si|No|Solo en rutas|Solo si lleva acompañante","Sin responsabilidad civil no estás cubierto ante daños a terceros."],
  ], // 3
  [
    [1,"¿A quiénes cubre el seguro obligatorio?","A terceros, transportados o no|Solo a peatones|Solo a otros vehículos|Solo al conductor","Terceros transportados o no: también quien viaja con vos."],
    [2,"¿El acompañante se considera un tercero para el seguro?","Si|No|Solo si es familiar|Solo si es mayor de 18","El acompañante es un tercero transportado y debe estar cubierto."],
    [3,"¿Qué daños cubre el seguro obligatorio?","Los causados a terceros|Los del propio vehículo|El robo de la moto|El incendio de la moto","La responsabilidad civil alcanza a los terceros, viajen o no en tu vehículo."],
  ], // 4
  [
    [1,"¿Cuál de estos papeles no hace falta llevar?","Factura de compra|Cédula verde|Seguro|Licencia de conducir","La factura no está en la lista de documentación obligatoria."],
    [2,"¿Es obligatorio llevar el certificado de domicilio?","No|Si|Solo en ruta|Solo si se mudó","No figura: se piden licencia, DNI, patente, seguro, cédula verde y VTV."],
    [3,"¿Qué documento no exige el control de tránsito?","Título de propiedad|Comprobante de patente|Cédula verde|DNI","El título no está en la lista; la cédula verde sí."],
  ], // 5
  [
    [2,"¿Qué no es obligatorio durante el primer año de la motocicleta?","V.T.V.|Seguro|Licencia de conducir|Cédula verde","La VTV se exige recién al año."],
    [3,"¿A una motocicleta con 10 meses se le exige V.T.V.?","No|Si|Solo en ruta|Solo si tiene más de 5.000 km","Recién al cumplir un año desde 0 km."],
    [3,"¿A qué motocicleta se le exige V.T.V.?","A la de 2 años|A la de 3 meses|A la de 11 meses|A ninguna","La VTV corresponde a partir del año desde 0 km: la B ya lo pasó, la A no."],
  ], // 6
  [
    [2,"¿Qué número tiene la ley nacional de tránsito?","Ley 24.449|Ley 24.944|Ley 13.927|Ley 26.363","Nacional: 24.449. Provincial: 13.927."],
    [3,"¿La ley 13.927 es la ley nacional de tránsito?","No, es la provincial|Si|No, es municipal|No, es la del seguro","La 13.927 es la provincial; la nacional es la 24.449."],
    [3,"¿De qué jurisdicción es la ley 24.449?","Nacional|Provincial|Municipal|De la Ciudad de Buenos Aires","24.449 es la Ley Nacional de Tránsito."],
  ], // 7
  [
    [2,"¿Qué número tiene la ley de tránsito de la Provincia de Buenos Aires?","Ley 13.927|Ley 13.297|Ley 24.449|Ley 24.944","Provincial: 13.927."],
    [3,"¿La ley 24.449 es la ley provincial de tránsito?","No, es la nacional|Si|No, es municipal|No, es la de seguridad vial provincial","Esa es la nacional. La provincial es la 13.927."],
    [3,"¿De qué jurisdicción es la ley 13.927?","Provincial|Nacional|Municipal|De la Ciudad de Buenos Aires","Provincial: 13.927. Cuidado con los números dados vuelta."],
  ], // 8
  [
    [3,"¿Qué leyes de tránsito rigen en la Provincia de Buenos Aires?","La 24.449 y la 13.927|Solo la 24.449|Solo la 13.927|La 26.363 y la 11.430","Nacional 24.449, provincial 13.927."],
    [3,"¿La ley 24.449 es la nacional?","Si|No, es provincial|No, es municipal|No, está derogada","Es al revés."],
    [3,"¿Cuál de estas afirmaciones es falsa?","La 13.927 es ley nacional|La 24.449 es ley nacional|La 13.927 es ley provincial|La 24.449 es la Ley de Tránsito","La 13.927 es provincial, no nacional."],
  ], // 9
  [
    [1,"¿Qué documento es obligatorio para poder manejar una motocicleta?","Licencia de conducir|Cédula verde|DNI|V.T.V.","La licencia habilita a la persona."],
    [2,"¿Se puede conducir solo con la cédula verde?","No|Si|Solo con permiso del dueño|Solo en calles","La cédula verde identifica al vehículo; no habilita a nadie a manejar."],
    [3,"¿Se puede conducir sin licencia llevando DNI y seguro?","No|Si|Solo de día|Solo cerca del domicilio","Ningún papel del vehículo reemplaza tu licencia."],
  ], // 10
];

V.normas = [
  [
    [1,"¿Qué tiene mayor prioridad en un cruce?","La indicación del agente de tránsito|El semáforo|La regla de la derecha|El cartel de PARE","Primero la autoridad, después las señales, después las reglamentaciones."],
    [2,"¿Las señales están por encima de la autoridad de control?","No|Si|Solo los semáforos|Solo de noche","La autoridad está primero."],
    [3,"Si un agente indica avanzar en un cartel de PARE, ¿qué se debe hacer?","Avanzar|Detenerse igual|Esperar que el agente se retire|Dar marcha atrás","Autoridad primero, señales después."],
  ], // 0
  [
    [2,"¿Cuál es el orden correcto de cumplimiento?","Autoridad, señales, ley|Señales, autoridad, ley|Ley, señales, autoridad|Autoridad, ley, señales","Es autoridad, señales y reglamentaciones."],
    [2,"¿Cuál es el orden de prioridad?","Agente, semáforo, reglas generales|Semáforo, agente, reglas generales|Reglas generales, semáforo, agente|Agente, reglas generales, semáforo","Autoridad, señales, reglamentaciones."],
    [3,"¿Qué se encuentra en último lugar de prioridad?","La ley|Las señales|La autoridad|El semáforo","Las reglas generales ceden ante señales y autoridad."],
  ], // 1
  [
    [2,"Con semáforo en rojo, si el agente indica avanzar, ¿qué se debe hacer?","Avanzar|Esperar el verde|Retroceder|Estacionar","La indicación de la autoridad prevalece."],
    [3,"¿Con luz verde se puede ignorar la orden de un agente?","No|Si|Solo en avenidas|Solo en motocicleta","La autoridad manda sobre el semáforo."],
    [3,"¿Qué vale más, el semáforo o el agente de tránsito?","El agente de tránsito|El semáforo|Valen lo mismo|El que se vea primero","La autoridad vale para todos los vehículos."],
  ], // 2
  [
    [2,"¿Quien viene por la derecha tiene prioridad aunque tenga cartel de PARE?","No|Si|Solo las motocicletas|Solo de noche","Señales antes que reglamentaciones."],
    [3,"¿La prioridad de la derecha anula las señales de tránsito?","No|Si|Solo en calles|Solo en avenidas","Es al revés: la señal está por encima."],
    [3,"¿Qué se debe hacer ante un cartel de PARE aunque se venga por la derecha?","Detener la marcha|Avanzar|Tocar bocina y pasar|Acelerar","Las señales le ganan a la regla general."],
  ], // 3
  [
    [1,"¿En un camino sin señales rige la ley de tránsito?","Si|No|Solo de día|Solo si es pavimentado","Siempre debe respetarse, haya o no carteles."],
    [2,"¿Qué velocidad máxima rige en una calle sin carteles?","La que establece la ley|No hay límite|La que elija el conductor|La de la autopista más cercana","Que no haya cartel no elimina las reglas."],
    [3,"¿Se puede estacionar sobre la senda peatonal si no hay cartel que lo prohíba?","No|Si|Por cinco minutos|Si no hay peatones","Las reglas generales rigen sin necesidad de cartel."],
  ], // 4
  [
    [1,"¿A qué se llama manejo defensivo?","A ceder un derecho para cuidar la integridad|A exigir siempre la prioridad|A manejar rápido para alejarse|A tocar bocina en los cruces","Primero tu integridad."],
    [2,"¿El manejo defensivo consiste en hacer valer siempre la prioridad?","No|Si|Solo en motocicleta|Solo en avenidas","Es lo contrario: se cede el derecho en pro de la integridad."],
    [3,"¿Cuál es un ejemplo de manejo defensivo?","Frenar aunque se tenga prioridad|Avanzar porque se tiene prioridad|Acelerar para pasar primero|Tocar bocina y no frenar","Tener razón no evita el golpe."],
  ], // 5
  [
    [2,"¿Se debe ceder el paso a quien no respeta nuestra prioridad?","Si|No|Solo a camiones|Solo a colectivos","Ceder tu derecho para cuidarte."],
    [3,"¿Tener prioridad obliga a avanzar aunque el otro no frene?","No|Si|Solo en avenidas|Solo de día","Se cede el derecho propio para evitar el daño."],
    [3,"¿Qué es lo correcto si un vehículo avanza sin respetar nuestra prioridad?","Reducir y cederle el paso|Mantener la velocidad|Esquivarlo sin frenar|Hacer luces y seguir","La prioridad no te protege del golpe."],
  ], // 6
  [
    [1,"¿Cuál es la pena por participar en una picada?","Arresto de 30 a 60 días|Solo multa|Arresto de 3 a 6 días|Curso de educación vial","Picadas: 30 a 60 días de arresto."],
    [2,"¿Correr picadas se sanciona con arresto?","Si|No|Solo si hay choque|Solo si es en ruta","Rige para quien corre picadas, sea cual sea el vehículo."],
    [3,"¿Cuál es el máximo de arresto por correr picadas?","60 días|30 días|90 días|45 días","El rango es de 30 a 60 días."],
  ], // 7
  [
    [2,"¿Desde cuántos días de arresto se sanciona una picada?","30|15|60|90","Va de 30 a 60 días."],
    [3,"¿Se puede sancionar una picada con solo 10 días de arresto?","No|Si|Si es la primera vez|Si no hubo daños","El mínimo es de 30 días."],
    [3,"¿Cuál de estos arrestos está fuera del rango por picadas?","20 días|30 días|45 días|60 días","El mínimo es 30 y el máximo 60."],
  ], // 8
  [
    [1,"¿A partir de qué edad corresponde la sanción de arresto?","18|16|21|25","A partir de los 18."],
    [3,"¿Se puede aplicar arresto a un conductor de 17 años?","No|Si|Si hubo choque|Si tiene licencia","El arresto se aplica a partir de los 18 años."],
    [3,"¿Se puede aplicar arresto a un conductor de 19 años?","Si|No|Solo desde los 21|Solo si hubo heridos","Arresto: desde los 18 años."],
  ], // 9
  [
    [1,"¿Está permitido hablar por celular con el intercomunicador del casco?","No|Si|Si el volumen es bajo|Si es urgente","Se prohíbe el celular incluso con manos libres."],
    [2,"¿El sistema manos libres está permitido mientras se conduce?","No|Si|Solo de día|Solo a menos de 40 km/h","Está prohibido, inclusive el manos libres."],
    [3,"¿Cuándo se puede usar el celular?","Con el vehículo estacionado|Circulando despacio|Con manos libres|En los semáforos","La prohibición es mientras se conduce, aunque sea manos libres y a baja velocidad."],
  ], // 10
  [
    [2,"¿Pueden dos motociclistas hablar por intercomunicador mientras circulan?","No|Si|Si van a menos de 40 km/h|Si usan un solo oído","La prohibición es total."],
    [2,"¿Están prohibidos los elementos de intercomunicación auditiva?","Si|No|Solo en rutas|Solo de noche","Está prohibido cualquier elemento de intercomunicación auditiva."],
    [3,"¿Se puede usar un auricular en un solo oído?","No|Si|Si es por trabajo|Si no se toca el celular","No hay excepción por usar un solo oído o por trabajo."],
  ], // 11
  [
    [1,"¿Se puede tocar bocina sin necesidad en la ciudad?","No|Si|Solo de día|Solo en avenidas","En zona urbana se prohíbe su uso indebido."],
    [2,"¿Se puede tocar bocina para apurar a otro vehículo?","No|Si|Un solo toque|Solo en motocicleta","La bocina no es para apurar."],
    [3,"¿Cuál es un uso correcto de la bocina en la ciudad?","Advertir un peligro cuando es indispensable|Saludar|Avisar que cambió el semáforo|Tocar en cada bocacalle","Sólo para advertir en caso indispensable."],
  ], // 12
  [
    [2,"¿Se permite la bocina en zona rural?","Si|No|Solo de día|Solo para saludar","Es lo que dice la guía."],
    [3,"¿La bocina está prohibida en todos los casos?","No|Si|Si, en zona rural|Si, en motocicletas","En zona rural está permitida."],
    [3,"¿Qué es correcto sobre la bocina en zona urbana?","Se prohíbe su uso indebido|Está prohibida sin excepción|Se usa libremente|Es obligatoria en las esquinas","Indebido no significa nunca."],
  ], // 13
  [
    [1,"¿Cuál es el límite de alcoholemia para el motociclista?","0 g/l|0,5 g/l|0,2 g/l|1 g/l","Tolerancia cero."],
    [2,"¿Se puede conducir una motocicleta con 0,2 g/l de alcohol?","No|Si|Solo en calles|Solo de día","Según la guía no se permite ningún residuo al conducir."],
    [3,"¿Rige la tolerancia cero de alcohol para conducir?","Si|No|Solo para profesionales|Solo para menores de 21","No está permitido conducir con ningún residuo de alcohol."],
  ], // 14
  [
    [1,"¿Se puede conducir después de tomar una copa de vino?","No|Si|Si se comió antes|Si el viaje es corto","Tolerancia cero: ni una copa."],
    [2,"¿Qué se debe hacer después de haber tomado alcohol?","No conducir|Conducir despacio|Tomar café y conducir|Conducir solo por calles","Ningún residuo de alcohol está permitido."],
    [3,"¿Se puede conducir unas pocas cuadras habiendo tomado alcohol?","No|Si|Si se siente bien|Si no toma avenidas","Ni la distancia ni la sensación cambian la regla."],
  ], // 15
  [
    [2,"¿Se puede conducir al día siguiente si todavía queda alcohol en sangre?","No|Si|Si pasaron 8 horas|Si tomó café","Ningún residuo está permitido."],
    [3,"¿Está permitido algún residuo de alcohol en sangre?","No|Si|Hasta 0,2 g/l|Hasta 0,5 g/l","La tolerancia es cero."],
    [3,"¿Se puede conducir con 0,1 g/l de alcoholemia?","No|Si|Solo sin acompañante|Solo por calles","Tolerancia cero significa cero."],
  ], // 16
  [
    [2,"¿Quién es el responsable civil por un menor que conduce?","El padre o tutor que lo autorizó|El propio menor|La aseguradora solamente|El otro conductor","Responde quien firmó la autorización."],
    [3,"¿El menor con licencia es el responsable civil de sus accidentes?","No, quien lo autorizó|Si|No, el dueño del otro vehículo|No, la Municipalidad","Es quien firmó la autorización: padre o tutor."],
    [3,"¿Qué responsabilidad tiene quien autoriza la licencia de un menor?","Responde civilmente|Ninguna|Va arrestado siempre|Solo paga las multas","Manda la firma de la autorización."],
  ], // 17
  [
    [2,"¿\"Culposo\" significa que hubo intención de dañar?","No|Si|Solo si hay heridos|Solo si hay muertos","Es al revés: no hubo intención."],
    [2,"¿Cómo se llama el daño causado sin intención?","Culposo|Doloso|Intencional|Inevitable","Sin intención: culposo."],
    [3,"¿Cuál de estos hechos no es culposo?","Chocar a propósito|Chocar por distracción|Atropellar sin querer|Calcular mal una distancia","Si hay intención, deja de ser culposo."],
  ], // 18
  [
    [2,"¿Qué es un accidente por distracción?","Culposo|Doloso|Intencional|Sin culpables","Hay responsabilidad pero no intención."],
    [3,"¿El daño sin intención libera de responsabilidad?","No|Si|Si hay seguro|Si no hubo heridos","Es culposo: no hubo intención, pero sí responsabilidad."],
    [3,"¿Qué quiere decir que un hecho fue culposo?","No hubo intención de dañar|Nadie tuvo la culpa|Hubo intención de dañar|La culpa fue de la víctima","La palabra confunde: culposo no es «a propósito»."],
  ], // 19
  [
    [1,"¿Se puede escuchar música con auriculares manejando la motocicleta?","No|Si|Con volumen bajo|En autopista","Los intercomunicadores auditivos están prohibidos al conducir."],
    [2,"¿De día se pueden usar auriculares en la motocicleta?","No|Si|Solo uno|Solo en calles","No hay excepción de horario."],
    [3,"¿Los auriculares debajo del casco están permitidos?","No|Si|Si no atiende llamadas|Si se colocan detenido","Lo que se prohíbe es usarlos al conducir."],
  ], // 20
];

V.acompanante = [
  [
    [1,"¿Cuántos acompañantes puede llevar una moto de gran cilindrada?","Uno|Dos|Tres|Ninguno","Uno solo, sea cual sea el tamaño de la moto."],
    [2,"¿Se puede llevar dos acompañantes en la motocicleta?","No|Si|Si son menores|Solo en trayectos cortos","No se puede llevar más de un acompañante."],
    [3,"¿Cuántas personas pueden viajar como máximo en una motocicleta?","Dos|Una|Tres|Cuatro","Quien conduce más un solo acompañante."],
  ], // 0
  [
    [1,"¿El acompañante debe ir detrás del conductor?","Si|No|Solo los adultos|Solo en ruta","Siempre detrás."],
    [2,"¿Se puede llevar al acompañante delante del conductor?","No|Si|Si es de baja estatura|Solo en la ciudad","El acompañante va detrás del conductor."],
    [3,"¿Cómo se debe transportar al acompañante?","Sentado detrás del conductor|Sentado delante|Parado atrás|De costado","Uno solo y detrás."],
  ], // 1
  [
    [1,"¿Se puede llevar carga entre el conductor y el manubrio?","No|Si|Si es liviana|En trayectos cortos","Entre el manubrio y el acompañante no va ningún elemento."],
    [2,"¿Se puede llevar un bolso sobre el tanque?","No|Si|Si es chico|Si no molesta","No se debe transportar nada entre el manubrio y el acompañante."],
    [3,"¿Dónde se debe llevar el equipaje?","En maletas laterales|Sobre el tanque|Colgado del manubrio|Entre los ocupantes","Nada entre el manubrio y el acompañante; el peso va en los laterales."],
  ], // 2
  [
    [1,"¿Cuántas manos se deben tener en el manubrio?","Las dos|Una|La derecha|La que sea más cómoda","Manubrio con ambas manos."],
    [2,"¿Se puede conducir con una sola mano a baja velocidad?","No|Si|Solo con la derecha|Solo en calles","Es obligatorio tomar el manubrio con las dos manos."],
    [3,"¿Está permitido soltar una mano del manubrio al circular?","No|Si|Por unos segundos|Si la calle está vacía","Al conducir, siempre las dos manos."],
  ], // 3
  [
    [1,"¿Un menor puede viajar en moto si usa casco?","No|Si|Solo en calles|Solo con sus padres","La guía indica que los menores no pueden ser acompañantes."],
    [2,"¿Por qué un menor no puede usar un casco de adulto?","Porque uno grande puede provocar lesiones serias|Porque pesa poco|Porque es más caro|Porque no lleva chaleco","Los cascos grandes no protegen."],
    [3,"¿Está permitido llevar un niño a la escuela en moto?","No|Si|Con casco XS|Si son pocas cuadras","Ni el talle ni la distancia cambian la regla."],
  ], // 4
  [
    [1,"¿Cuántos acompañantes puede llevar un ciclomotor de 50 cc?","Ninguno|Uno|Dos|Un menor","Ni acompañante ni más de 40 kg de carga."],
    [3,"¿Se puede llevar acompañante en un ciclomotor si usa casco?","No|Si|Si es liviano|Solo en calles","Los ciclomotores no llevan acompañante."],
    [3,"¿Qué vehículo no puede llevar acompañante?","El ciclomotor de 50 cc|La moto de 150 cc|La moto de 250 cc|La moto de 600 cc","Ciclomotor: sin acompañante."],
  ], // 5
  [
    [2,"¿Cuántos kilos puede cargar un ciclomotor?","40 kg|30 kg|50 kg|80 kg","Carga máxima: 40 kg."],
    [3,"¿Un ciclomotor puede cargar 45 kg?","No|Si|Si van en maletas|Si no lleva acompañante","No puede superar los 40 kg."],
    [3,"¿Se puede cargar 50 kg en un ciclomotor de 50 cc?","No|Si|Repartidos a los costados|En trayectos cortos","El límite es sobre la carga total."],
  ], // 6
  [
    [2,"¿Un ciclomotor puede llevar acompañante si no lleva carga?","No|Si|Si es un menor|Solo de día","No puede llevar acompañante en ningún caso."],
    [3,"¿Qué puede transportar un ciclomotor?","Hasta 40 kg de carga|Un acompañante|Un acompañante y 20 kg|Hasta 60 kg de carga","Sin acompañante y hasta 40 kg."],
    [3,"¿Qué carga está permitida en un ciclomotor?","35 kg|45 kg|50 kg|60 kg","Sólo quien conduce, con hasta 40 kg."],
  ], // 7
  [
    [1,"¿Dónde se lleva el equipaje en la motocicleta?","En maletas a los costados|Sobre el tanque|En el manubrio|En el espejo","El peso se distribuye en los laterales."],
    [2,"¿Se puede colgar la carga de un solo lado?","No|Si|Si es liviana|En la ciudad","Se distribuye en los laterales para mantener el equilibrio."],
    [3,"¿Cómo se reparten dos bultos iguales?","Uno en cada maleta lateral|Los dos a la derecha|Los dos a la izquierda|Uno sobre el tanque","Peso repartido y nada delante del conductor."],
  ], // 8
  [
    [1,"¿Se puede agarrar con la mano a un colectivo para avanzar?","No|Si|En subidas|A paso de hombre","No se puede circular asido a otro vehículo."],
    [2,"¿Se puede ir sujeto a otro vehículo con una correa?","No|Si|Si es corta|En calles","Está prohibido con la mano u otro objeto."],
    [3,"¿Qué está prohibido?","Circular asido a otro vehículo|Circular a distancia prudente|Adelantar por la izquierda|Llevar maletas","Asido con cualquier objeto también está prohibido."],
  ], // 9
  [
    [2,"¿Puede un auto remolcar a una moto conducida?","No|Si|Hasta la estación de servicio|Con las balizas puestas","Ni con la mano ni con otro objeto."],
    [3,"¿Se puede remolcar una moto despacio con su conductor arriba?","No|Si|De día|En calles","Circular asido a otro vehículo está prohibido."],
    [3,"¿Puede una moto empujar a otra mientras circulan?","No|Si|A menos de 20 km/h|Si no la agarra","La prohibición alcanza el enganche entre vehículos."],
  ], // 10
  [
    [2,"¿Qué motocicleta circula correctamente?","La que lleva un acompañante detrás|La que lleva dos acompañantes|La que lleva un acompañante delante|La que lleva un menor","Un acompañante detrás y la carga a los lados."],
    [3,"¿Puede el acompañante llevar un bulto apoyado en el manubrio?","No|Si|Si es liviano|En trayectos cortos","No va ningún elemento entre el manubrio y el acompañante, pese lo que pese."],
    [3,"¿Cuántos acompañantes adultos están permitidos y dónde?","Uno, detrás del conductor|Uno, delante del conductor|Dos, detrás del conductor|Ninguno","Cada una de las otras rompe una regla."],
  ], // 11
];

})(window.VARIANTES = window.VARIANTES || {});
