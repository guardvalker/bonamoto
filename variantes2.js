// Variantes: casco e indumentaria, y vehículo. Formato explicado en variantes1.js.
(function (V) {
V.casco = [
  [
    [1,"¿Quiénes deben usar chaleco reflectante?","Conductor y acompañante|Solo el conductor|Solo el acompañante|Ninguno","Obligatorio para todos los ocupantes."],
    [2,"¿El chaleco reflectante es obligatorio solo para el conductor?","No|Si|Solo de noche|Solo en ruta","Casco y chaleco son obligatorios para los ocupantes."],
    [3,"¿El acompañante está obligado a usar chaleco reflectante?","Si|No|Solo de noche|Solo en ruta","Los dos elementos, para todos."],
  ], // 0
  [
    [1,"¿Se puede circular sin casco en trayectos cortos?","No|Si|Solo el acompañante|Solo en el barrio","El casco es obligatorio siempre."],
    [2,"¿El acompañante debe usar casco?","Si|No|Solo en ruta|Solo en avenidas","Todos los ocupantes deben usar casco."],
    [3,"¿Cuándo puede viajar el acompañante sin casco?","Nunca|En trayectos cortos|A baja velocidad|De noche","No hay excepciones por distancia, velocidad u horario."],
  ], // 1
  [
    [2,"¿Son obligatorias las antiparras?","Si|No|Solo en ruta|Solo de noche","La guía: casco abrochado y antiparras, siempre."],
    [3,"¿Con el casco abrochado las antiparras son opcionales?","No|Si|Solo de día|Solo en calles","La guía las marca como obligatorias."],
    [3,"¿Cuál de estos elementos es obligatorio?","Antiparras|Coderas|Rodilleras|Botas altas","Antiparras: obligatorias. El resto es indumentaria recomendada."],
  ], // 2
  [
    [2,"¿Qué establece el Art. 40 inciso J?","El uso de casco normalizado|La velocidad máxima|La prioridad de paso|El límite de alcohol","Art. 40 inc. J."],
    [3,"¿El uso del casco está en el Art. 40 inciso A?","No, en el inciso J|Si|No, en el Art. 22|No, en el Art. 77","Es el inciso J."],
    [3,"¿En qué inciso del Art. 40 figura el uso del casco?","J|A|C|K","Art. 40 J: cascos normalizados."],
  ], // 3
  [
    [1,"¿Se puede seguir usando un casco que sufrió un golpe fuerte?","No|Si|Si no tiene rajaduras|Solo en calles","El daño puede no verse."],
    [2,"¿Un casco golpeado se cambia solo si el daño se ve?","No|Si|Solo si se rompe la visera|Solo si está vencido","Se reemplaza aunque el daño no resulte visible."],
    [3,"¿Qué se debe hacer con un casco que se cayó con fuerza?","Reemplazarlo|Pintarlo|Seguir usándolo|Cambiarle la correa","El casco puede haber perdido capacidad de absorción."],
  ], // 4
  [
    [2,"¿El casco absorbe el golpe dañándose?","Si|No|Solo la visera|Solo la correa","Lo dice la etiqueta."],
    [3,"¿Un casco sirve para varios golpes fuertes?","No|Si|Si es caro|Si no se ve el daño","Absorbe el impacto dañándose: después de un golpe fuerte se cambia."],
    [3,"¿Por qué se cambia el casco después de un golpe?","Porque absorbe el impacto dañándose|Porque cambia el talle|Porque se vence la garantía|Porque se raya la pintura","Protege una vez contra un golpe fuerte."],
  ], // 5
  [
    [3,"¿Qué norma IRAM debe figurar en la etiqueta del casco?","IRAM 3621/62|IRAM 1234|IRAM 9001|IRAM 3952/00","Norma IRAM 3621/62."],
    [3,"¿La norma argentina de cascos es la IRAM 3952?","No, es la 3621|Si|No, es la 9001|No, es la 1234","Es la IRAM 3621/62."],
    [3,"¿Cuál es la norma argentina de cascos?","IRAM 3621/62|IRAM 3612/62|IRAM 3261/62|IRAM 3621/26","IRAM 3621/62."],
  ], // 6
  [
    [3,"¿El casco normalizado nacional lleva C.H.A.S.?","Si|No|Solo los importados|Solo los integrales","Es parte de la certificación."],
    [3,"¿El casco necesita V.T.V.?","No, lleva C.H.A.S.|Si|Si, cada año|No, lleva cédula verde","La VTV es del vehículo; el casco lleva C.H.A.S."],
    [3,"¿Cómo se llama el certificado del casco?","C.H.A.S.|C.H.O.S.|R.U.T.A.|V.T.V.","Norma IRAM y C.H.A.S."],
  ], // 7
  [
    [1,"¿El casco protege desabrochado?","No|Si|Si es integral|Solo a baja velocidad","Debe permanecer abrochado durante la circulación."],
    [2,"¿Se puede circular con el casco sin abrochar?","No|Si|Solo en calles|Solo a menos de 40 km/h","Ajustado y abrochado."],
    [3,"¿Cómo debe calzar el casco?","Ajustado|Holgado|Flojo|Un talle más grande","Las dos condiciones juntas."],
  ], // 8
  [
    [1,"¿El talle del casco depende del contorno de la cabeza?","Si|No, del peso|No, de la altura|No, de la edad","Se mide el contorno de la cabeza."],
    [2,"¿Qué se mide para elegir el casco?","El contorno de la cabeza|El largo de la cara|La altura del cuerpo|El ancho de hombros","Circunferencia del cráneo."],
    [3,"¿El talle del casco se elige según el peso?","No|Si|Solo en menores|Solo en acompañantes","Sólo importa la cabeza."],
  ], // 9
  [
    [2,"¿Qué talle de casco corresponde a una cabeza de 58 cm?","M|S|L|XL","M: 57 a 58 cm."],
    [3,"¿A qué medida corresponde el talle M?","57 a 58 cm|55 a 56 cm|59 a 60 cm|61 a 62 cm","58 cm es M. L empieza en 59."],
    [3,"¿Qué talle usa una cabeza de 59 cm?","L|M|S|XL","M: 57-58. L: 59-60."],
  ], // 10
  [
    [2,"¿A qué medida corresponde el talle L?","59 a 60 cm|57 a 58 cm|61 a 62 cm|55 a 56 cm","L: 59 a 60 cm."],
    [3,"¿Qué talle corresponde a 59 cm de cabeza?","L|XL|M|XXL","59-60 es L. Más grande no protege."],
    [3,"¿Con 60 cm de cabeza se debe usar talle XL?","No, L|Si|No, M|No, XXL","Un casco grande puede provocar lesiones serias."],
  ], // 11
  [
    [3,"¿Qué talle corresponde a una cabeza de 53 cm?","XS|S|M|L","XS: 53-54."],
    [3,"¿Una cabeza de 55 cm usa talle XS?","No, S|Si|No, M|No, L","55 ya es S (55-56)."],
    [3,"¿A qué medida corresponde el talle S?","55 a 56 cm|53 a 54 cm|57 a 58 cm|59 a 60 cm","XS 53-54, S 55-56."],
  ], // 12
  [
    [3,"¿Qué talle corresponde a una cabeza de 63 cm?","XXL|XL|L|M","XXL: 63-64."],
    [3,"¿Qué talle corresponde a una cabeza de 62 cm?","XL|L|XXL|M","XL: 61-62."],
    [3,"¿A qué medida corresponde el talle XXL?","63 a 64 cm|61 a 62 cm|59 a 60 cm|65 a 66 cm","59-60 es L; XL es 61-62."],
  ], // 13
  [
    [2,"¿Qué talle corresponde a una cabeza de 55 cm?","S|XS|M|L","S: 55-56."],
    [3,"¿Una cabeza de 56 cm usa talle M?","No, S|Si|No, XS|No, L","56 es S. M empieza en 57."],
    [3,"¿Qué talle corresponde a una cabeza de 54 cm?","XS|S|M|L","XS 53-54, S 55-56, XL 61-62."],
  ], // 14
  [
    [2,"¿De dónde es la homologación DOT?","Estados Unidos|Europa|Argentina|Japón","Department of Transportation."],
    [3,"¿DOT es la homologación europea?","No, es norteamericana|Si|No, es argentina|No, es japonesa","DOT es norteamericana; la europea es ECE."],
    [3,"¿Qué significa la marca DOT en un casco?","Homologación norteamericana|Homologación europea|Norma IRAM|Sin homologación","DOT: Department of Transportation."],
  ], // 15
  [
    [2,"¿De dónde es la homologación ECE R22?","Europa|Estados Unidos|Argentina|Japón","ECE/R22."],
    [3,"¿ECE R22 es la homologación de Estados Unidos?","No, es europea|Si|No, es argentina|No, es japonesa","Es europea."],
    [3,"¿Qué homologación corresponde a la Argentina?","IRAM|DOT|ECE|ANSI","IRAM, DOT y ECE."],
  ], // 16
  [
    [1,"¿Un casco sin golpes dura para siempre?","No|Si|Si es integral|Si es importado","Tienen vencimiento según el fabricante."],
    [3,"¿Quién determina el vencimiento del casco?","El fabricante|La Municipalidad|El seguro|La V.T.V.","Depende del fabricante: de 1 hasta 5 o 7 años."],
    [3,"¿Todos los cascos vencen en el mismo plazo?","No, depende del fabricante|Si, a los 5 años|Si, a los 7 años|No vencen","Puede variar de 1 hasta 5 o 7 años."],
  ], // 17
  [
    [1,"¿Se puede usar un casco con el acolchado vencido y flojo?","No|Si|Si la correa abrocha|Solo en calles","Debe calzar ajustadamente."],
    [2,"¿Un casco flojo sirve mientras no esté vencido?","No|Si|Solo de día|Solo en la ciudad","Se recomienda cambiarlo antes si ya no calza ajustado."],
    [3,"¿Cuándo se debe cambiar un casco?","Cuando queda flojo, golpeado o vencido|Solo cuando vence|Solo cuando se rompe|Cada 10 años","El ajuste manda sobre la fecha."],
  ], // 18
  [
    [1,"¿Qué puede provocar un casco demasiado grande?","Lesiones serias|Mayor protección|Nada|Solo incomodidad","Debe calzar ajustado."],
    [2,"¿Es mejor un casco grande que uno de su talle?","No|Si|Para viajes largos|En verano","Necesitás un casco de tu talle."],
    [3,"¿Qué talle de casco se debe usar?","El que corresponde a la cabeza|Uno más grande|Uno más chico|Cualquiera","La protección depende del ajuste."],
  ], // 19
  [
    [1,"¿Qué tipo de seguridad brinda el casco?","Pasiva|Activa|Ninguna|Preventiva","Reduce las lesiones."],
    [2,"¿Cuál de estos grupos es de seguridad pasiva?","Guantes, casco y chaleco|Frenos, casco y neumáticos|Dirección, suspensión y guantes|Neumáticos, chaleco y frenos","Los otros grupos mezclan activa y pasiva."],
    [3,"¿Para qué sirve la seguridad pasiva?","Para reducir las lesiones|Para evitar el accidente|Para gastar menos|Para frenar mejor","Activa evita; pasiva protege."],
  ], // 20
  [
    [2,"¿Qué tipo de seguridad son los frenos?","Activa|Pasiva|Ninguna|Documental","Ayudan a evitar el siniestro."],
    [3,"¿El casco es un elemento de seguridad activa?","No, pasiva|Si|No, ninguna|Solo en ruta","Son de seguridad pasiva."],
    [3,"¿Cuál de estos grupos es de seguridad activa?","Frenos, dirección y suspensión|Frenos, casco y neumáticos|Neumáticos, guantes y dirección|Suspensión, chaleco y frenos","Basta un elemento pasivo para que el grupo no sirva."],
  ], // 21
  [
    [2,"¿La dirección es un elemento de seguridad activa?","Si|No, pasiva|No, ninguna|Solo en ruta","Sirve para evitar el siniestro."],
    [3,"¿Cuál es de seguridad activa?","La suspensión|El casco|El chaleco|Los guantes","Suspensión: activa."],
    [3,"¿Cuál NO es un elemento de seguridad activa?","El casco|La suspensión|Los frenos|Los neumáticos","El casco es pasivo."],
  ], // 22
  [
    [2,"¿Los neumáticos son de seguridad pasiva?","No, activa|Si|No, ninguna|Solo de día","Son de seguridad activa."],
    [3,"¿Cuál es de seguridad pasiva?","El chaleco reflectante|Los neumáticos|La dirección|Los frenos","La guía lo cuenta como pasiva."],
    [3,"¿Qué tipo de seguridad es el chaleco reflectante?","Pasiva|Activa|Mecánica|Ninguna","Casco, guantes y chaleco: pasivos, según la guía."],
  ], // 23
  [
    [1,"¿Se recomienda circular en musculosa y short?","No|Si|En verano|En la ciudad","Conviene cubrir brazos y piernas."],
    [2,"¿Qué vestimenta es la adecuada?","Pantalón largo, campera, guantes y calzado cerrado|Bermuda, remera y zapatillas|Pantalón largo, musculosa y ojotas|Short, campera y botas","Cubrir brazos y piernas, guantes y calzado adecuado."],
    [3,"¿Dónde se recomienda usar protecciones?","Codos y rodillas|Orejas y nariz|Solo muñecas|Solo pecho","Codos y rodillas."],
  ], // 24
  [
    [1,"¿Se puede conducir descalzo?","No|Si|Con mucho calor|En la playa","Nunca descalzo."],
    [2,"¿Está permitido el uso de ojotas en trayectos cortos?","No|Si|Solo el acompañante|Solo en ciclomotor","Ojotas no, sin importar la distancia."],
    [3,"¿Cuál es un calzado adecuado?","Zapatillas atadas|Ojotas|Sandalias sueltas|Pantuflas","Firme y que proteja."],
  ], // 25
  [
    [1,"¿Es peligroso un calzado que puede deslizarse del pie?","Si|No|Solo en ruta|Solo con lluvia","Puede salirse en plena maniobra."],
    [2,"¿Se puede conducir con calzado suelto?","No|Si|Si es cerrado|Si va despacio","Cerrado no alcanza: tiene que quedar firme."],
    [3,"¿Cómo debe ser el calzado del motociclista?","Protector y firme en el pie|Abierto y liviano|Fácil de sacar|De suela lisa","Protección y firmeza."],
  ], // 26
  [
    [1,"¿Es obligatorio el chaleco reflectante?","Si|No|Solo en ruta|Solo con niebla","Devuelve la luz."],
    [2,"¿Un chaleco negro sin reflectivo cumple la norma?","No|Si|De día|En la ciudad","Tiene que ser retrorreflectante."],
    [3,"¿Qué chaleco es obligatorio?","El reflectante|El de abrigo|El antiviento|El de cuero","No alcanza con un color llamativo."],
  ], // 27
];

V.vehiculo = [
  [
    [1,"¿Se puede circular con 0,5 mm de dibujo en la cubierta?","No|Si|En la ciudad|Con tiempo seco","El mínimo es 1,0 mm."],
    [2,"¿Un neumático con 1,2 mm de dibujo está permitido?","Si|No, mínimo 1,6 mm|No, mínimo 2 mm|No, mínimo 3 mm","Para motocicletas: 1,0 mm."],
    [3,"¿Qué se debe hacer con una cubierta de 0,8 mm?","Cambiarla|Seguir usándola|Inflarla más|Usarla solo adelante","Cada neumático debe cumplir el mínimo."],
  ], // 0
  [
    [1,"¿La rueda motriz es la delantera?","No, la trasera|Si|Las dos|Depende del modelo","Es la trasera."],
    [2,"¿Qué rueda recibe la fuerza del motor?","La trasera|La delantera|Las dos|Ninguna","Motriz: la trasera."],
    [3,"¿Hacia qué rueda se desplaza el peso al acelerar?","La trasera|La delantera|Ninguna|Ambas por igual","Trasera, y el peso va atrás."],
  ], // 1
  [
    [1,"¿El peso se desplaza hacia atrás al acelerar?","Si|No, hacia adelante|No, a un costado|No se mueve","Modifica el centro de gravedad."],
    [3,"¿Al acelerar el peso va a la rueda delantera?","No, a la trasera|Si|A las dos|A ninguna","Va hacia atrás."],
    [3,"¿Qué rueda pierde peso al acelerar?","La delantera|La trasera|Ninguna|Las dos","Al acelerar la masa se desplaza atrás."],
  ], // 2
  [
    [2,"¿Qué luz adicional está permitida?","Rompenieblas|LED de colores|Estroboscópica|Blanca hacia atrás","Están prohibidas, salvo rompenieblas."],
    [2,"¿Se pueden colocar luces de colores decorativas?","No|Si|Solo de noche|Solo en ruta","Sólo rompenieblas."],
    [3,"¿Las luces rompenieblas están permitidas?","Si|No|Solo en la ciudad|Solo de día","La única excepción son los rompenieblas."],
  ], // 3
  [
    [1,"¿Se puede circular sin luz de giro?","No|Si, haciendo señas|Si, de día|Si, en calles","Son obligatorios."],
    [2,"¿Es obligatorio tener todos los sistemas de iluminación?","Si|No|Solo de noche|Solo en ruta","Iluminación completa."],
    [3,"¿Se puede circular con un freno que no funciona bien?","No|Si|Si el otro funciona|A baja velocidad","Las tres cosas."],
  ], // 4
  [
    [1,"¿Una moto nueva puede circular sin patente?","No|Si|Por 30 días|Por el barrio","Está prohibido circular sin ella."],
    [2,"¿Qué tipo de falta es circular sin patente?","Grave|Leve|No es falta|Administrativa sin multa","Sin patente no se circula."],
    [3,"¿Se puede llevar la patente en la mochila?","No|Si|Si se muestra al agente|Con cédula verde","En el lugar destinado, sin excepción."],
  ], // 5
  [
    [1,"¿La patente puede ir en cualquier parte del vehículo?","No|Si, si se lee|En el costado|Bajo el asiento","Sólo en los lugares destinados."],
    [2,"¿Se puede atar la patente al costado de la moto?","No|Si|Por una semana|Si se lee bien","Sin excepción."],
    [3,"¿Dónde va la placa de dominio?","En el portapatente|Bajo el asiento|En el casco|En el parabrisas","Lugar destinado y visible."],
  ], // 6
  [
    [3,"¿Qué indican las chapas a cuadros rojos y amarillos?","Conductor hipoacúsico|Vehículo de emergencia|Conductor principiante|Carga peligrosa","Personas con problemas de audición."],
    [3,"¿De qué colores es el distintivo de conductor hipoacúsico?","Rojo y amarillo|Negro y amarillo|Rojo y blanco|Azul y amarillo","Conviene no contar con que escuche la bocina."],
    [3,"¿Qué forma tienen las chapas del conductor hipoacúsico?","Bandera a cuadros|Círculo|Triángulo|Rombo","Rojo y amarillo."],
  ], // 7
  [
    [3,"¿El distintivo de hipoacúsico va atrás junto a la patente?","Si|No, en el parabrisas|No, solo adelante|No, en el techo","Se ve de atrás y de adelante."],
    [3,"¿El distintivo de hipoacúsico se coloca solo adelante?","No|Si|Solo en motos|Solo en autos","También atrás, junto a la patente."],
    [3,"¿Cuántas chapas de hipoacúsico lleva un auto?","Tres|Una|Dos|Cuatro","Una atrás y dos adelante."],
  ], // 8
  [
    [1,"¿De día es obligatorio llevar la luz baja?","Si|No|Solo en ruta|Solo con niebla","Siempre encendidas."],
    [2,"¿Con pleno sol se puede circular con las luces apagadas?","No|Si|En la ciudad|En moto","Luces bajas encendidas."],
    [3,"¿Cuándo se puede circular con las luces apagadas?","Nunca|De día|En avenidas iluminadas|En motocicleta","Las bajas se llevan encendidas."],
  ], // 9
  [
    [2,"¿En la ciudad alcanza con las luces de posición?","No|Si|De día|En avenidas","Posición y bajas."],
    [2,"¿Qué luces se usan de noche en una avenida?","Posición y bajas|Solo posición|Altas|Balizas","En zona urbana: posición y bajas."],
    [3,"¿Se usa la luz baja en zona urbana?","Si|No|Solo de noche|Solo con lluvia","Posición + bajas."],
  ], // 10
  [
    [1,"¿Se puede usar la luz alta en zona rural?","Si|No|Solo de día|Solo con niebla","En la ciudad se usan bajas."],
    [2,"¿Se puede usar la luz alta en zona urbana?","No|Si|En calles oscuras|En motocicleta","En zona urbana: posición y bajas."],
    [3,"¿En qué lugar corresponde la luz alta?","Ruta en zona rural|Avenida|Banco de niebla|Túnel urbano","En niebla la luz alta rebota; en ciudad no va."],
  ], // 11
  [
    [2,"¿Se puede postergar la reparación de un motor desparejo?","No|Si|Hasta la V.T.V.|Si no hace ruido","Debe repararse de inmediato."],
    [2,"¿Qué se debe hacer si la moto consume mucho y echa humo?","Repararla de inmediato|Esperar la V.T.V.|Circular de día|Cambiar de combustible","Mala puesta a punto: reparar ya."],
    [3,"¿Cuándo se repara una puesta a punto incorrecta?","De inmediato|Cuando se detiene|Antes de un viaje largo|En el próximo service","No se posterga."],
  ], // 12
  [
    [2,"¿La mala puesta a punto aumenta el consumo?","Si|No|Solo en ruta|Solo en invierno","Y el riesgo de fallas."],
    [3,"¿La mala puesta a punto contamina más?","Si|No|Solo en diésel|Solo en la ciudad","También contamina y aumenta el riesgo de fallas."],
    [3,"¿Cuál NO es consecuencia de una mala puesta a punto?","Menor desgaste|Mayor consumo|Más contaminación|Más fallas","Todo lo demás empeora."],
  ], // 13
  [
    [1,"¿Dónde se debe detener la moto por un desperfecto en ruta?","En la banquina|En el carril derecho|En el carril izquierdo|Sobre la línea divisoria","Señalizar y salir de los carriles."],
    [2,"¿Ante una pinchadura se debe frenar a fondo?","No|Si|En el carril|Con el freno delantero","Se disminuye la marcha y se va a la banquina."],
    [3,"¿Qué se hace primero ante un desperfecto en ruta?","Disminuir la marcha y señalizar|Frenar a fondo|Cruzar a la izquierda|Acelerar","Reducir, avisar, salir."],
  ], // 14
  [
    [2,"¿Para salir a la banquina se usa el giro derecho?","Si|No, el izquierdo|No, la luz alta|No se señaliza","La banquina está a la derecha."],
    [3,"¿Ante una pinchadura se pone el giro izquierdo?","No, el derecho|Si|Los dos apagados|La luz alta","Se coloca el derecho."],
    [3,"¿Hacia qué lado se sale de la ruta por una falla?","A la derecha|A la izquierda|Al centro|A cualquiera","La señal indica hacia dónde vas, no qué rueda falla."],
  ], // 15
  [
    [1,"¿Puede circular una moto sin guardabarros?","No|Si|En días secos|En la ciudad","Obligatorios."],
    [2,"¿Se puede quitar el guardabarros delantero?","No|Si|Si queda el trasero|Por estética","Sin excepción de clima."],
    [3,"¿Qué elemento es obligatorio en una moto?","Guardabarros|Parabrisas|Baúl|Alarma","La guía exige guardabarros, iluminación y frenos."],
  ], // 16
];

})(window.VARIANTES = window.VARIANTES || {});
