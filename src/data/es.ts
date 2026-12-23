import type { EsHome, EsService } from './types';

export const esHome: EsHome = {
  title: 'Reparación de equipos de restaurante | Restaurant Repair USA',
  description:
    'Reparación de equipos de cocina comercial las 24 horas en Broward, Palm Beach y Martin: refrigeración, hielo, hornos y freidoras. Llame al (866) 627-7889.',
  h1: 'Reparación de equipos de cocina comercial, las 24 horas',
  lede: 'Cuando un equipo se daña en pleno servicio, cada hora cuenta. Restaurant Repair USA repara refrigeración, máquinas de hielo, hornos, freidoras y mucho más en los condados de Broward, Palm Beach y Martin. Llame a cualquier hora y le contesta un técnico.',
  sections: [
    {
      heading: 'Equipos que reparamos',
      paragraphs: [
        'Trabajamos con equipos a gas, eléctricos y de vapor en restaurantes, bares, hoteles, cafeterías, panaderías y cocinas institucionales. Reparamos, cambiamos piezas y damos mantenimiento preventivo.',
      ],
      bullets: [
        'Refrigeración comercial: cámaras frías, congeladores, refrigeradores verticales y refrigeradores bajo mostrador',
        'Máquinas de hielo modulares, bajo mostrador, de hielo en escamas y de hielo granulado',
        'Abatidores de temperatura, máquinas de gelato y enfriadores de vino',
        'Estufas, hornos de convección y hornos combi',
        'Hornos de pizza de ladrillo, de piso y de banda',
        'Freidoras a gas y eléctricas, con sus sistemas de filtración',
        'Máquinas lavaplatos, vaporeras, cocedores de pasta, batidoras, rebanadoras y máquinas de espresso',
      ],
    },
    {
      heading: 'Por qué llamar a Restaurant Repair USA',
      bullets: [
        'Le contesta un técnico. La línea está abierta día y noche, 365 días al año. No lo atiende una grabadora ni un servicio de contestación, sino alguien que entiende el equipo y puede enviar la reparación.',
        'Servicio el mismo día. La mayoría de las llamadas de emergencia reciben visita ese mismo día, casi siempre en unas pocas horas.',
        'Con licencia, certificados por el fabricante y asegurados. El trabajo de gas, refrigerante y electricidad lo hace personal certificado. Nuestros técnicos tienen la certificación EPA 608, Tipos I, II y III.',
        'Sabe qué falló antes de que empecemos. El técnico le explica la causa y las opciones de reparación, y usted decide. Si reparar no le conviene, lo sabrá antes de pagar por ello.',
      ],
    },
    {
      heading: 'Cómo funciona, en tres pasos',
      bullets: [
        'Llame al (866) 627-7889. Cuéntenos qué equipo falló, qué está haciendo y dónde está su negocio. Si hay producto en riesgo o está en pleno servicio, díganoslo: eso define la prioridad.',
        'Diagnóstico en el lugar. El técnico va con el camión surtido de los repuestos que más se gastan, encuentra la causa y le explica las opciones antes de reparar. Si la pieza está en el camión, el cambio se hace en esa misma visita.',
        'De vuelta a cocinar. Antes de irnos probamos el equipo trabajando a temperatura real y dejamos limpia su estación.',
      ],
    },
    {
      heading: 'Dónde trabajamos',
      paragraphs: [
        'Atendemos restaurantes y negocios de comida en los condados de Broward, Palm Beach y Martin. En Broward eso incluye Fort Lauderdale, Hollywood y Pompano Beach; en Martin, Stuart, Jensen Beach, Palm City y Hobe Sound.',
        'En el condado de Palm Beach vamos desde Tequesta, en el norte, hasta Boca Raton, en el sur:',
      ],
      bullets: [
        'Tequesta',
        'Jupiter',
        'North Palm Beach',
        'Palm Beach Gardens',
        'Riviera Beach',
        'West Palm Beach',
        'Royal Palm Beach',
        'Wellington',
        'Palm Springs',
        'Greenacres',
        'Lake Worth Beach',
        'Lantana',
        'Boynton Beach',
        'Delray Beach',
        'Boca Raton',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Hablan español?',
      a: 'Sí. Puede llamarnos y explicar el problema en español, y le contamos en español qué encontramos y qué reparamos.',
    },
    {
      q: '¿Qué tan rápido puede llegar un técnico?',
      a: 'Apenas recibimos su llamada, asignamos al técnico libre que esté más cerca. Casi todas las emergencias reciben visita el mismo día, por lo general en unas pocas horas. Una cámara fría llena de producto que está perdiendo temperatura pasa al frente de la fila.',
    },
    {
      q: '¿De verdad contestan las 24 horas?',
      a: 'Sí. La línea de emergencia la atiende un técnico a toda hora, los 365 días del año, incluidos los fines de semana y los días festivos. Si la freidora se apaga un sábado de madrugada, usted habla con alguien que puede enviar la reparación.',
    },
    {
      q: '¿Reparan hornos de pizza, hornos combi y otros equipos especializados?',
      a: 'Sí. Atendemos hornos de pizza de ladrillo, de piso y de banda, hornos combi, cocedores de pasta y máquinas de espresso comerciales, además de la refrigeración y los equipos de línea de cualquier cocina.',
    },
    {
      q: '¿Cómo sé si conviene reparar o reemplazar?',
      a: 'El técnico le explica qué falló, qué opciones tiene y cuánta vida útil le queda al equipo. Si la reparación no tiene sentido, se lo advertimos desde el principio y vemos con usted las opciones de reemplazo. La decisión siempre es suya.',
    },
    {
      q: '¿Hacen mantenimiento preventivo?',
      a: 'Sí. Podemos programar visitas según los equipos que usted tiene: limpieza de serpentines, revisión de empaques y filtros, calibración y descalcificación. El mantenimiento a tiempo encuentra muchas fallas antes de que se conviertan en una llamada de madrugada.',
    },
    {
      q: '¿Qué zonas cubren?',
      a: 'Los condados de Broward, Palm Beach y Martin. En Palm Beach llegamos a Boca Raton, Delray Beach, Boynton Beach, West Palm Beach, Wellington, Palm Beach Gardens y Jupiter, entre otras ciudades.',
    },
  ],
};

const esServicesRaw: EsService[] = [
  {
    slug: 'reparacion-emergencia-24-7',
    en: '24-7-emergency-repair',
    name: 'Reparación de emergencia 24/7',
    title: 'Reparación de emergencia 24/7 | Restaurant Repair USA',
    description:
      'Servicio de emergencia para equipos de cocina comercial, 24 horas y 365 días, en Broward, Palm Beach y Martin. Contesta un técnico. Llame al (866) 627-7889.',
    h1: 'Reparación de emergencia 24/7 para cocinas comerciales',
    lede: 'Un sábado a las nueve de la noche, el termómetro de la cámara fría pasa de 50°F y sigue subiendo, y las demás compañías no abren hasta el lunes. Nuestra línea de emergencia la contesta un técnico a cualquier hora, los 365 días del año, en los condados de Broward, Palm Beach y Martin.',
    sections: [
      {
        heading: 'Qué significa 24/7 para nosotros',
        paragraphs: [
          'Los equipos de cocina suelen fallar en el peor momento: un viernes a la hora pico, el Día de las Madres, en medio de un evento grande. Cada hora que siguen dañados, usted paga sueldos mientras pide disculpas a sus clientes.',
          'Por eso la línea funciona a toda hora, todos los días del año, incluidos los festivos. No hay grabadora ni servicio de contestación: contesta un técnico que entiende el equipo y puede enviar a alguien. Casi todas las emergencias reciben visita el mismo día, normalmente a las pocas horas.',
        ],
      },
      {
        heading: 'Las emergencias que más atendemos',
        bullets: [
          'Cámara fría o congelador perdiendo temperatura con producto adentro. Es la falla más costosa de la cocina y va primero. Mientras llegamos, mantenga la puerta cerrada, junte el producto en lo que siga frío y no rompa el hielo del evaporador.',
          'La única freidora fuera de servicio en plena noche de trabajo. Un piloto apagado, un límite de seguridad disparado o una termopila agotada suelen resolverse en la primera visita.',
          'Horno o estufa que no enciende con el salón lleno. Fallas de encendido, válvulas de gas y dispositivos de seguridad. Si huele a gas, salga del local y llame a la compañía de gas o al 911 antes de llamarnos.',
          'Máquina lavaplatos parada. Sin un lavado y sanitizado correctos, la vajilla no cumple con el código de alimentos.',
          'Máquina de hielo sin producir un fin de semana de verano. En Florida, sin hielo el bar se detiene.',
        ],
      },
      {
        heading: 'Cómo funciona el servicio de emergencia',
        bullets: [
          'Usted llama y le contesta un técnico. En menos de un minuto le preguntamos qué falló, qué está haciendo el equipo y qué está en riesgo, y le damos un tiempo de llegada realista.',
          'Le decimos qué hacer mientras llegamos. Cuando no hay riesgo, puede empezar a proteger su producto: reorganizar la cámara fría o desconectar un equipo que hizo corto.',
          'Diagnóstico y reparación. El técnico lleva las piezas que más fallan de noche, como encendedores, termopares, contactores, capacitores, termostatos y correas. Antes de reparar le explica la falla y las opciones. Una emergencia no lo obliga a aprobar algo que no entiende.',
        ],
      },
      {
        heading: 'Qué equipos cubre',
        paragraphs: [
          'La línea de emergencia cubre cualquier equipo que atendemos: cámaras frías, congeladores y refrigeradores, máquinas de hielo, estufas y hornos, hornos de pizza, freidoras, máquinas lavaplatos y otros equipos de línea, a gas, eléctricos y de vapor.',
        ],
      },
      {
        heading: 'Cómo evitar la próxima llamada de madrugada',
        paragraphs: [
          'Muchas fallas nocturnas avisaron semanas antes. La freidora tardaba en recuperar temperatura, la cámara andaba un grado más caliente, la máquina de hielo producía cada vez menos. Una visita de mantenimiento preventivo encuentra esos problemas en horario normal, antes de que detengan la cocina.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué cuenta como emergencia?',
        a: 'Cualquier falla que le esté costando producto o ventas en este momento: una cámara fría que pierde frío con el inventario adentro, una freidora o un horno sin respaldo que se detiene en pleno servicio, una máquina lavaplatos que inunda el piso o una máquina de hielo sin producir en pleno verano. Si la falla aguanta hasta el día siguiente, le avisamos y agendamos la visita a primera hora.',
      },
      {
        q: '¿Qué tan rápido llega el técnico?',
        a: 'Asignamos al técnico libre más cercano desde el primer minuto y le damos un tiempo de llegada realista antes de que confirme. La mayoría de las emergencias se atienden el mismo día, casi siempre en unas pocas horas. Cuando hay producto en riesgo, la refrigeración se atiende primero.',
      },
      {
        q: '¿Qué hago mientras llega el técnico?',
        a: 'Depende del equipo. Con una cámara fría, mantenga la puerta cerrada y registre cada lectura del termómetro junto con la hora. Si un equipo eléctrico disparó el breaker, no lo reactive una y otra vez. Si huele a gas, salga del local y llame a la compañía de gas o al 911.',
      },
      {
        q: '¿Atienden en días festivos?',
        a: 'Sí. La línea funciona los 365 días del año, incluidos el Día de Acción de Gracias, Navidad y Año Nuevo. Contesta un técnico, igual que cualquier otro día.',
      },
    ],
  },
  {
    slug: 'reparacion-refrigeracion-comercial',
    en: 'commercial-refrigeration-repair',
    name: 'Reparación de refrigeración comercial',
    title: 'Reparación de refrigeración comercial en el sur de Florida',
    description:
      'Reparación de refrigeración comercial 24/7 en Broward, Palm Beach y Martin: cámaras frías, congeladores y refrigeradores. Llame al (866) 627-7889.',
    h1: 'Reparación de cámaras frías, congeladores y refrigeradores comerciales',
    lede: 'Cuando una cámara fría falla, todo el inventario empieza a correr contra el reloj. Atendemos a cualquier hora cámaras frías, congeladores y refrigeradores de todo tipo, verticales o bajo mostrador, porque la refrigeración no espera al horario de oficina.',
    sections: [
      {
        heading: 'Mientras llega el técnico',
        paragraphs: [
          'Otros equipos fallan y solo detienen una estación. La refrigeración, en cambio, pone en riesgo la carne para el fin de semana, las bases y salsas ya preparadas y el pescado fresco, que no es barato. Por eso va primero en nuestra línea de emergencia. Lo que haga en los primeros 30 minutos puede salvar buena parte del producto:',
        ],
        bullets: [
          'Mantenga la puerta cerrada. Una cámara que nadie abre conserva el frío mucho más tiempo.',
          'Pase el producto de más valor a otro equipo que siga enfriando.',
          'Apunte cada lectura del termómetro y a qué hora la tomó. Ese registro le sirve al inspector de salud y a su aseguradora.',
          'Si el evaporador está cubierto de hielo, no lo golpee ni lo raspe.',
        ],
      },
      {
        heading: 'Lo que más daña la refrigeración en el sur de Florida',
        bullets: [
          'Serpentín del condensador sucio. Es la falla evitable más común. La grasa, la harina y el polvo lo tapan, el sistema trabaja recalentado, pierde capacidad y termina forzando el compresor. Con el calor de Florida, esto pasa mucho más rápido.',
          'Evaporador congelado. Si el serpentín está cubierto de escarcha, no circula aire. La causa puede ser el temporizador o la resistencia de deshielo, una puerta que se quedó abierta o empaques dañados que dejan entrar el aire húmedo de la cocina.',
          'Compresor con ciclos cortos, que enciende y se apaga una y otra vez. Muchas veces es el relé o el capacitor de arranque, una reparación sencilla. Si se deja pasar, puede acabar con el compresor.',
          'Ventilador del evaporador que no gira. En los refrigeradores verticales se nota porque las repisas de abajo enfrían y las de arriba no.',
          'Puertas, empaques y cortinas de tiras. Parecen detalles, pero causan muchas llamadas por temperatura alta y suben la factura de electricidad.',
        ],
      },
      {
        heading: 'El refrigerante es trabajo para técnicos con certificación EPA 608',
        paragraphs: [
          'La carga, la recuperación y la reparación de fugas de refrigerante están reguladas por normas federales de la EPA. Agregar gas sin encontrar la fuga solo pospone la falla: el refrigerante vuelve a escaparse y usted paga dos veces. Nuestros técnicos ubican la fuga, le explican la reparación y dejan el trabajo documentado.',
        ],
      },
      {
        heading: '¿Reparar o reemplazar?',
        paragraphs: [
          'Ventiladores, empaques, relés y controles casi siempre se reparan: las piezas se consiguen y el trabajo es rápido. La decisión se complica cuando falla el sistema sellado y el equipo ya tiene más de una década. A veces la reparación sigue siendo lo mejor; otras veces, un equipo nuevo cuesta un poco más y consume menos electricidad durante muchos años. Le explicamos las dos opciones y usted decide.',
        ],
      },
      {
        heading: 'Mantenimiento que evita la llamada de madrugada',
        bullets: [
          'Limpiar el serpentín del condensador cada tres meses, o más seguido si el equipo está cerca de freidoras y planchas.',
          'Revisar empaques y bisagras de las puertas, y cambiar los que estén rotos.',
          'Confirmar que el deshielo funcione y que el evaporador no acumule hielo.',
          'Llevar un registro diario de temperaturas: cámaras frías a 35–38°F y congeladores a 0°F o menos.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿A qué temperatura debe estar mi cámara fría?',
        a: 'El código de alimentos de la FDA exige mantener los alimentos fríos a 41°F o menos. La mayoría de las cocinas ajustan la cámara fría a 35–38°F para tener margen, y los congeladores a 0°F o menos.',
      },
      {
        q: '¿Por qué mi cámara fría no mantiene la temperatura?',
        a: 'Las causas más comunes son un condensador sucio, un evaporador congelado, un ventilador que no gira, empaques rotos o una puerta que no cierra bien. Si además el compresor arranca y se apaga seguido o hace ruido, llame antes de que se dañe.',
      },
      {
        q: '¿Pueden solo recargar el refrigerante?',
        a: 'Si falta refrigerante, hay una fuga. Recargar sin repararla es pagar dos veces por el mismo problema. Ubicamos la fuga, la reparamos y luego cargamos el sistema conforme a las normas de la EPA.',
      },
      {
        q: '¿Atienden refrigeración de noche y los fines de semana?',
        a: 'Sí. La línea de emergencia la contesta un técnico a toda hora, todos los días del año, y las cámaras con producto adentro pasan primero.',
      },
    ],
  },
  {
    slug: 'reparacion-maquinas-de-hielo',
    en: 'ice-machine-repair',
    name: 'Reparación de máquinas de hielo',
    title: 'Reparación de máquinas de hielo | Restaurant Repair USA',
    description:
      'Reparamos máquinas de hielo comerciales en Broward, Palm Beach y Martin: baja producción, sarro, cubos turbios y fugas. 24/7. Llame al (866) 627-7889.',
    h1: 'Reparación de máquinas de hielo comerciales',
    lede: 'En pleno verano, la máquina de hielo sostiene las ventas del bar, cumple con el código de salud y llena cada vaso de té helado. Reparamos máquinas modulares, bajo mostrador y de hielo en escamas, a cualquier hora.',
    sections: [
      {
        heading: 'Las fallas se anuncian antes',
        paragraphs: [
          'Casi ninguna máquina de hielo se detiene de un día para otro. Primero produce menos, los cubos salen más chicos y el depósito tarda más en llenarse. Si se revisa en esa etapa, se evita el sábado sin hielo y los viajes a la gasolinera a comprar bolsas.',
        ],
      },
      {
        heading: 'Calor, agua dura y aire salado',
        paragraphs: [
          'Tres condiciones del sur de Florida explican la mayoría de las llamadas. El agua dura deja sarro en el evaporador: la congelación se vuelve lenta, al hielo le cuesta desprenderse y los cubos salen chicos, turbios o huecos.',
          'El calor también pesa. La producción nominal se calcula con aire a unos 70°F, y en un cuarto de máquinas caliente la unidad produce bastante menos aunque no tenga ninguna falla. Cerca del mar, el aire salado corroe y tapa los condensadores más rápido que tierra adentro.',
        ],
      },
      {
        heading: 'Lo que reparamos',
        bullets: [
          'Producción baja: sarro en el evaporador, condensador sucio, poca ventilación o filtros de agua vencidos.',
          'Hace hielo pero no lo suelta: válvula de gas caliente, sensor de grosor con costra mineral o flotador sucio.',
          'Se apaga sola: control del depósito, límites de seguridad o una tarjeta de control que muestra códigos de falla.',
          'Hielo de mala calidad: cubos turbios, chicos o con mal sabor, casi siempre por el agua o el sarro.',
          'Baba o moho en el depósito: el hielo es alimento, y la máquina se trata como superficie en contacto con alimentos. Descalcificar y sanitizar son dos pasos distintos, con productos distintos.',
          'Fugas de agua: drenajes tapados o sin pendiente, una válvula de entrada que no cierra o una bandeja agrietada.',
        ],
      },
      {
        heading: '¿Reparar o reemplazar?',
        paragraphs: [
          'Válvulas, sensores, flotadores, tarjetas y condensadores casi siempre se reparan, muchas veces en la misma visita. La pregunta aparece cuando falla el compresor en una máquina que ya lleva ocho o nueve veranos en Florida: ahí comparamos la reparación con una unidad nueva. A veces el problema real es que la máquina quedó chica para el negocio, y lo que hace falta es una segunda unidad.',
        ],
      },
      {
        heading: 'Cuidados para que no le falte hielo',
        bullets: [
          'Descalcifique y sanitice la máquina al menos dos veces al año, o más seguido en cocinas calurosas.',
          'Cambie los filtros de agua según el calendario del fabricante.',
          'Mantenga limpio el condensador y despejada la entrada de aire.',
          'Use una pala exclusiva para el hielo y guárdela fuera del depósito.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi máquina de hielo produce menos en verano?',
        a: 'La producción baja cuando sube la temperatura del aire y del agua. En un cuarto caliente y sin ventilación, la máquina rinde bastante menos que su capacidad nominal. Limpiar el condensador y mejorar la circulación de aire ayuda; en algunos casos conviene un condensador remoto.',
      },
      {
        q: '¿Cada cuánto hay que limpiar una máquina de hielo?',
        a: 'La mayoría de los fabricantes piden descalcificar y sanitizar al menos cada seis meses. En cocinas calurosas, con mucho uso o con levadura en el aire, como las panaderías, puede hacer falta cada tres meses. El manual de su equipo indica el intervalo exacto.',
      },
      {
        q: '¿Por qué el hielo sale turbio o hueco?',
        a: 'Casi siempre es el agua: presión baja, una válvula de entrada que falla, sarro en el sistema de distribución o un filtro vencido. El agua con muchos minerales también produce cubos turbios.',
      },
      {
        q: '¿Vale la pena reparar una máquina de hielo vieja?',
        a: 'Depende de qué falló. Las válvulas, los sensores, las bombas y los motores de ventilador casi siempre vale la pena cambiarlos. Si falla el compresor o el evaporador en una máquina con muchos años, compare el costo con el de una unidad nueva antes de decidir.',
      },
    ],
  },
  {
    slug: 'reparacion-hornos-comerciales',
    en: 'commercial-oven-repair',
    name: 'Reparación de hornos comerciales',
    title: 'Reparación de hornos comerciales | Restaurant Repair USA',
    description:
      'Reparación de estufas, hornos de convección y hornos combi en Broward, Palm Beach y Martin: encendido, ventiladores y sarro. 24/7. Llame al (866) 627-7889.',
    h1: 'Reparación de hornos y estufas comerciales',
    lede: 'Una estufa, un horno de convección y un horno combi fallan por razones muy distintas. Reparamos los tres, a gas y eléctricos, a cualquier hora.',
    sections: [
      {
        heading: 'Tres equipos, tres tipos de falla',
        paragraphs: [
          'Decir “se dañó el horno” puede significar cosas muy diferentes. Una estufa de seis hornillas cuyo horno no prende, un horno de convección con el ventilador chillando y un combi con un código de servicio en la pantalla tienen causas distintas. Tratarlos igual lleva a diagnósticos equivocados.',
        ],
      },
      {
        heading: 'Estufas: sencillas y resistentes',
        paragraphs: [
          'Las estufas de trabajo pesado suelen ser de los equipos más viejos de la cocina, y eso habla bien de ellas. Lo que falla con los años es predecible: válvulas de quemador endurecidas por la grasa que ya no regulan la llama, pilotos y encendedores sucios, termostatos de horno que se descalibran poco a poco y resortes o bisagras de puerta gastados. La mayoría de estas fallas se resuelve en una sola visita, y repararlas sale más a cuenta que comprar otra estufa.',
        ],
      },
      {
        heading: 'Hornos de convección: el ventilador y la puerta',
        paragraphs: [
          'Todo horno de convección gira alrededor de su ventilador. Cuando los rodamientos del motor se desgastan, se escucha un chillido que aumenta con la temperatura, y si el ventilador se debilita, las bandejas se doran de forma desigual. Revise también los empaques y cierres de la puerta: si el dorado es desigual cerca de la puerta, probablemente no está sellando. En los modelos a gas, el encendedor y la válvula se revisan en un orden fijo.',
        ],
      },
      {
        heading: 'Hornos combi: el agua manda',
        paragraphs: [
          'Un horno combi hace el trabajo de un horno, una vaporera y parte de los gabinetes de mantenimiento en caliente. Si se detiene, caen varias estaciones a la vez. En el sur de Florida su peor enemigo es el sarro: el generador de vapor alimentado con agua sin tratar se va tapando hasta que el equipo muestra códigos de error y bloquea funciones.',
          'Los empaques de la puerta sellan presión y humedad, así que se gastan con el uso y hay que cambiarlos de vez en cuando. A eso se suman los drenajes y una electrónica que trabaja en aire húmedo. Descalcificar con disciplina y tratar el agua alarga mucho la vida del equipo.',
        ],
      },
      {
        heading: 'Calibración: cuando el dial no dice la verdad',
        paragraphs: [
          'Muchas llamadas por un horno “dañado” son en realidad un problema de calibración. Sin darse cuenta, la cocina se acostumbró a marcar 375 para lograr 350, y un cocinero nuevo confía en el dial. Por eso, en todas nuestras visitas comprobamos con una sonda calibrada cuánto calor hay de verdad dentro del horno y lo comparamos con lo que marca el control. Toma pocos minutos y a veces resuelve todo.',
        ],
      },
      {
        heading: '¿Reparar o reemplazar?',
        bullets: [
          'Estufas: reparar casi siempre. Su mecánica es simple y las piezas se consiguen.',
          'Hornos de convección: reparar motores, encendido y puertas. Si la cavidad está muy deteriorada, conviene evaluar el reemplazo.',
          'Hornos combi: si trabajó con agua tratada, la reparación suele valer la pena. Uno que pasó años con agua sin tratar puede tener daños en el generador que cambian la cuenta. En cualquier caso, le damos los números claros.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi horno de convección hornea disparejo?',
        a: 'Las causas más comunes son un motor de ventilador débil o con rodamientos gastados, empaques de puerta que no sellan y un termostato descalibrado. También influye cargar el horno de más o bloquear la circulación de aire.',
      },
      {
        q: '¿Por qué el horno de mi estufa no llega a la temperatura?',
        a: 'Puede ser un termostato descalibrado, un piloto o encendedor sucio, o una válvula de gas que no abre bien. El técnico mide la temperatura real con una sonda y revisa el encendido antes de cambiar piezas. El trabajo de gas siempre lo hace un técnico certificado.',
      },
      {
        q: '¿Cada cuánto hay que descalcificar un horno combi?',
        a: 'Depende de la dureza del agua y del uso. Siga el programa de limpieza y descalcificación del fabricante y use el tratamiento de agua que recomienda. Si el equipo ya muestra códigos de sarro, conviene una revisión antes de que el generador se dañe.',
      },
      {
        q: '¿Qué hago si huele a gas cerca de la estufa?',
        a: 'No encienda nada ni accione interruptores. Salga del local con su personal y llame a la compañía de gas o al 911 desde afuera. Cuando le confirmen que es seguro volver a entrar, llámenos para revisar el equipo.',
      },
    ],
  },
  {
    slug: 'reparacion-hornos-de-pizza',
    en: 'pizza-oven-repair',
    name: 'Reparación de hornos de pizza',
    title: 'Reparación de hornos de pizza | Restaurant Repair USA',
    description:
      'Reparación de hornos de pizza de ladrillo, de piso y de banda en Broward, Palm Beach y Martin: zonas frías, pilotos y bandas. 24/7. Llame al (866) 627-7889.',
    h1: 'Reparación de hornos de pizza',
    lede: 'Reparamos hornos de pizza de ladrillo, de piso y de banda: zonas frías, pilotos que no encienden y bandas que se detienen. A cualquier hora, porque sin horno no hay pizzería.',
    sections: [
      {
        heading: 'Un horno de pizza tiene sus propias fallas',
        paragraphs: [
          'Sin horno, una pizzería solo tiene personal esperando. Estos hornos fallan de maneras que no se parecen a las de un horno común, y reiniciar el breaker no resuelve una zona fría en el piso. Conocemos los tres tipos, de piso, de banda y de ladrillo, y los revisamos hasta el último orificio del quemador.',
        ],
      },
      {
        heading: 'Las fallas más comunes',
        bullets: [
          'Puntos fríos en un horno de piso. En una esquina la masa sale blanca y en el centro se quema. Las causas habituales son orificios del quemador obstruidos o con óxido, el bulbo del termostato en mal estado o piedras agrietadas que reparten mal el calor. Cada causa tiene su propia reparación.',
          'Piloto que no enciende o se apaga. En los hornos de piso más antiguos suele ser el termopar o un orificio del piloto sucio. Bien hecha, es una reparación sencilla; mal hecha, es un riesgo de gas.',
          'La banda se frena o cambia de ritmo. Puede ser el motor que la mueve, una banda vencida o un control de velocidad defectuoso, y unos segundos de diferencia cambian todo el horneado.',
          'Se oye la chispa, pero el quemador no prende. El módulo de encendido, el sensor de llama y la válvula de gas se revisan en un orden fijo, sin cambiar piezas a ciegas.',
          'Horno de ladrillo que no sostiene la temperatura. Aislamiento deteriorado, ladrillos de la base agrietados o un quemador mal ajustado. En los hornos de cúpula a gas, reparar bien el refractario suele devolverles el rendimiento.',
        ],
      },
      {
        heading: 'Cómo es la visita',
        paragraphs: [
          'Cuando llama, le preguntamos qué tipo de horno tiene, qué está haciendo y qué temperatura alcanza de verdad. El camión lleva repuestos de lo que más se daña, como termopares, encendedores, motores de banda y termostatos, para que no pierda otro día esperando un pedido.',
          'En el lugar, el técnico revisa la presión del gas, la llama y los dispositivos de seguridad, y mide la temperatura real del piso contra la del control. Antes de reparar le explica la falla y las opciones, y antes de irse confirma que el horno recupera bien la temperatura.',
        ],
      },
      {
        heading: '¿Reparar o reemplazar?',
        paragraphs: [
          'Los hornos de piso son muy duraderos. Uno de 20 años con piedras nuevas, el quemador limpio y un termostato nuevo puede hornear tan bien como uno recién comprado, así que reparar suele ser lo correcto. Con los hornos de banda la decisión es más difícil: si la tarjeta de control, el motor de arrastre y la banda ya están todos gastados, la reparación puede acercarse a la mitad del costo de un equipo más nuevo, y en ese caso se lo decimos.',
          'En los de ladrillo, reparar casi siempre tiene sentido, porque muchas veces el horno forma parte de la construcción del local. Sea cual sea el horno, usted ve los números antes de decidir.',
        ],
      },
      {
        heading: 'Cuidados para seguir horneando',
        bullets: [
          'Una vez por semana, cepille la piedra y pase la aspiradora. Los restos de harina quemada alteran la temperatura.',
          'Mantenga limpias las entradas de aire del quemador. La harina en el aire las tapa y la llama se queda sin oxígeno.',
          'En los de banda, saque y limpie las bandejas de migas, y una vez al mes verifique que la banda esté alineada.',
          'Dos veces al año, haga que un técnico revise la presión del gas, los dispositivos de seguridad y la calibración.',
          'Si ve hollín alrededor del quemador o la llama se ve amarilla, apague el horno y llámenos. Si huele a gas u oye un silbido, salga del local y llame a la compañía de gas o al 911.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Por qué mi horno de piso tiene zonas frías?',
        a: 'Lo más común es un quemador con orificios sucios u oxidados, un termostato cuyo bulbo ya no lee bien o una piedra rajada. Cada causa se repara de forma distinta, así que conviene diagnosticarla antes de cambiar piezas.',
      },
      {
        q: '¿Por qué la banda de mi horno se detiene o va más lenta?',
        a: 'Suele ser un motor de arrastre gastado, una banda estirada o un control de velocidad que falla. Si la banda va más lenta de lo programado, la pizza sale quemada; si va más rápida, sale cruda.',
      },
      {
        q: '¿Puedo ajustar yo mismo el piloto o la válvula de gas?',
        a: 'No. Las válvulas, los pilotos y las conexiones de gas le corresponden a un técnico certificado. Usted sí puede mantener limpias las piedras, las bandejas de migas y las entradas de aire del quemador.',
      },
      {
        q: '¿Cada cuánto necesita mantenimiento un horno de pizza?',
        a: 'Limpieza de piedras cada semana; en los de banda, bandejas de migas y alineación cada mes; y, cada seis meses, una revisión técnica del gas, las seguridades y la calibración.',
      },
    ],
  },
  {
    slug: 'reparacion-freidoras-comerciales',
    en: 'commercial-fryer-repair',
    name: 'Reparación de freidoras comerciales',
    title: 'Reparación de freidoras comerciales | Restaurant Repair USA',
    description:
      'Reparación de freidoras comerciales 24/7 en Broward, Palm Beach y Martin: pilotos, límites de seguridad y recuperación lenta. Llame al (866) 627-7889.',
    h1: 'Reparación de freidoras comerciales',
    lede: 'En muchas cocinas, la freidora sostiene medio menú: papas, alitas, pescado. Reparamos freidoras a gas y eléctricas, con sus sistemas de filtración, a cualquier hora.',
    sections: [
      {
        heading: 'Lo que cuesta una freidora parada',
        paragraphs: [
          'Si lo frito es una parte grande de sus pedidos y la freidora se descompone un viernes en la noche, usted pierde esa parte de las ventas de la noche más fuerte de la semana, más las mesas que se van cuando la cocina se atrasa. Lo bueno es que las freidoras fallan de maneras conocidas, y casi todas se resuelven rápido si el diagnóstico sigue el orden correcto.',
        ],
      },
      {
        heading: 'Las fallas que más vemos',
        bullets: [
          'El piloto no prende o se apaga solo. En las freidoras a gas con sistema de milivoltios, si el piloto se apaga al soltar el botón, lo más probable es la termopila. Es una reparación económica cuando se revisa antes de culpar a la válvula de gas.',
          'El limitador de temperatura salta una y otra vez. Ese límite protege la cocina de un incendio de aceite. A veces falla el propio límite, pero muchas veces está avisando de un termostato que no corta o de aceite bajo. Nunca lo puentee ni lo anule.',
          'Recuperación lenta. La comida sale pálida y los tiempos se alargan. Las causas suelen ser un termostato fuera de calibración, quemadores con suciedad o un aceite tan gastado que ya no pasa bien el calor.',
          'Freidora eléctrica que calienta poco o dispara el breaker. Las resistencias se dañan por partes antes de fallar del todo, y una en corto dispara el breaker. Si se vuelve a disparar, no lo siga reactivando: llame a un técnico.',
          'Sistema de filtración que no funciona. Bombas que no ceban, líneas tapadas o empaques rotos. El aceite dura menos y el gasto sube sin que nadie lo note.',
        ],
      },
      {
        heading: 'Qué revisa el técnico',
        paragraphs: [
          'El técnico lleva las piezas que más fallan, como termopilas, límites, termostatos y encendedores, para evitar otro día con medio menú fuera. En la visita revisa:',
        ],
        bullets: [
          'La presión de gas o el voltaje, según el modelo',
          'La llama: azul y estable está bien; amarilla y floja indica mala combustión',
          'El termostato, comparado con un termómetro de referencia con el aceite a temperatura de trabajo, por lo general 325–375°F',
          'Que los dispositivos de seguridad corten donde deben',
          'La falla y las opciones de reparación, que le explica antes de empezar',
        ],
      },
      {
        heading: '¿Reparar o reemplazar?',
        paragraphs: [
          'Los controles, los quemadores, las resistencias, los dispositivos de seguridad y la filtración tienen reparación en casi todos los casos, sea cual sea la edad del equipo. La excepción es el tanque. Si tiene una fuga o una soldadura abierta, la falla es estructural: parcharlo es un riesgo y no ahorra dinero. Si llegamos a ese punto, se lo decimos con claridad y lo ayudamos a escoger un equipo nuevo.',
          'Si instala una freidora nueva, confirme que la conexión incluya un conector de gas flexible y un regulador adecuados. Es un paso que muchas entregas pasan por alto.',
        ],
      },
      {
        heading: 'Cuidados entre visitas',
        bullets: [
          'Limpie el tanque hirviendo agua con el limpiador indicado, según el calendario del fabricante.',
          'Filtre el aceite todos los días y cámbielo antes de que se oscurezca o haga espuma.',
          'Mantenga el aceite sobre la marca mínima; con aceite bajo, el límite de seguridad puede dispararse.',
          'Calibre el termostato dos veces al año.',
          'Dé servicio al sistema de filtración para que el aceite rinda lo que debe.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Por qué el piloto de mi freidora no se queda encendido?',
        a: 'En las freidoras a gas con sistema de milivoltios, la causa más común es una termopila agotada. También puede ser un piloto sucio o una corriente de aire. Si huele a gas, salga del local y llame a la compañía de gas o al 911.',
      },
      {
        q: '¿Puedo reiniciar el límite de seguridad?',
        a: 'Un reinicio puede servir para diagnosticar. Si se vuelve a disparar, apague la freidora y llame a un técnico: puede haber un termostato que no corta o aceite bajo. Nunca anule el límite.',
      },
      {
        q: '¿A qué temperatura debe estar el aceite?',
        a: 'La mayoría de los alimentos se fríen a 325–375°F. Si el aceite tarda mucho en volver a esa temperatura después de cada carga, la freidora necesita una revisión.',
      },
      {
        q: '¿Cuándo conviene reemplazar una freidora?',
        a: 'Cuando el tanque tiene fugas o soldaduras dañadas. Casi todo lo demás, como controles, quemadores, resistencias y filtración, tiene reparación.',
      },
    ],
  },
];

/** Display order: refrigeration and ice first, then the cooking line, then emergency service. */
const ES_ORDER = [
  'reparacion-maquinas-de-hielo',
  'reparacion-refrigeracion-comercial',
  'reparacion-hornos-comerciales',
  'reparacion-hornos-de-pizza',
  'reparacion-freidoras-comerciales',
  'reparacion-emergencia-24-7',
];

export const esServices: EsService[] = [...esServicesRaw].sort(
  (a, b) => ES_ORDER.indexOf(a.slug) - ES_ORDER.indexOf(b.slug),
);
