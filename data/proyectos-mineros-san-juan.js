// Datos heredados de agosto de 2026; revisión parcial IPEEM: 9 de diciembre de 2026.
// Fuente: https://web.sanjuan.gob.ar/ipeem/?page_id=129
export const proyectos = [
    {
      nombre: "Veladero",
      fuente: "https://monitor-rigi-desip-iiep.github.io/RIGI/aprobados.html",
      ubicacion: "Departamento Iglesia (Valle del Cura)",
      mineral: "Oro y plata",
      empresa: "Barrick Gold (62,5%, operador) y Shandong Gold (37,5%)",
      estado: "Operación",
      descripcion: "En producción desde 2005, es una de las minas de oro más importantes de Sudamérica. La ampliación de las fases 8 y 9 del sistema de lixiviación obtuvo aprobación RIGI mediante Resolución 413/2026."
    },
    {
      nombre: "Casposo",
      ubicacion: "Departamento Calingasta",
      mineral: "Oro y plata",
      empresa: "Casposo Argentina Ltd.",
      estado: "Operación (reactivada en 2025)",
      descripcion: "Reanudó la producción comercial en 2025 tras la modernización de planta. Genera empleo directo e indirecto en Calingasta y funciona como polo de procesamiento para proyectos cercanos mediante acuerdos de maquila."
    },
    {
      nombre: "Hualilán",
      ubicacion: "Departamento Ullum",
      mineral: "Oro y plata",
      empresa: "Challenger Gold (Australia)",
      estado: "Construcción / inicio productivo 2026",
      descripcion: "Primer proyecto aurífero en entrar en producción en Ullum. El mineral se procesará inicialmente en la planta de Casposo bajo acuerdo de maquila; avanza la construcción de mina e infraestructura."
    },
    {
      nombre: "Los Azules",
      fuente: "https://www.sec.gov/Archives/edgar/data/314203/000110465926091284/mux-20260630x10q.htm",
      ubicacion: "Departamento Calingasta",
      mineral: "Cobre",
      empresa: "McEwen Copper (con Rio Tinto, Stellantis y Mitsubishi como accionistas)",
      estado: "Factibilidad completada / preparación de decisión de inversión",
      descripcion: "DIA de explotación otorgada en diciembre de 2024 y RIGI aprobado en septiembre de 2025. Según el informe trimestral de McEwen al 30 de junio de 2026, avanza la ingeniería y preparación de la decisión final de inversión. Inversión total registrada en el monitor RIGI: USD 2.672 millones."
    },
    {
      nombre: "Vicuña (Josemaría + Filo del Sol)",
      fuente: "https://caem.com.ar/storage/2026/10/202607-reporte-mensual-de-datos-y-analisis-del-sector-minero-caem.pdf",
      ubicacion: "Departamento Iglesia (frontera con Chile)",
      mineral: "Cobre, oro y plata",
      empresa: "Vicuña Corp (Lundin Mining y BHP, 50/50)",
      estado: "Estudio de factibilidad / preparación para construcción",
      descripcion: "Integración de Josemaría y Filo del Sol en un único desarrollo cuprífero con economías de escala compartidas. Estudio de factibilidad e ingeniería básica 2025-2026; RIGI aprobado según reporte CAEM de julio de 2026, que informa USD 9.700 millones; emplazado a más de 4.000 msnm."
    },
    {
      nombre: "Luna Huasi",
      ubicacion: "Distrito Vicuña, Cordillera de los Andes",
      mineral: "Cobre, oro y plata",
      empresa: "NGEx Minerals (Grupo Lundin, Canadá)",
      estado: "Exploración avanzada",
      descripcion: "Las campañas de perforación 2024-2025 confirmaron mineralización de cobre de alta ley, con recursos que en estimaciones iniciales podrían superar a los de Filo del Sol y Josemaría. Uno de los programas de exploración más activos de San Juan."
    },
    {
      nombre: "Pachón",
      ubicacion: "Departamento Calingasta",
      mineral: "Cobre y molibdeno",
      empresa: "Glencore",
      estado: "Estudio de factibilidad",
      descripcion: "Ubicado a 5 km de la frontera con Chile, a más de 3.600 msnm. Estudio de factibilidad en curso (2025-2026); uno de los mayores depósitos de cobre del país, con proyección de vida útil de varias décadas."
    },
    {
      nombre: "Altar",
      ubicacion: "Departamento Calingasta",
      mineral: "Cobre, oro y plata",
      empresa: "Aldebaran Resources (80%) y Sibanye-Stillwater (20%)",
      estado: "Estudio Económico Preliminar aprobado",
      descripcion: "Vida útil estimada de 48 años y VAN cercano a USD 2.000 millones. Se evalúa el uso de tecnología Nuton (Rio Tinto) para lixiviación de sulfuros; actualización de estudios en curso."
    },
    {
      nombre: "Gualcamayo",
      fuente: "https://monitor-rigi-desip-iiep.github.io/RIGI/aprobados.html",
      ubicacion: "Departamento Jáchal",
      mineral: "Oro y plata",
      empresa: "Minas Argentinas S.A.",
      estado: "Evaluación de reactivación / exploración avanzada",
      descripcion: "El proyecto Carbonatos Profundos obtuvo aprobación RIGI mediante Resolución 6/2026, con inversión total registrada de USD 665 millones. El avance operativo actual requiere verificación adicional."
    },
    {
      nombre: "Chita",
      ubicacion: "Departamento Iglesia",
      mineral: "Cobre y plata",
      empresa: "Minsud Resources, con South32 como socio (acuerdo de opción)",
      estado: "Exploración",
      descripcion: "Ubicado a 35 km de Bella Vista, a 3.300 msnm. South32 avanza en su acuerdo de opción con campañas de perforación que confirman mineralización de pórfido cupro-aurífero."
    },
    {
      nombre: "El Fierro",
      ubicacion: "Departamento Iglesia",
      mineral: "Cobre, oro y molibdeno",
      empresa: "Moxico Resources (adquirió Sable Resources)",
      estado: "Exploración",
      descripcion: "Sistema magmático-hidrotermal con varias zonas: Fierro Alto, Fierro Bajo, La Verde y Lagunitas. Cerca de Don Julio y Filo del Sol; campañas de perforación 2025."
    },
    {
      nombre: "Coipita",
      ubicacion: "Departamento Calingasta",
      mineral: "Cobre y oro",
      empresa: "Anglo American (ex Teck Resources)",
      estado: "Exploración",
      descripcion: "Propiedad de 70.000 hectáreas en un cinturón de pórfidos, en el corazón del distrito minero de Calingasta. Anglo American avanzó en el acuerdo para quedarse con el proyecto tras la salida de Teck; alto potencial geológico."
    },
    {
      nombre: "Manantiales",
      ubicacion: "Departamento Calingasta",
      mineral: "Oro y plata",
      empresa: "Casposo Argentina Ltd. (Hochschild Mining / Austral Gold)",
      estado: "Exploración avanzada",
      descripcion: "Proyecto para extender la vida de la mina Casposo. Recursos estimados en 57.860 oz de oro equivalente (mayo 2024). Procesamiento previsto en la planta de Casposo (9 km)."
    },
    {
      nombre: "Nacimiento",
      ubicacion: "Departamento Iglesia",
      mineral: "Cobre",
      empresa: "Fortescue Metals Group (Australia)",
      estado: "Exploración inicial",
      descripcion: "A más de 3.500 msnm, cerca de Rodeo. Parte de la cartera argentina de Fortescue para minerales críticos en la transición energética."
    },
    {
      nombre: "Sayanca",
      ubicacion: "Departamento Iglesia, Cordillera Frontal",
      mineral: "Cobre, oro y plata",
      empresa: "Fortescue Argentina SAU",
      estado: "Exploración",
      descripcion: "Colindante al proyecto Nacimiento. Sistema de pórfidos con sobreimposición epitermal; parte del portafolio de Fortescue en San Juan."
    },
    {
      nombre: "San Francisco",
      ubicacion: "Departamento Calingasta",
      mineral: "Oro, plata, cobre y molibdeno",
      empresa: "Turmalina Metals (Canadá)",
      estado: "Exploración (en proceso de venta)",
      descripcion: "Exploración en brechas de turmalina y vetas epitermales. La empresa evalúa su desinversión para enfocarse en Perú."
    },
    {
      nombre: "Del Carmen",
      ubicacion: "Departamento Iglesia, Valle del Cura",
      mineral: "Oro y plata",
      empresa: "Boroo (Perú)",
      estado: "Recién adjudicado (2025) – reinicio de exploración",
      descripcion: "Anteriormente en manos de Barrick Gold, devuelto al IPEEM en 2023. Boroo se adjudicó la concesión en 2025 para retomar la exploración y el desarrollo."
    },
    {
      nombre: "Jagüelito",
      ubicacion: "Distrito Valle del Cura, Departamento Iglesia",
      mineral: "Oro y plata",
      empresa: "SDIM Argentina Exploration and Mining S.A.U. / Montañeses Desarrollo S.A. / Enset Construcciones",
      estado: "Exploración (contrato vigente según IPEEM)",
      descripcion: "Depósito epitermal de alta sulfuración, similar a Veladero. Ha sido explorado por Peñoles, Minera IRL y Austral Gold. El IPEEM informa un contrato de exploración vigente; el avance operativo requiere verificación adicional."
    },
    {
      nombre: "La Ortiga",
      ubicacion: "Distrito Valle del Cura, Departamento Iglesia",
      mineral: "Oro y plata",
      empresa: "Minera del Carmen S.A.",
      estado: "Exploración",
      descripcion: "Entre 3.700 y 4.700 msnm, cerca de Veladero y Lama. Proyecto estratégico con participación del Estado provincial."
    },
    {
      nombre: "TMT (Toro-Malambo-Tambo)",
      ubicacion: "Departamento Iglesia",
      mineral: "Cobre y oro",
      empresa: "Belararox Limited (Australia)",
      estado: "Exploración",
      descripcion: "Ubicado entre Josemaría y Veladero. Campañas de perforación y geofísica en curso para confirmar mineralización en Tambo Sur y Malambo."
    },
    {
      nombre: "Amarillo II, Los Despoblados y Zaat",
      ubicacion: "Departamento Iglesia, Cordillera Frontal",
      mineral: "Oro, plata y cobre",
      empresa: "Minera del Carmen S.A.",
      estado: "Exploración",
      descripcion: "Ubicados a 350 km de San Juan capital, en la faja metalogénica El Indio. Con más de 4.400 metros de perforación. Sistemas hidrotermales controlados por fallas norte-sur."
    },
    {
      nombre: "Pascua-Lama",
      ubicacion: "Departamento Iglesia (frontera Argentina–Chile)",
      mineral: "Oro, plata y cobre",
      empresa: "Barrick Gold",
      estado: "Suspendido / cuidado y mantenimiento",
      descripcion: "Proyecto binacional suspendido del lado chileno por sanciones ambientales y factores económicos. El lado argentino permanece bajo cuidado y mantenimiento; su infraestructura se considera un activo potencial para futuros desarrollos de la región."
    },
{
  "nombre": "Santa Bárbara",
  "ubicacion": "Departamento Calingasta",
  "mineral": "Sin verificar",
  "empresa": "Aurora Mining",
  "estado": "Exploración (contrato vigente según IPEEM)",
  "descripcion": "Área minera incluida en el listado oficial del IPEEM con contrato de exploración vigente. Mineralización y avance operativo pendientes de verificación."
},
{
  "nombre": "Río Cenicero",
  "ubicacion": "Departamento Calingasta",
  "mineral": "Sin verificar",
  "empresa": "Peregrine Argentina S.A.",
  "estado": "Exploración (contrato vigente según IPEEM)",
  "descripcion": "Área minera incluida en el listado oficial del IPEEM con contrato de exploración vigente. Mineralización y avance operativo pendientes de verificación."
},
{
  "nombre": "Vanesa I y II",
  "ubicacion": "Departamento Calingasta",
  "mineral": "Sin verificar",
  "empresa": "Fortescue Argentina SAU",
  "estado": "Exploración (contrato vigente según IPEEM)",
  "descripcion": "Área minera incluida en el listado oficial del IPEEM con contrato de exploración vigente. Mineralización y avance operativo pendientes de verificación."
},
{
  "nombre": "Ayén – Relincho",
  "ubicacion": "Departamento Ullum",
  "mineral": "Sin verificar",
  "empresa": "Golden Mining S.A.",
  "estado": "Exploración (contrato vigente según IPEEM)",
  "descripcion": "Área minera incluida en el listado oficial del IPEEM con contrato de exploración vigente. Mineralización y avance operativo pendientes de verificación."
}
];
