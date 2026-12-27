// Variantes: casco e indumentaria, y vehículo. Formato explicado en variantes1.js.
(function (V) {
V.casco = [
  [ // 0 obligatorios
    [1, "Van dos personas en una moto. ¿Quién tiene que usar casco y chaleco retrorreflectante?", "Las dos|Sólo quien conduce|Sólo quien va atrás|Quien conduce usa casco y quien va atrás, chaleco", "Obligatorio para todos los ocupantes."],
    [2, "El chaleco retrorreflectante es obligatorio sólo para quien conduce.", false, "Casco y chaleco son obligatorios para los ocupantes."],
    [4, "Conductor con casco y chaleco; acompañante con casco pero sin chaleco. ¿Está en regla?", "No: el chaleco es obligatorio para todos los ocupantes|Sí: al acompañante le alcanza el casco|Sí: el chaleco del conductor cubre a los dos|No: el acompañante no necesita casco pero sí chaleco", "Los dos elementos, para todos."],
  ],
  [ // 1 trayecto corto
    [1, "Para dar una vuelta a la manzana en moto no hace falta casco.", false, "El casco es obligatorio siempre."],
    [2, "Llevás a un amigo tres cuadras y no tiene casco. ¿Qué corresponde?", "No llevarlo|Llevarlo despacio|Darle tu casco y andar sin él|Llevarlo por la vereda", "Todos los ocupantes deben usar casco."],
    [4, "¿En cuál de estos casos puede el acompañante viajar sin casco?", "En ninguno|Si el viaje es de menos de cinco cuadras|Si la moto no pasa los 20 km/h|Si es de noche y no hay tránsito", "No hay excepciones por distancia, velocidad u horario."],
  ],
  [ // 2 antiparras
    [2, "Además de llevar el casco abrochado, las antiparras son obligatorias para el motociclista.", true, "La guía: casco abrochado y antiparras, siempre."],
    [3, "Si tu casco está abrochado, las antiparras son opcionales.", false, "La guía las marca como obligatorias."],
    [4, "Según la guía, ¿cuál de estas cosas es obligatoria y no sólo recomendada?", "Las antiparras|Las protecciones en codos|Los guantes|La ropa que cubra las piernas", "Antiparras: obligatorias. El resto es indumentaria recomendada."],
  ],
  [ // 3 art 40
    [2, "El Art. 40 inciso J describe que los ocupantes de una moto deben usar cascos normalizados.", true, "Art. 40 inc. J."],
    [3, "La obligación de usar casco normalizado figura en el Art. 40 inciso A.", false, "Es el inciso J."],
    [4, "¿Qué trata el Art. 40 inciso J, según la guía?", "El uso de cascos normalizados|La velocidad máxima en avenidas|La prioridad en rotondas|La tolerancia de alcohol", "Art. 40 J: cascos normalizados."],
  ],
  [ // 4 reemplazo por golpe
    [1, "Tu casco sufrió un golpe fuerte pero se ve como nuevo. ¿Qué hacés?", "Lo reemplazo|Lo sigo usando|Lo pinto y lo sigo usando|Lo uso sólo en calles", "El daño puede no verse."],
    [2, "Un casco golpeado sólo se cambia si tiene rajaduras visibles.", false, "Se reemplaza aunque el daño no resulte visible."],
    [4, "A tu acompañante se le cayó el casco desde un primer piso y golpeó fuerte contra el piso, sin marcas. ¿Sirve todavía?", "No, tras un golpe fuerte se reemplaza aunque no se vea el daño|Sí, porque nadie lo tenía puesto cuando se golpeó|Sí, porque la carcasa está sana y la correa funciona|Sí, hasta que se cumpla la fecha de vencimiento del fabricante", "El casco puede haber perdido capacidad de absorción."],
  ],
  [ // 5 cómo absorbe
    [2, "El casco está diseñado para absorber un impacto a través de su destrucción o daño.", true, "Lo dice la etiqueta."],
    [3, "Un buen casco absorbe el golpe sin dañarse, por eso sirve para muchos accidentes.", false, "Absorbe el impacto dañándose: después de un golpe fuerte se cambia."],
    [4, "¿Qué relación hay entre cómo funciona un casco y tener que cambiarlo después de un golpe?", "Absorbe la energía dañándose, así que ya no protege igual|El golpe agranda el relleno y por eso cambia el talle|El golpe vence la garantía, aunque proteja igual que antes|La norma obliga a cambiarlo aunque conserve toda su protección", "Protege una vez contra un golpe fuerte."],
  ],
  [ // 6 norma IRAM
    [3, "La etiqueta del casco normalizado nacional menciona la norma IRAM 3621/62.", true, "Norma IRAM 3621/62."],
    [3, "La norma argentina de cascos es la IRAM 3952/00.", false, "Es la IRAM 3621/62."],
    [4, "¿Cuál de estas es la norma que figura en la etiqueta del casco?", "IRAM 3621/62|IRAM 3612/62|IRAM 3261/62|IRAM 3621/26", "IRAM 3621/62."],
  ],
  [ // 7 CHAS
    [3, "Un casco normalizado nacional lleva su C.H.A.S. correspondiente.", true, "Es parte de la certificación."],
    [3, "El certificado que acompaña al casco normalizado nacional es la V.T.V.", false, "La VTV es del vehículo; el casco lleva C.H.A.S."],
    [4, "Comprás un casco de fabricación nacional. Además de la etiqueta con la norma, ¿con qué debe venir?", "Con su C.H.A.S.|Con cédula verde|Con homologación DOT obligatoria|Con VTV", "Norma IRAM y C.H.A.S."],
  ],
  [ // 8 etiqueta: cómo usarlo
    [1, "El casco protege igual aunque lo lleves desabrochado.", false, "Debe permanecer abrochado durante la circulación."],
    [2, "Vas en moto por el barrio con el casco puesto pero sin abrochar. ¿Está bien?", "No, debe ir abrochado durante toda la circulación|Sí, en calles se permite|Sí, si vas a menos de 40|Sí, si calza muy ajustado", "Ajustado y abrochado."],
    [4, "Según la etiqueta, para una adecuada protección el casco debe…", "Calzar ajustadamente y permanecer abrochado durante la circulación|Quedar algo holgado para estar cómodo y permanecer abrochado|Calzar ajustadamente y abrocharse al circular por ruta o avenida|Permanecer abrochado, aunque el talle sea más grande que la cabeza", "Las dos condiciones juntas."],
  ],
  [ // 9 medidas por cráneo
    [1, "El talle del casco se elige según la circunferencia del cráneo.", true, "Se mide el contorno de la cabeza."],
    [2, "Para comprar un casco, ¿qué medida tenés que tomar?", "El contorno de la cabeza|El largo de la cara|La altura del cuerpo|El ancho de los hombros", "Circunferencia del cráneo."],
    [4, "Dos personas de la misma altura y peso, ¿usan necesariamente el mismo talle de casco?", "No: depende de la circunferencia del cráneo de cada una|Sí, porque el talle del casco sale del peso corporal|Sí, porque el talle del casco sale de la altura|Sí, siempre que además tengan la misma edad", "Sólo importa la cabeza."],
  ],
  [ // 10 57 cm
    [2, "Tu acompañante tiene 58 cm de contorno de cabeza. ¿Qué talle le corresponde?", "M|S|L|XL", "M: 57 a 58 cm."],
    [3, "Una cabeza de 58 cm corresponde a un casco talle L.", false, "58 cm es M. L empieza en 59."],
    [4, "Una persona mide 58 cm y otra 59 cm de cabeza. ¿Qué talles usan, en ese orden?", "M y L|L y L|M y M|S y M", "M: 57-58. L: 59-60."],
  ],
  [ // 11 60 cm
    [2, "Un casco talle L es para cabezas de 59 a 60 cm.", true, "L: 59 a 60 cm."],
    [3, "Tu cabeza mide 59 cm y te ofrecen un casco XL porque «así queda cómodo». ¿Qué talle corresponde?", "L|XL|M|XXL", "59-60 es L. Más grande no protege."],
    [4, "Tenés 60 cm de cabeza. ¿Cuál es el error más peligroso al comprar?", "Llevar un XL para que quede holgado|Llevar un L ajustado|Verificar la etiqueta de norma|Probarlo abrochado", "Un casco grande puede provocar lesiones serias."],
  ],
  [ // 12 XS
    [3, "El talle XS va de 53 a 54 cm.", true, "XS: 53-54."],
    [3, "Una cabeza de 55 cm usa talle XS.", false, "55 ya es S (55-56)."],
    [4, "¿Qué talle sigue al XS y qué medida cubre?", "S, de 55 a 56 cm|M, de 55 a 56 cm|S, de 57 a 58 cm|XXS, de 51 a 52 cm", "XS 53-54, S 55-56."],
  ],
  [ // 13 XL
    [3, "¿Qué talle corresponde a una cabeza de 63 cm?", "XXL|XL|L|M", "XXL: 63-64."],
    [3, "El talle XL corresponde a 61-62 cm.", true, "XL: 61-62."],
    [4, "¿Cuál de estas parejas talle–medida está MAL?", "XL: 59 a 60 cm|S: 55 a 56 cm|M: 57 a 58 cm|XXL: 63 a 64 cm", "59-60 es L; XL es 61-62."],
  ],
  [ // 14 55,5
    [2, "Tu cabeza mide 55 cm. ¿Qué talle usás?", "S|XS|M|L", "S: 55-56."],
    [3, "Una cabeza de 56 cm usa talle M.", false, "56 es S. M empieza en 57."],
    [4, "Tres amigos miden 54, 56 y 62 cm. ¿Qué talles les corresponden, en ese orden?", "XS, S y XL|S, M y XL|XS, M y XXL|XS, S y L", "XS 53-54, S 55-56, XL 61-62."],
  ],
  [ // 15 DOT
    [2, "La sigla DOT identifica cascos homologados en Estados Unidos.", true, "Department of Transportation."],
    [3, "DOT es la homologación europea de cascos.", false, "DOT es norteamericana; la europea es ECE."],
    [4, "Un casco importado trae la marca DOT. ¿Qué indica?", "Homologación norteamericana|Homologación europea|Norma argentina IRAM|Que no está homologado", "DOT: Department of Transportation."],
  ],
  [ // 16 ECE
    [2, "ECE R22 es una homologación europea de cascos.", true, "ECE/R22."],
    [3, "ECE R22-05 es la homologación de los Estados Unidos.", false, "Es europea."],
    [4, "¿Cuál de estas lista correctamente origen y sigla?", "Argentina: IRAM; EE.UU.: DOT; Europa: ECE|Argentina: DOT; EE.UU.: IRAM; Europa: ECE|Argentina: ECE; EE.UU.: DOT; Europa: IRAM|Argentina: IRAM; EE.UU.: ECE; Europa: DOT", "IRAM, DOT y ECE."],
  ],
  [ // 17 vencimiento
    [1, "Un casco sin golpes dura para siempre.", false, "Tienen vencimiento según el fabricante."],
    [3, "¿Quién determina cuándo vence un casco?", "El fabricante|El municipio|La compañía de seguros|El taller de la VTV", "Depende del fabricante: de 1 hasta 5 o 7 años."],
    [4, "Comprás dos cascos de marcas distintas el mismo día. ¿Vencen necesariamente juntos?", "No, el plazo depende de cada fabricante|Sí, todos vencen a los 5 años|Sí, todos vencen a los 7 años|No vencen nunca", "Puede variar de 1 hasta 5 o 7 años."],
  ],
  [ // 18 acolchado cedido
    [1, "Tu casco te baila en la cabeza porque el relleno se aplastó. ¿Lo cambiás?", "Sí, aunque todavía no haya vencido|No, hasta que venza|No, lo ajusto con un pañuelo|No, si la correa abrocha", "Debe calzar ajustadamente."],
    [2, "Mientras no esté vencido, un casco flojo se puede seguir usando.", false, "Se recomienda cambiarlo antes si ya no calza ajustado."],
    [4, "Un casco de 2 años, sin golpes, se te mueve porque cedió el acolchado. El fabricante le da 5 años. ¿Qué es lo recomendado?", "Reemplazarlo ya|Usarlo 3 años más|Apretar más la correa y seguir|Usarlo sólo en trayectos cortos", "El ajuste manda sobre la fecha."],
  ],
  [ // 19 casco grande
    [1, "Un casco más grande que tu cabeza puede provocarte lesiones serias.", true, "Debe calzar ajustado."],
    [2, "Para salir en moto te prestan un casco dos talles más grande que tu cabeza. ¿Conviene usarlo?", "No, puede provocar lesiones serias|Sí, es mejor grande que chico|Sí, si lo abrochás fuerte|Sí, en ruta", "Necesitás un casco de tu talle."],
    [4, "¿Cuál es el problema principal de un casco holgado en un choque?", "No queda en su lugar y puede causar lesiones serias|Pesa más en los semáforos|Se vence antes|No tiene validez para el seguro, pero protege igual", "La protección depende del ajuste."],
  ],
  [ // 20 pasiva
    [1, "El casco es un elemento de seguridad pasiva.", true, "Reduce las lesiones."],
    [2, "¿Qué grupo está formado por elementos de seguridad PASIVA de una moto?", "Guantes, casco y chaleco retrorreflectante|Frenos, casco y neumáticos|Dirección, suspensión y guantes|Neumáticos, chaleco y frenos", "Los otros grupos mezclan activa y pasiva."],
    [4, "¿Para qué sirve la seguridad PASIVA?", "Para reducir las lesiones cuando el hecho ocurre|Para evitar que el hecho ocurra|Para mejorar el consumo|Para mejorar la adherencia al frenar", "Activa evita; pasiva protege."],
  ],
  [ // 21 activa
    [2, "Frenos y neumáticos son elementos de seguridad activa.", true, "Ayudan a evitar el siniestro."],
    [3, "El casco, los guantes y el chaleco son elementos de seguridad activa.", false, "Son de seguridad pasiva."],
    [4, "¿Cuál de estos grupos es COMPLETAMENTE de seguridad activa?", "Frenos, dirección y suspensión|Frenos, casco y neumáticos|Neumáticos, guantes y dirección|Suspensión, chaleco y frenos", "Basta un elemento pasivo para que el grupo no sirva."],
  ],
  [ // 22 cuál activa
    [2, "La dirección de la moto es un elemento de seguridad activa.", true, "Sirve para evitar el siniestro."],
    [3, "¿Cuál de estos es de seguridad activa?", "La suspensión|El casco|El chaleco retrorreflectante|Los guantes", "Suspensión: activa."],
    [4, "¿Cuál de estos NO es un elemento de seguridad activa?", "El casco|La suspensión|El sistema de frenos|Los neumáticos", "El casco es pasivo."],
  ],
  [ // 23 cuál pasiva
    [2, "Los neumáticos son un elemento de seguridad pasiva.", false, "Son de seguridad activa."],
    [3, "¿Cuál de estos es de seguridad pasiva?", "El chaleco retrorreflectante|Los neumáticos|La dirección|El sistema de frenos", "La guía lo cuenta como pasiva."],
    [4, "La guía considera que el chaleco retrorreflectante, aunque ayuda a que te vean, es seguridad…", "Pasiva|Activa|Preventiva del vehículo|Ni activa ni pasiva", "Casco, guantes y chaleco: pasivos, según la guía."],
  ],
  [ // 24 indumentaria
    [1, "En verano está bien andar en moto de musculosa y short si usás casco.", false, "Conviene cubrir brazos y piernas."],
    [2, "¿Qué conjunto es el más adecuado para andar en moto?", "Pantalón largo, campera, guantes y calzado cerrado firme|Bermuda, remera y zapatillas|Pantalón largo, remera sin mangas y ojotas|Short, campera y botas", "Cubrir brazos y piernas, guantes y calzado adecuado."],
    [4, "¿Dónde recomienda la guía llevar protecciones en la indumentaria?", "En codos y rodillas|En hombros y tobillos solamente|En el cuello y las muñecas solamente|En el pecho solamente", "Codos y rodillas."],
  ],
  [ // 25 ojotas
    [1, "Se puede manejar la moto descalzo si hace mucho calor.", false, "Nunca descalzo."],
    [2, "Vas en moto a la playa, a cinco cuadras. ¿Podés ir en ojotas?", "No|Sí, son pocas cuadras|Sí, por calles de arena|Sí, si vas sin acompañante", "Ojotas no, sin importar la distancia."],
    [4, "¿Cuál de estos calzados es aceptable?", "Zapatillas atadas que no se salen|Ojotas con medias|Sandalias sueltas sin talón|Ninguno: se puede ir descalzo", "Firme y que proteja."],
  ],
  [ // 26 calzado que se desliza
    [1, "Un calzado que se puede zafar del pie es peligroso al maniobrar.", true, "Puede salirse en plena maniobra."],
    [2, "Unas pantuflas cerradas, sueltas, ¿sirven para manejar la moto?", "No, pueden salirse en una maniobra y no protegen|Sí, porque son cerradas|Sí, en calles|Sí, si vas despacio", "Cerrado no alcanza: tiene que quedar firme."],
    [4, "¿Qué dos cosas debe cumplir el calzado para andar en moto?", "Proteger adecuadamente y no deslizarse del pie|Ser de cuero, de caña alta y de un color que se vea bien|Ser liviano y fácil de sacar en caso de una caída|Tener suela lisa y ser abierto para sentir bien los pedales", "Protección y firmeza."],
  ],
  [ // 27 chaleco
    [1, "El chaleco obligatorio del motociclista es el retrorreflectante.", true, "Devuelve la luz."],
    [2, "Un chaleco negro abrigado cumple con la obligación de usar chaleco.", false, "Tiene que ser retrorreflectante."],
    [4, "¿Cuál de estos cumple con la obligación?", "Un chaleco retrorreflectante sobre la campera|Una campera blanca sin material reflectante|Un chaleco antiviento de color fuerte|Una mochila con un llavero reflectante", "No alcanza con un color llamativo."],
  ],
];

V.vehiculo = [
  [ // 0 neumático
    [1, "Un neumático de moto con 0,5 mm de dibujo está en regla.", false, "El mínimo es 1,0 mm."],
    [2, "Medís el dibujo de la cubierta de tu moto: 1,2 mm. ¿Está dentro de lo permitido?", "Sí, el mínimo es 1,0 mm|No, el mínimo es 1,6 mm|No, el mínimo es 3 mm|No, el mínimo es 2 mm", "Para motocicletas: 1,0 mm."],
    [4, "La cubierta delantera tiene 2 mm y la trasera 0,8 mm de dibujo. ¿Qué corresponde?", "Cambiar la trasera, que está por debajo de 1,0 mm|Nada, porque el promedio de las dos supera 1,0 mm|Cambiar la delantera, que es la que evacúa el agua primero|Nada, porque el mínimo exigido es de 0,5 mm en cada una", "Cada neumático debe cumplir el mínimo."],
  ],
  [ // 1 rueda motriz
    [1, "La rueda motriz de una moto es la delantera.", false, "Es la trasera."],
    [2, "Cuando acelerás una moto, ¿qué rueda recibe la fuerza del motor?", "La trasera|La delantera|Las dos por igual|La del lado al que doblás", "Motriz: la trasera."],
    [4, "¿Qué pasa con la rueda motriz al acelerar?", "Es la trasera y el peso se desplaza hacia ella|Es la delantera y el peso va hacia ella|Es la trasera y el peso va hacia adelante|Son las dos y el peso no cambia", "Trasera, y el peso va atrás."],
  ],
  [ // 2 peso al acelerar
    [1, "Al acelerar, el peso de la moto se desplaza hacia atrás.", true, "Modifica el centro de gravedad."],
    [3, "Al acelerar, el peso se va hacia la rueda delantera.", false, "Va hacia atrás."],
    [4, "Arrancás fuerte con acompañante. ¿Qué rueda queda con menos peso?", "La delantera|La trasera|Las dos igual|Ninguna cambia", "Al acelerar la masa se desplaza atrás."],
  ],
  [ // 3 luces extra
    [2, "Se pueden agregar luces extra a la moto siempre que sean chicas.", false, "Están prohibidas, salvo rompenieblas."],
    [2, "¿Cuál de estos agregados de luz está permitido?", "Luces rompenieblas|Tiras de LED de colores|Luces estroboscópicas|Un reflector extra hacia atrás", "Sólo rompenieblas."],
    [4, "Querés poner en tu moto luces azules debajo del motor, sólo decorativas. ¿Se puede?", "No, se prohíben los dispositivos luminosos extra salvo rompenieblas|Sí, siempre que no encandilen a quienes vienen de frente|Sí, si sólo se encienden de noche y fuera de la ciudad|Sí, porque son decorativas y no reemplazan a las obligatorias", "La única excepción son los rompenieblas."],
  ],
  [ // 4 equipamiento obligatorio
    [1, "Una moto tiene que tener guardabarros.", true, "Son obligatorios."],
    [2, "A tu moto le falta la luz de giro trasera. ¿Puede circular?", "No, debe tener todos los sistemas de iluminación|Sí, si hacés señas con la mano|Sí, de día|Sí, por calles", "Iluminación completa."],
    [4, "¿Cuál de estas motos cumple con el equipamiento obligatorio?", "Con guardabarros, iluminación completa y frenos adecuados|Sin guardabarros, con luces y frenos|Con guardabarros y frenos, sin luz trasera|Con luces y guardabarros, con un solo freno que no anda bien", "Las tres cosas."],
  ],
  [ // 5 sin patente
    [1, "Se puede circular sin patente si la moto es nueva.", false, "Está prohibido circular sin ella."],
    [2, "A tu moto se le cayó la chapa patente. ¿Cómo se considera circular así?", "Falta grave|Falta leve|Permitido por 30 días|Permitido con la cédula verde", "Sin patente no se circula."],
    [4, "Llevás la patente dentro de la mochila y la cédula verde en el bolsillo. ¿Está bien?", "No, la patente debe estar en su lugar destinado; es falta grave|Sí, porque la llevás encima y podés mostrarla cuando quieran|Sí, porque la cédula verde identifica al vehículo y la reemplaza|No, pero es una falta leve si la mostrás cuando te la piden", "En el lugar destinado, sin excepción."],
  ],
  [ // 6 dónde la patente
    [1, "La patente puede ir en cualquier parte del vehículo mientras se vea.", false, "Sólo en los lugares destinados."],
    [2, "Se rompió el portapatente de tu moto. ¿Podés atar la chapa al costado del asiento?", "No, debe ir en el lugar destinado para ello|Sí, si se lee bien|Sí, por una semana|Sí, con precintos reflectantes", "Sin excepción."],
    [4, "¿En cuál de estas situaciones la placa de dominio está correctamente ubicada?", "En el portapatente previsto por el vehículo|Doblada hacia arriba bajo el asiento|Pegada en el casco|Apoyada detrás del parabrisas", "Lugar destinado y visible."],
  ],
  [ // 7 hipoacúsicos
    [3, "Las chapas con forma de bandera a cuadros rojos y amarillos identifican a un conductor hipoacúsico.", true, "Personas con problemas de audición."],
    [3, "Vas en moto y ves un auto con banderitas a cuadros rojos y amarillos junto a la patente. ¿Qué indica?", "Que quien conduce tiene problemas de audición|Que es un vehículo de emergencia|Que es un principiante|Que transporta carga peligrosa", "Conviene no contar con que escuche la bocina."],
    [4, "¿De qué colores son los cuadros del distintivo de conductor hipoacúsico?", "Rojos y amarillos|Negros y amarillos|Rojos y blancos|Azules y amarillos", "Rojo y amarillo."],
  ],
  [ // 8 ubicación chapas hipoacúsicos
    [3, "El distintivo de hipoacúsico va una atrás junto a la patente y en cada guardabarros delantero.", true, "Se ve de atrás y de adelante."],
    [3, "El distintivo de hipoacúsico se coloca únicamente en la parte delantera.", false, "También atrás, junto a la patente."],
    [4, "Vas en moto detrás de un auto con chapas de conductor hipoacúsico. ¿Cuántas ubicaciones describe la guía para esas chapas en un auto?", "Tres: atrás junto a la patente y en los dos guardabarros delanteros|Una sola: atrás, junto a la patente del vehículo|Dos: una adelante y una atrás, centradas en los paragolpes|Cuatro: una en cada puerta, a la altura de las ventanillas", "Una atrás y dos adelante."],
  ],
  [ // 9 luces al circular
    [1, "Circulando de día en moto, las luces bajas van encendidas.", true, "Siempre encendidas."],
    [2, "Es mediodía, hay sol pleno y vas en moto. ¿Qué luces llevás?", "Las bajas|Ninguna|Las altas|Las balizas", "Luces bajas encendidas."],
    [4, "¿Cuándo se puede circular con las luces apagadas?", "Nunca|De día con buen clima|En avenidas iluminadas|Cuando el vehículo es una moto", "Las bajas se llevan encendidas."],
  ],
  [ // 10 zona urbana
    [2, "En la ciudad alcanza con llevar las luces de posición.", false, "Posición y bajas."],
    [2, "De noche, por una avenida urbana bien iluminada, ¿qué llevás encendido?", "Luces de posición y bajas|Sólo posición, porque hay luz|Luces altas|Balizas", "En zona urbana: posición y bajas."],
    [4, "¿Cuál de estas combinaciones es la obligatoria dentro de la ciudad?", "Posición y bajas|Posición y altas|Bajas y balizas|Altas y rompenieblas", "Posición + bajas."],
  ],
  [ // 11 luz alta
    [1, "La luz alta está permitida en zona rural.", true, "En la ciudad se usan bajas."],
    [2, "Vas de noche por una calle urbana oscura. ¿Podés circular con la luz alta?", "No, la luz alta es para zona rural|Sí, porque está oscura|Sí, si vas en moto|Sí, si no hay semáforos", "En zona urbana: posición y bajas."],
    [4, "¿En cuál de estos lugares corresponde usar la luz alta?", "Una ruta en zona rural|Una avenida de Vicente López|Un banco de niebla|Un túnel dentro de la ciudad", "En niebla la luz alta rebota; en ciudad no va."],
  ],
  [ // 12 puesta a punto
    [2, "Si el motor anda desparejo se puede dejar la reparación para más adelante, no afecta la seguridad.", false, "Debe repararse de inmediato."],
    [2, "Notás que tu moto consume mucho más y echa humo. ¿Qué corresponde?", "Repararlo de inmediato|Esperar a la próxima VTV|Circular sólo de día|Usar otro combustible y seguir", "Mala puesta a punto: reparar ya."],
    [4, "¿Cuál es la conducta correcta ante una puesta a punto incorrecta, aunque el vehículo todavía funcione?", "Repararlo de inmediato|Repararlo recién si se detiene|Usarlo sólo en trayectos cortos|Repararlo antes del próximo viaje largo", "No se posterga."],
  ],
  [ // 13 consecuencias puesta a punto
    [2, "Una mala puesta a punto aumenta el consumo y la contaminación.", true, "Y el riesgo de fallas."],
    [3, "Una incorrecta puesta a punto sólo perjudica el bolsillo del dueño.", false, "También contamina y aumenta el riesgo de fallas."],
    [4, "¿Cuál de estas NO es consecuencia de una mala puesta a punto según la guía?", "Menor desgaste del motor|Mayor consumo|Más contaminación|Más probabilidad de fallas", "Todo lo demás empeora."],
  ],
  [ // 14 pinchadura
    [1, "Se te pincha una cubierta yendo en moto por la ruta. ¿Qué hacés?", "Reduzco, pongo giro a la derecha y voy a la banquina fuera de los carriles|Freno de golpe donde estoy|Sigo a la misma velocidad|Me detengo en el carril izquierdo", "Señalizar y salir de los carriles."],
    [2, "Ante una pinchadura conviene frenar a fondo en el mismo carril.", false, "Se disminuye la marcha y se va a la banquina."],
    [4, "Ordená correctamente lo que hacés ante un desperfecto en ruta.", "Disminuyo la marcha, señalizo a la derecha y salgo de los carriles|Freno a fondo, señalizo y salgo|Salgo de golpe y después señalizo|Señalizo a la izquierda, reduzco y me detengo en el medio", "Reducir, avisar, salir."],
  ],
  [ // 15 giro al pinchar
    [2, "Para salir hacia la banquina por una falla se usa el giro derecho.", true, "La banquina está a la derecha."],
    [3, "Ante una pinchadura se coloca el giro izquierdo para ir a la banquina.", false, "Se coloca el derecho."],
    [4, "Tu moto empieza a perder aire en plena ruta. ¿Qué luz de giro ponés para apartarte a la banquina?", "La derecha|La izquierda, para avisar que vas lento|Ninguna, usás luz alta|Cualquiera de las dos", "La señal indica hacia dónde vas, no qué rueda falla."],
  ],
  [ // 16 guardabarros
    [1, "Los guardabarros son obligatorios en una motocicleta.", true, "Obligatorios."],
    [2, "Le sacaste el guardabarros delantero a la moto por estética. ¿Puede circular?", "No, los guardabarros son obligatorios|Sí, si queda el trasero|Sí, en días secos|Sí, si aprobó la VTV el año pasado", "Sin excepción de clima."],
    [4, "¿Cuál de estas cosas es obligatoria en una moto?", "Los guardabarros|El parabrisas|El baúl trasero|La alarma", "La guía exige guardabarros, iluminación y frenos."],
  ],
];
})((window.VARIANTES = window.VARIANTES || {}));
