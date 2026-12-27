// Variantes de las preguntas de preguntas.js (documentación, normas, acompañante).
//
// VARIANTES.tema[i] = versiones alternativas de PREGUNTAS.tema[i] (misma regla, otra situación).
// Formato: [nivel 1-4, texto, "correcta|mala|mala|mala", explicación]
//   - Verdadero/falso: [nivel, afirmación, true|false, explicación]
// El id de cada variante es "tema:i.posición": agregar SIEMPRE al final, sin reordenar.
(function (V) {
V.documentacion = [
  [ // 0 documentación personal
    [1, "Un inspector te pide tus documentos personales (no los del vehículo). ¿Cuáles le tenés que mostrar?", "Licencia de conducir y DNI|Licencia de conducir y cédula verde|DNI y comprobante de seguro|Cédula verde y VTV", "Personales: Licencia de Conducir y DNI. La cédula verde, el seguro y la VTV son del vehículo."],
    [2, "Con la licencia de conducir alcanza como documentación personal: no hace falta llevar el DNI.", false, "La guía pide las dos cosas: Licencia de Conducir y DNI."],
    [4, "Una conductora lleva licencia, cédula verde, seguro, patente y VTV, pero dejó el DNI en su casa. ¿Cumple con la documentación obligatoria?", "No: le falta el DNI, que es parte de la documentación personal|Sí: la licencia reemplaza al DNI como documento personal|Sí: con la cédula verde queda identificada ante el control|No: le falta el título de propiedad, que es un documento personal", "La documentación personal son dos cosas: licencia y DNI."],
  ],
  [ // 1 documentación del vehículo
    [1, "Vas a salir en moto. ¿Qué documentación del vehículo tenés que llevar?", "Comprobante de patente, seguro, cédula verde y VTV (si corresponde)|Licencia de conducir y DNI|Cédula verde y factura de compra|Seguro y manual del fabricante", "Del vehículo: patente, seguro, Cédula Verde y VTV si corresponde. Licencia y DNI son personales."],
    [2, "La licencia de conducir forma parte de la documentación del vehículo.", false, "La licencia es documentación personal, igual que el DNI."],
    [4, "¿En cuál de estas listas son TODOS documentos del vehículo?", "Cédula verde, comprobante de seguro y comprobante de patente|Cédula verde, DNI y seguro|Licencia de conducir, VTV y patente|Seguro, licencia de conducir y cédula verde", "DNI y licencia son de la persona, no del vehículo."],
  ],
  [ // 2 VTV
    [1, "Tu moto es 0 km y la acabás de retirar de la concesionaria. ¿Ya necesitás la VTV?", "No, se exige al cumplir un año desde 0 km|Sí, desde el primer día|Sí, a partir de los 1.000 km|No, recién a los cinco años", "La VTV se exige al tener un año desde 0 km."],
    [2, "La VTV recién es obligatoria cuando el vehículo cumple dos años desde 0 km.", false, "Según la guía se exige al año desde 0 km."],
    [4, "Una moto salió 0 km hace 14 meses y casi no se usó: tiene 300 km. ¿Tiene que tener VTV?", "Sí, porque ya pasó un año desde 0 km|No, porque tiene muy pocos kilómetros|No, recién a los dos años|Sólo si va a circular por autopista", "Lo que cuenta es el año desde 0 km, no los kilómetros recorridos."],
  ],
  [ // 3 seguro mínimo
    [1, "Tenés una moto. ¿Qué cobertura mínima tiene que tener tu seguro?", "Responsabilidad civil por daños a terceros, transportados o no|Todo riesgo|Robo e incendio|Daños a tu propio vehículo", "El mínimo obligatorio es la responsabilidad civil."],
    [2, "Un seguro que sólo cubre el robo de tu moto alcanza para circular.", false, "Lo obligatorio es cubrir los daños a terceros (responsabilidad civil)."],
    [4, "Tu seguro cubre robo e incendio de la moto, pero no incluye responsabilidad civil. ¿Podés circular?", "No, falta la cobertura obligatoria de daños a terceros|Sí, cualquier seguro vigente sirve para circular|Sí, siempre que circules sin llevar acompañante|Sí, porque el robo y el incendio son daños a terceros", "Sin responsabilidad civil no estás cubierto ante daños a terceros."],
  ],
  [ // 4 terceros transportados
    [1, "Te caés con la moto y tu acompañante se lastima. ¿El seguro obligatorio tiene que cubrirlo?", "Sí, cubre a terceros transportados o no|No, sólo cubre a los peatones|No, sólo cubre a los otros vehículos|Sólo si usaba chaleco además del casco", "Terceros transportados o no: también quien viaja con vos."],
    [2, "El seguro obligatorio tiene que cubrir los daños a peatones, pero no los del acompañante de una moto.", false, "El acompañante es un tercero transportado y debe estar cubierto."],
    [4, "Con tu moto lastimás a tu acompañante y a un peatón. ¿A quién tiene que cubrir, como mínimo, el seguro obligatorio?", "A los dos, porque cubre terceros transportados o no|Sólo al peatón, porque es el único tercero no transportado|Sólo al acompañante, porque viaja en tu vehículo|A ninguno, salvo que hayas contratado un seguro todo riesgo", "La responsabilidad civil alcanza a los terceros, viajen o no en tu vehículo."],
  ],
  [ // 5 qué NO es documentación
    [1, "¿Cuál de estos papeles NO hace falta llevar al manejar una moto?", "La factura de compra del vehículo|La cédula verde|El comprobante de seguro|La licencia de conducir", "La factura no está en la lista de documentación obligatoria."],
    [2, "El certificado de domicilio es parte de la documentación obligatoria para conducir.", false, "No figura: se piden licencia, DNI, patente, seguro, cédula verde y VTV."],
    [4, "En un control, ¿cuál de estas cosas NO integra la documentación que exige la guía?", "El título de propiedad del vehículo|El comprobante de pago de patente|La cédula verde|El DNI", "El título no está en la lista; la cédula verde sí."],
  ],
  [ // 6 moto de 8 meses
    [2, "Tu moto tiene 6 meses desde 0 km. En un control, ¿qué todavía no te pueden exigir?", "La VTV|El seguro|La licencia de conducir|La cédula verde", "La VTV se exige recién al año."],
    [3, "A una moto con 10 meses desde 0 km ya se le puede exigir la VTV.", false, "Recién al cumplir un año desde 0 km."],
    [4, "Hay dos motos al día con seguro y patente: la A tiene 11 meses desde 0 km y la B, 2 años. ¿A cuál le pueden exigir la VTV?", "Sólo a la B|Sólo a la A|A las dos|A ninguna, porque las motos no hacen VTV", "La VTV corresponde a partir del año desde 0 km: la B ya lo pasó, la A no."],
  ],
  [ // 7 ley nacional
    [2, "La Ley Nacional de Tránsito es la Nº 24.449.", true, "Nacional: 24.449. Provincial: 13.927."],
    [3, "La ley Nº 13.927 es la Ley Nacional de Tránsito.", false, "La 13.927 es la provincial; la nacional es la 24.449."],
    [4, "La ley que fija la prioridad en las rotondas, la Nº 24.449, ¿de qué jurisdicción es?", "Nacional|Provincial (Buenos Aires)|Municipal (Vicente López)|De la Ciudad Autónoma de Buenos Aires", "24.449 es la Ley Nacional de Tránsito."],
  ],
  [ // 8 ley provincial
    [2, "La Ley Provincial de Tránsito de Buenos Aires es la Nº 13.927.", true, "Provincial: 13.927."],
    [3, "La Ley Provincial de Tránsito de Buenos Aires es la Nº 24.449.", false, "Esa es la nacional. La provincial es la 13.927."],
    [4, "¿Qué número corresponde a la ley de tránsito de la Provincia de Buenos Aires?", "13.927|13.297|24.449|24.944", "Provincial: 13.927. Cuidado con los números dados vuelta."],
  ],
  [ // 9 asociaciones
    [3, "Nacional es a 24.449 como provincial es a…", "13.927|24.449|26.363|11.430", "Nacional 24.449, provincial 13.927."],
    [3, "La 24.449 es la ley provincial y la 13.927 es la nacional.", false, "Es al revés."],
    [4, "Elegí la afirmación FALSA sobre las leyes de tránsito.", "La 13.927 rige como ley nacional|La 24.449 es la ley nacional|La 13.927 es la ley provincial|La 24.449 da prioridad a quien ya circula en la rotonda", "La 13.927 es provincial, no nacional."],
  ],
  [ // 10 qué te habilita
    [1, "¿Qué documento demuestra que estás autorizada o autorizado a manejar una moto?", "La licencia de conducir|La cédula verde|El DNI|La VTV", "La licencia habilita a la persona."],
    [2, "La cédula verde te habilita a manejar aunque no tengas licencia de conducir.", false, "La cédula verde identifica al vehículo; no habilita a nadie a manejar."],
    [4, "Te presta la moto un amigo, con cédula verde, seguro y VTV. Vos tenés DNI pero no licencia. ¿Podés manejarla?", "No, la licencia de conducir es obligatoria|Sí, con la cédula verde alcanza para manejarla|Sí, porque el seguro cubre a quien la conduzca|Sí, si el dueño te autoriza y llevás tu DNI", "Ningún papel del vehículo reemplaza tu licencia."],
  ],
];

V.normas = [
  [ // 0 qué se acata primero
    [1, "En un cruce hay un policía dirigiendo, un semáforo y la regla de prioridad. ¿A qué obedecés primero?", "Al policía|Al semáforo|A la regla de prioridad|Al vehículo más grande", "Primero la autoridad, después las señales, después las reglamentaciones."],
    [2, "Las señales de tránsito están por encima de lo que indica un inspector.", false, "La autoridad está primero."],
    [4, "Un cartel dice PARE, pero un agente de tránsito te hace señas para que sigas sin detenerte. ¿Qué hacés?", "Sigo, porque la indicación de la autoridad está por encima del cartel|Me detengo, porque una señal de PARE es obligatoria en todos los casos|Me detengo y recién sigo cuando el agente deje de hacerme señas|Reduzco y decido según quién venga por mi derecha en ese cruce", "Autoridad primero, señales después."],
  ],
  [ // 1 orden de prioridad
    [2, "El orden correcto es: señales, autoridad y reglamentaciones.", false, "Es autoridad, señales y reglamentaciones."],
    [2, "Ordená de mayor a menor jerarquía.", "Policía de tránsito, semáforo, regla general de prioridad|Semáforo, policía de tránsito, regla general de prioridad|Regla general de prioridad, semáforo, policía de tránsito|Policía de tránsito, regla general de prioridad, semáforo", "Autoridad, señales, reglamentaciones."],
    [4, "En la escala de lo que se debe acatar al conducir, ¿qué queda en ÚLTIMO lugar?", "Las reglamentaciones|Las señales de tránsito|La indicación de la autoridad|El semáforo", "Las reglas generales ceden ante señales y autoridad."],
  ],
  [ // 2 semáforo verde e inspector
    [2, "El semáforo está en rojo, pero un policía te indica que avances. ¿Qué hacés?", "Avanzo, porque la autoridad está por encima de las señales|Espero el verde|Avanzo sólo si no viene nadie y me multan igual|Retrocedo", "La indicación de la autoridad prevalece."],
    [3, "Si el semáforo está en verde, podés ignorar a un inspector que te ordena frenar.", false, "La autoridad manda sobre el semáforo."],
    [4, "Vas en moto, tenés verde y prioridad, y un agente ordena detener a todos los que vienen por tu calle. ¿Quién tiene que frenar?", "Yo también: la orden del agente está por encima del semáforo|Sólo los autos y camiones, porque las motos pueden pasar por el costado|Nadie, porque el semáforo en verde vale más que el agente|Sólo quienes no tengan prioridad por venir de la derecha", "La autoridad vale para todos los vehículos."],
  ],
  [ // 3 señal vs regla
    [2, "En un cruce, una señal le da el paso al otro vehículo aunque vos venís por la derecha. ¿Quién pasa?", "El otro, porque la señal está por encima de la regla general|Yo, porque vengo por la derecha|El que llegue primero|El vehículo más chico", "Señales antes que reglamentaciones."],
    [3, "La regla de prioridad de la derecha anula lo que diga una señal de tránsito.", false, "Es al revés: la señal está por encima."],
    [4, "Venís en moto por la derecha, pero tu calle tiene un cartel de PARE. Por la izquierda viene un auto sin ningún cartel. ¿Qué corresponde?", "Me detengo: el PARE está por encima de la prioridad de la derecha|Paso, porque vengo por la derecha y eso anula el PARE|Paso, porque la moto es angosta y cruza más rápido|El auto frena por manejo defensivo y yo sigo sin detenerme", "Las señales le ganan a la regla general."],
  ],
  [ // 4 código sin carteles
    [1, "En un camino sin ningún cartel, el Código de Tránsito se sigue aplicando.", true, "Siempre debe respetarse, haya o no carteles."],
    [2, "Circulás por una calle sin carteles de velocidad. ¿Qué límite rige?", "El máximo que fija la reglamentación para calles|Ninguno|El que elija cada conductor|El de la autopista más cercana", "Que no haya cartel no elimina las reglas."],
    [4, "En una cuadra no hay cartel que prohíba estacionar sobre la senda peatonal. ¿Podés dejar la moto ahí?", "No: el Código se respeta aunque no haya carteles|Sí, lo que no está señalizado está permitido|Sí, si es por menos de cinco minutos|Sí, si no hay peatones", "Las reglas generales rigen sin necesidad de cartel."],
  ],
  [ // 5 manejo defensivo
    [1, "Manejar a la defensiva es…", "Ceder un derecho propio para cuidar la integridad|Exigir siempre la prioridad|Manejar rápido para alejarse del peligro|Tocar bocina en todos los cruces", "Primero tu integridad."],
    [2, "Manejo defensivo significa hacer valer tu prioridad de paso en cualquier situación.", false, "Es lo contrario: se cede el derecho en pro de la integridad."],
    [4, "¿Cuál de estas conductas es un ejemplo de manejo defensivo?", "Frenar aunque tengas prioridad, porque el otro no la va a respetar|Avanzar con decisión para que el otro entienda que tenés prioridad|Acelerar para salir del cruce antes que el otro|Seguir sin frenar porque la culpa sería del otro", "Tener razón no evita el golpe."],
  ],
  [ // 6 prioridad y auto que no frena
    [2, "Vas en moto por la derecha y un camión por la izquierda no frena. Según el manejo defensivo, ¿qué hacés?", "Freno y lo dejo pasar|Sigo, porque la prioridad es mía|Acelero para ganarle|Toco bocina y sigo", "Ceder tu derecho para cuidarte."],
    [3, "Si tenés la prioridad, el manejo defensivo te obliga a usarla aunque el otro no frene.", false, "Se cede el derecho propio para evitar el daño."],
    [4, "Vas en moto por la avenida principal y un auto se asoma desde la secundaria sin intención de parar. ¿Qué es lo correcto?", "Reducir y cederle el paso aunque la prioridad sea mía|Mantener la velocidad porque voy por la principal|Pasarlo en zig-zag sin reducir|Hacer luces y seguir igual", "La prioridad no te protege del golpe."],
  ],
  [ // 7 picadas sanción
    [1, "Dos motos corren una picada. ¿Qué sanción prevé la guía?", "Arresto de 30 a 60 días|Sólo una multa|Arresto de 3 a 6 días|Una charla de educación vial", "Picadas: 30 a 60 días de arresto."],
    [2, "Correr picadas en moto se sanciona con 30 a 60 días de arresto.", true, "Rige para quien corre picadas, sea cual sea el vehículo."],
    [4, "¿Cuál es el MÁXIMO de arresto por correr picadas?", "60 días|30 días|90 días|45 días", "El rango es de 30 a 60 días."],
  ],
  [ // 8 mínimo picadas
    [2, "El arresto mínimo por correr picadas es de 30 días.", true, "Va de 30 a 60 días."],
    [3, "Por correr picadas se puede recibir un arresto de apenas 10 días.", false, "El mínimo es de 30 días."],
    [4, "¿Cuál de estos arrestos está FUERA del rango previsto para quien corre picadas?", "20 días|30 días|45 días|60 días", "El mínimo es 30 y el máximo 60."],
  ],
  [ // 9 edad de arresto
    [1, "Según la guía, el arresto se puede aplicar a partir de los…", "18 años|16 años|21 años|25 años", "A partir de los 18."],
    [3, "A una persona de 17 años se le puede aplicar el arresto por correr picadas.", false, "El arresto se aplica a partir de los 18 años."],
    [4, "Dos personas corren una picada: una tiene 17 años y la otra 19. ¿A cuál se le puede aplicar el arresto?", "Sólo a la de 19|Sólo a la de 17|A las dos|A ninguna si no hubo choque", "Arresto: desde los 18 años."],
  ],
  [ // 10 manos libres
    [1, "Vas en moto con el celular conectado al intercomunicador del casco, en manos libres. ¿Está permitido hablar?", "No, el manos libres también está prohibido|Sí, porque las dos manos quedan en el manubrio|Sí, en llamadas cortas|Sí, si el volumen es bajo", "Se prohíbe el celular incluso con manos libres."],
    [2, "Usar el celular con manos libres mientras se maneja está permitido.", false, "Está prohibido, inclusive el manos libres."],
    [4, "¿En cuál de estos casos se está infringiendo la norma sobre el celular?", "Atender con manos libres mientras se circula despacio|Atender después de estacionar en un lugar permitido|Llevar el celular guardado y apagado|Revisar el recorrido antes de arrancar, con el vehículo estacionado", "La prohibición es mientras se conduce, aunque sea manos libres y a baja velocidad."],
  ],
  [ // 11 intercomunicador
    [2, "Dos motos van juntas y sus conductores charlan por intercomunicador en el casco. ¿Está permitido?", "No, está prohibido todo intercomunicador auditivo al conducir|Sí, entre motos sí|Sí, si no superan los 40 km/h|Sí, si es sólo un oído", "La prohibición es total."],
    [2, "Un intercomunicador de casco está permitido porque no obliga a soltar el manubrio.", false, "Está prohibido cualquier elemento de intercomunicación auditiva."],
    [4, "Una persona que hace repartos en moto usa un auricular en un solo oído para coordinar entregas. ¿Corresponde?", "No, cualquier intercomunicador auditivo está prohibido|Sí, porque el otro oído queda libre para oír el tránsito|Sí, porque es un uso laboral y no una charla personal|Sí, siempre que no toque el aparato mientras conduce", "No hay excepción por usar un solo oído o por trabajo."],
  ],
  [ // 12 bocina en ciudad
    [1, "Tocar bocina sin necesidad en la ciudad está prohibido.", true, "En zona urbana se prohíbe su uso indebido."],
    [2, "Vas en moto por la ciudad y el auto de adelante tarda en arrancar. ¿Podés tocarle bocina para apurarlo?", "No, sería un uso indebido de la bocina|Sí, después de 5 segundos|Sí, si es un solo toque|Sí, porque las motos pueden avisar así", "La bocina no es para apurar."],
    [4, "¿Cuál de estos usos de la bocina en zona urbana es correcto?", "Advertir tu presencia cuando es indispensable para evitar un accidente|Saludar a otro motociclista que va en sentido contrario|Avisar al de adelante que el semáforo ya cambió a verde|Tocar antes de cruzar cada bocacalle como precaución habitual", "Sólo para advertir en caso indispensable."],
  ],
  [ // 13 cuándo bocina
    [2, "La bocina está permitida en zonas rurales y para advertir la presencia en caso indispensable.", true, "Es lo que dice la guía."],
    [3, "En zona rural no se puede usar la bocina en ningún caso.", false, "En zona rural está permitida."],
    [4, "Elegí la frase correcta sobre la bocina.", "En zona urbana se prohíbe su uso indebido, pero sirve para advertir si es indispensable|En zona urbana está prohibida en todos los casos, sin excepción|En zona rural está prohibida y en la ciudad permitida|Se puede usar libremente si el vehículo es una moto", "Indebido no significa nunca."],
  ],
  [ // 14 alcohol permitido
    [1, "Vas a manejar tu moto. ¿Cuánto alcohol en sangre podés tener?", "Ninguno|Hasta 0,5 g/l|Hasta 0,2 g/l|Lo que no se note al hablar", "Tolerancia cero."],
    [2, "Quien maneja una moto puede tener hasta 0,2 g/l de alcohol en sangre.", false, "Según la guía no se permite ningún residuo al conducir."],
    [4, "¿Para quién rige la tolerancia cero de alcohol según la guía?", "Para cualquiera que conduzca|Sólo para motociclistas|Sólo para choferes profesionales|Sólo para menores de 21 años", "No está permitido conducir con ningún residuo de alcohol."],
  ],
  [ // 15 un vaso
    [1, "Se puede manejar una moto después de tomar una sola copa de vino.", false, "Tolerancia cero: ni una copa."],
    [2, "En un asado tomaste un solo vaso de fernet y tenés que volver en moto. ¿Qué corresponde?", "No manejar|Manejar despacio|Manejar sólo por calles|Tomar un café y salir", "Ningún residuo de alcohol está permitido."],
    [4, "Una persona tomó media lata de cerveza, se siente perfectamente y el viaje es de tres cuadras. ¿Puede manejar?", "No, no se permite ningún residuo de alcohol|Sí, porque el viaje es muy corto|Sí, porque se siente bien|Sí, porque es menos de una lata entera", "Ni la distancia ni la sensación cambian la regla."],
  ],
  [ // 16 residuo al otro día
    [2, "Si ya dormiste, podés manejar aunque te quede un poco de alcohol en sangre.", false, "Ningún residuo está permitido."],
    [3, "Vas a salir en moto y de la cena de anoche todavía te queda un rastro de alcohol en sangre. ¿Podés salir?", "No|Sí, pasaron más de 8 horas|Sí, si es menos de 0,2 g/l|Sí, por ruta", "La tolerancia es cero."],
    [4, "Tu control de alcoholemia da 0,1 g/l, una cifra muy baja. ¿Está permitido que conduzcas?", "No, cualquier valor mayor a cero está prohibido|Sí, porque está por debajo del límite de 0,2 g/l|Sí, porque está muy por debajo del límite de 0,5 g/l|Sí, siempre que vayas solo y circules por calles", "Tolerancia cero significa cero."],
  ],
  [ // 17 menor responsable
    [2, "Una persona menor de edad choca en moto, con licencia autorizada por su madre. ¿Quién responde civilmente?", "La madre, que firmó la autorización|La persona menor|La aseguradora únicamente|El dueño del otro auto", "Responde quien firmó la autorización."],
    [3, "Si un menor con licencia provoca un accidente, el responsable civil es el propio menor.", false, "Es quien firmó la autorización: padre o tutor."],
    [4, "Un menor, autorizado para sacar la licencia por su tutor, choca manejando la moto de un tío. ¿Quién responde civilmente según la guía?", "El tutor que firmó la autorización|El tío, por ser el dueño de la moto|El menor|El padre, aunque no haya firmado", "Manda la firma de la autorización."],
  ],
  [ // 18 culposo
    [2, "«Culposo» quiere decir que hubo intención de provocar el daño.", false, "Es al revés: no hubo intención."],
    [2, "Dos motos chocan porque quien manejaba una se descuidó, sin querer dañar a nadie. El hecho es…", "Culposo|Doloso|Intencional|Inevitable", "Sin intención: culposo."],
    [4, "¿Cuál de estos hechos, yendo en moto, NO sería culposo?", "Embestir a propósito a otro vehículo|Chocar por mirar para otro lado|Atropellar a alguien por una distracción|Rozar un auto al calcular mal la distancia", "Si hay intención, deja de ser culposo."],
  ],
  [ // 19 distracción y atropello
    [2, "Vas en moto, te distraés y lastimás a un ciclista. ¿Cómo se califica?", "Culposo|Doloso|Intencional|Sin responsabilidad", "Hay responsabilidad pero no intención."],
    [3, "Si el daño fue sin querer, el conductor no tiene ninguna responsabilidad.", false, "Es culposo: no hubo intención, pero sí responsabilidad."],
    [4, "En el lenguaje de los accidentes de tránsito, «fue culposo» quiere decir que…", "No hubo intención de provocar el daño|No hubo culpa de nadie|Hubo intención de provocar el daño|La culpa fue de la víctima", "La palabra confunde: culposo no es «a propósito»."],
  ],
  [ // 20 auriculares
    [1, "¿Se puede manejar una moto escuchando música por auriculares?", "No, está prohibido|Sí, con volumen bajo|Sí, en autopista|Sí, si es sólo música", "Los intercomunicadores auditivos están prohibidos al conducir."],
    [2, "De día está permitido usar auriculares en la moto.", false, "No hay excepción de horario."],
    [4, "Frenado en un semáforo en moto, alguien se pone auriculares y arranca con ellos puestos. ¿Está bien?", "No, no se pueden usar mientras se conduce|Sí, porque se los puso detenido|Sí, si no atiende llamadas|Sí, debajo del casco no cuenta", "Lo que se prohíbe es usarlos al conducir."],
  ],
];

V.acompanante = [
  [ // 0 cuántos
    [1, "En una moto de gran cilindrada, ¿cuántos acompañantes pueden viajar?", "Uno|Dos|Ninguno|Tantos como entren en el asiento", "Uno solo, sea cual sea el tamaño de la moto."],
    [2, "En una moto pueden viajar dos acompañantes si el asiento es largo.", false, "No se puede llevar más de un acompañante."],
    [4, "¿Cuántas personas en total puede haber sobre una moto en circulación?", "Dos como máximo|Una como máximo|Tres como máximo|Depende de la cilindrada, sin tope", "Quien conduce más un solo acompañante."],
  ],
  [ // 1 dónde va
    [1, "El acompañante de una moto tiene que viajar detrás del conductor.", true, "Siempre detrás."],
    [2, "Llevás a una persona adulta muy baja en tu moto. ¿Dónde se sienta?", "Detrás de quien conduce|Delante, para que vea mejor|Sobre el tanque|De costado, atrás", "El acompañante va detrás del conductor."],
    [4, "¿Cuál de estas formas de llevar a un acompañante es correcta?", "Una sola persona, sentada detrás de quien conduce|Una persona delante, si es liviana|Dos personas detrás, si son livianas|Una persona delante y el bolso detrás", "Uno solo y detrás."],
  ],
  [ // 2 mochila entre manubrio y acompañante
    [1, "Querés llevar una caja sobre el tanque, delante tuyo. ¿Está permitido?", "No, no se transporta nada entre el manubrio y el acompañante|Sí, si no tapa el velocímetro|Sí, en trayectos cortos|Sí, si la sujetás con una mano", "Entre el manubrio y el acompañante no va ningún elemento."],
    [2, "Se puede llevar un bolso chico apoyado sobre el tanque si no molesta para doblar.", false, "No se debe transportar nada entre el manubrio y el acompañante."],
    [4, "Viajás con acompañante y tenés un bulto. ¿Cuál es el lugar correcto?", "En maletas laterales|Entre tu cuerpo y el manubrio|Entre tu espalda y el acompañante|Colgado del manubrio", "Nada entre el manubrio y el acompañante; el peso va en los laterales."],
  ],
  [ // 3 manos
    [1, "Mientras conducís una moto, ¿cuántas manos deben estar en el manubrio?", "Las dos|Al menos una|La que maneja el acelerador|Ninguna, si vas detenido por el tránsito pero andando", "Manubrio con ambas manos."],
    [2, "Se puede manejar la moto con una mano si vas despacio.", false, "Es obligatorio tomar el manubrio con las dos manos."],
    [4, "Vas en moto y querés acomodarte el espejo del casco sin detenerte. Según la regla del manubrio, ¿qué corresponde?", "Mantener las dos manos en el manubrio y hacerlo detenido|Soltar la mano izquierda, porque no maneja el acelerador|Soltar una mano sólo dos segundos, mirando hacia adelante|Soltar una mano si la calle está vacía y vas despacio", "Al conducir, siempre las dos manos."],
  ],
  [ // 4 menores
    [1, "Según la guía, los menores pueden viajar en moto si usan casco.", false, "La guía indica que los menores no pueden ser acompañantes."],
    [2, "¿Por qué la guía dice que los menores no pueden ir como acompañantes?", "Porque el casco debe calzar ajustadamente y uno grande puede provocar lesiones serias|Porque pesan demasiado poco para la suspensión|Porque el seguro nunca cubre acompañantes|Porque no tienen DNI", "Los cascos grandes no protegen."],
    [4, "Una madre quiere llevar a su hijo de 9 años a la escuela en moto, a cuatro cuadras, con un casco talle XS de adulto. Según la guía, ¿puede?", "No, los menores no pueden ser acompañantes|Sí, porque XS es el talle más chico|Sí, porque son pocas cuadras|Sí, si va a menos de 20 km/h", "Ni el talle ni la distancia cambian la regla."],
  ],
  [ // 5 ciclomotor acompañante
    [1, "Un ciclomotor de 50 cc no puede llevar acompañante.", true, "Ni acompañante ni más de 40 kg de carga."],
    [3, "Tenés un ciclomotor de 50 cc y un amigo con su propio casco normalizado. ¿Lo podés llevar?", "No, un ciclomotor no puede llevar acompañante|Sí, porque tiene casco|Sí, si pesa menos de 40 kg|Sí, por calles", "Los ciclomotores no llevan acompañante."],
    [4, "¿Qué diferencia hay entre una moto de 150 cc y un ciclomotor de 50 cc respecto del acompañante?", "La moto puede llevar uno; el ciclomotor, ninguno|Los dos pueden llevar uno|La moto puede llevar dos; el ciclomotor, uno|Ninguno de los dos puede", "Ciclomotor: sin acompañante."],
  ],
  [ // 6 carga ciclomotor
    [2, "Un ciclomotor de 50 cc puede cargar hasta 40 kg.", true, "Carga máxima: 40 kg."],
    [3, "¿Cuál de estas cargas NO puede llevar un ciclomotor de 50 cc?", "45 kg|10 kg|25 kg|38 kg", "No puede superar los 40 kg."],
    [4, "Con un ciclomotor querés repartir dos cajas de 25 kg cada una en un solo viaje. ¿Se puede?", "No, suman 50 kg y el máximo es 40|Sí, porque cada caja pesa menos de 40|Sí, si van una a cada lado|Sí, si vas sin acompañante", "El límite es sobre la carga total."],
  ],
  [ // 7 combinación ciclomotor
    [2, "Un ciclomotor de 50 cc puede llevar un acompañante siempre que la carga no pase los 40 kg.", false, "No puede llevar acompañante en ningún caso."],
    [3, "¿Qué puede transportar un ciclomotor de 50 cc?", "Carga de hasta 40 kg, sin acompañante|Un acompañante liviano, sin carga|Un acompañante y hasta 20 kg|Carga de hasta 60 kg, sin acompañante", "Sin acompañante y hasta 40 kg."],
    [4, "Elegí la situación permitida para un ciclomotor de 50 cc.", "Una persona sola con 35 kg en maletas laterales|Dos personas sin carga|Una persona sola con 50 kg de carga|Dos personas que juntas pesan poco", "Sólo quien conduce, con hasta 40 kg."],
  ],
  [ // 8 distribución de carga
    [1, "Tenés que llevar equipaje en la moto. ¿Cómo lo repartís?", "En maletas a los costados|Todo en la mochila de quien maneja|Sobre el tanque|Colgado de un solo espejo", "El peso se distribuye en los laterales."],
    [2, "Conviene colgar toda la carga de un solo lado para acordarse de que está.", false, "Se distribuye en los laterales para mantener el equilibrio."],
    [4, "Tenés dos bultos de peso parecido y dos maletas laterales. ¿Cuál es la mejor forma?", "Uno en cada maleta|Los dos en la maleta derecha|Los dos en la izquierda|Uno sobre el tanque y otro en una maleta", "Peso repartido y nada delante del conductor."],
  ],
  [ // 9 asido a otro vehículo
    [1, "Una moto avanza agarrada con la mano a un colectivo. ¿Está permitido?", "No|Sí, en subidas|Sí, si el chofer está de acuerdo|Sí, a paso de hombre", "No se puede circular asido a otro vehículo."],
    [2, "Se puede circular agarrado a otro vehículo si se usa una correa en vez de la mano.", false, "Está prohibido con la mano u otro objeto."],
    [4, "¿Cuál de estas situaciones está prohibida?", "Remolcarse en moto sujetando un palo atado a una camioneta|Circular detrás de una camioneta a distancia prudente|Adelantar una camioneta por la izquierda|Llevar equipaje en las maletas", "Asido con cualquier objeto también está prohibido."],
  ],
  [ // 10 moto rota
    [2, "Tu moto se quedó sin nafta y una amiga ofrece remolcarte con su auto mientras vos vas arriba con una soga. ¿Se puede?", "No, está prohibido circular asido a otro vehículo|Sí, hasta la estación más cercana|Sí, con las balizas del auto|Sí, si la soga es corta", "Ni con la mano ni con otro objeto."],
    [3, "Una moto rota se puede llevar remolcada por una camioneta con su conductor arriba, si van despacio.", false, "Circular asido a otro vehículo está prohibido."],
    [4, "Otro motociclista te empuja agarrando tu moto del asiento mientras ambos circulan. ¿Es correcto?", "No, no se puede circular asido a otro vehículo|Sí, porque son dos motos|Sí, si no superan los 20 km/h|Sí, porque vos no agarrás nada", "La prohibición alcanza el enganche entre vehículos."],
  ],
  [ // 11 combinación carga/posición
    [2, "¿Cuál de estas motos circula correctamente?", "Con un acompañante detrás y un bolso en la maleta lateral|Con un acompañante que lleva un bulto entre sus manos y el manubrio|Con dos acompañantes|Con un acompañante delante", "Un acompañante detrás y la carga a los lados."],
    [3, "Está bien llevar un acompañante detrás y, entre él y el manubrio, sólo un bolso liviano.", false, "No va ningún elemento entre el manubrio y el acompañante, pese lo que pese."],
    [4, "¿Cuál de estas situaciones es la única SIN infracción?", "Un adulto detrás, carga en laterales y las dos manos en el manubrio|Un adulto detrás, carga en laterales y una sola mano en el manubrio|Un menor detrás con casco XS y las dos manos en el manubrio|Un adulto detrás, las dos manos en el manubrio y una caja sobre el tanque", "Cada una de las otras rompe una regla."],
  ],
];
})((window.VARIANTES = window.VARIANTES || {}));
