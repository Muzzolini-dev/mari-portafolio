// Datos de los proyectos - cada proyecto contiene su propio conjunto de imágenes
const projects = [
  // Proyecto 1 - 4 Gatos
  {
    id: 1,
    title: "4 Gatos y tú",
    description: "Santuario para gatos",
    thumbnail: "images/4gatos/4g-portada.webp",
    images: [
      { src: "images/4gatos/4g-portada.webp", title: "4 Gatos y Tú Imagen 1", description: "Santuario para gatos" },
      { src: "images/4gatos/4g-2.webp", title: "4 Gatos y Tú Imagen 2", description: "Santuario para gatos" },
      { src: "images/4gatos/4g-6.webp", title: "4 Gatos y Tú Imagen 3", description: "Santuario para gatos" },
      { src: "images/4gatos/4g-8.webp", title: "4 Gatos y Tú Imagen 4", description: "Santuario para gatos" },
      { src: "images/4gatos/4g-10.webp", title: "4 Gatos y Tú Imagen 5", description: "Santuario para gatos" },
      { src: "images/4gatos/4g-14.webp", title: "4 Gatos y Tú Imagen 6", description: "Santuario para gatos" },
    ]
  },
  // Proyecto 2
  {
    id: 2,
    title: "Atadi Teruel",
    description: "Fundación para personas discapacitadas",
    thumbnail: "images/atadi/at-portada.webp",
    images: [
      { src: "images/atadi/at-portada.webp", title: "Atadi Teruel Imagen 1", description: "Fundación para personas discapacitadas" },
      { src: "images/atadi/at-1.webp", title: "Atadi Teruel Imagen 2", description: "Fundación para personas discapacitadas" },
      { src: "images/atadi/at-6.webp", title: "Atadi Teruel Imagen 3", description: "Fundación para personas discapacitadas" },
      { src: "images/atadi/at-7.webp", title: "Atadi Teruel Imagen 4", description: "Fundación para personas discapacitadas" },
      { src: "images/atadi/at-9.webp", title: "Atadi Teruel Imagen 5", description: "Fundación para personas discapacitadas" },
      { src: "images/atadi/at-11.webp", title: "Atadi Teruel Imagen 6", description: "Fundación para personas discapacitadas" },     
    ]
  },
  // Añade aquí el resto de proyectos...
  {
    id: 3,
    title: "Amigo Mio Teruel",
    description: "Rescate y protección de perros",
    thumbnail: "images/amigomio/am-portada.webp",
    images: [
      { src: "images/amigomio/am-portada.webp", title: "Amigo Mio Teruel Imagen 1", description: "Fundación para personas discapacitadas" },
      { src: "images/amigomio/am-1.webp", title: "Amigo Mio Teruel Imagen 2", description: "Fundación para personas discapacitadas" },
      { src: "images/amigomio/am-2.webp", title: "Amigo Mio Teruel Imagen 3", description: "Fundación para personas discapacitadas" },
      { src: "images/amigomio/am-3.webp", title: "Amigo Mio Teruel Imagen 4", description: "Fundación para personas discapacitadas" },
      { src: "images/amigomio/am-9.webp", title: "Amigo Mio Teruel Imagen 5", description: "Fundación para personas discapacitadas" },
    ]
  },
  {
    id: 4,
    title: "Curso adiestramiento canino - APACHE INNOVACIÓN",
    description: "Formación para el entrenamiento canino",
    thumbnail: "images/perros/perros-portada.webp",
    images: [
      { src: "images/perros/perros-portada.webp", title: "Adiestramiento Imagen 1", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-2.webp", title: "Adiestramiento Imagen 2", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-4.webp", title: "Adiestramiento Imagen 3", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-5.webp", title: "Adiestramiento Imagen 4", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-6.webp", title: "Adiestramiento Imagen 5", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-7.webp", title: "Adiestramiento Imagen 6", description: "Formación para el entrenamiento canino" },
      { src: "images/perros/perros-11.webp", title: "Adiestramiento Imagen 7", description: "Formación para el entrenamiento canino" },

    ]
  },
  {
    id: 5,
    title: "La Mecánica del Deporte",
    description: "Hockey en silla de ruedas",
    thumbnail: "images/deporte/dep-portada",
    images: [
      { src: "images/deporte/dep-portada.webp", title: "La Mecánica del Deporte Imagen 1", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-1.webp", title: "La Mecánica del Deporte Imagen 2", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-2.webp", title: "La Mecánica del Deporte Imagen 3", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-3.webp", title: "La Mecánica del Deporte Imagen 4", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-4.webp", title: "La Mecánica del Deporte Imagen 5", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-5.webp", title: "La Mecánica del Deporte Imagen 6", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-6.webp", title: "La Mecánica del Deporte Imagen 7", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-7.webp", title: "La Mecánica del Deporte Imagen 8", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-8.webp", title: "La Mecánica del Deporte Imagen 9", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-9.webp", title: "La Mecánica del Deporte Imagen 10", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-10.webp", title: "La Mecánica del Deporte Imagen 11", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-11.webp", title: "La Mecánica del Deporte Imagen 12", description: "Hockey en silla de ruedas" },
      { src: "images/deporte/dep-12.webp", title: "La Mecánica del Deporte Imagen 13", description: "Hockey en silla de ruedas" },


    ]
  },
  {
    id: 6,
    title: "María José y Matilda",
    description: "El amor entre una señora y su perrita",
    thumbnail: "images/matilda/mjm-portada.webp",
    images: [
      { src: "images/matilda/mjm-portada.webp", title: "María José y Matilda Imagen 1", description: "El amor entre una señora y su perrita" },
      { src: "images/matilda/mjm-3.webp", title: "María José y Matilda Imagen 2", description: "El amor entre una señora y su perrita" },
      { src: "images/matilda/mjm-4.webp", title: "María José y Matilda Imagen 3", description: "El amor entre una señora y su perrita" },
      { src: "images/matilda/mjm-7.webp", title: "María José y Matilda Imagen 4", description: "El amor entre una señora y su perrita" },
      { src: "images/matilda/mjm-13.webp", title: "María José y Matilda Imagen 5", description: "El amor entre una señora y su perrita" },
      { src: "images/matilda/mjm-14.webp", title: "María José y Matilda Imagen 6", description: "El amor entre una señora y su perrita" },

    ]
  },
  {
    id: 7,
    title: "Concurso CSA TROFEO BMW AUGUSTA ARAGON 2025",
    description: "Concurso de equitación en aragón",
    thumbnail: "images/concurso/con-portada.webp",
    images: [
      { src: "images/concurso/con-portada.webp", title: "Concurso CSA Imagen 1", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-1.webp", title: "Concurso CSA Imagen 2", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-2.webp", title: "Concurso CSA Imagen 3", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-3.webp", title: "Concurso CSA Imagen 4", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-5.webp", title: "Concurso CSA Imagen 5", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-6.webp", title: "Concurso CSA Imagen 6", description: "Concurso de equitación en aragón" },
      { src: "images/concurso/con-8.webp", title: "Concurso CSA Imagen 7", description: "Concurso de equitación en aragón" },
    
    ]
  },
  {
    id: 8,
    title: "Street Photography",
    description: "Algunas fotografías representando el alma de la ciudad",
    thumbnail: "images/paisaje/ter-portada.webp",
    images: [
      { src: "images/paisaje/ter-portada.webp", title: "Street Photography Imagen 1", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-2.webp", title: "Street Photography Imagen 2", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-3.webp", title: "Street Photography Imagen 3", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-4.webp", title: "Street Photography Imagen 4", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-5.webp", title: "Street Photography Imagen 5", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-7.webp", title: "Street Photography Imagen 6", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/ter-8.webp", title: "Street Photography Imagen 7", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/st-1.webp", title: "Street Photography Imagen 8", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/st-2.webp", title: "Street Photography Imagen 9", description: "Algunas fotografías representando el alma de la ciudad" },
      { src: "images/paisaje/st-3.webp", title: "Street Photography Imagen 10", description: "Algunas fotografías representando el alma de la ciudad" },
    ]
  },
  {
    id: 9,
    title: "Siete Vidas: Memorias de una Voluntaria",
    description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste",
    thumbnail: "images/7vidas/7v-portada.webp",
    images: [
      { src: "images/7vidas/7v-portada.webp", title: "Siete Vidas Imagen 1", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-1.webp", title: "Siete Vidas Imagen 2", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-2.webp", title: "Siete Vidas Imagen 3", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-5.webp", title: "Siete Vidas Imagen 4", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-7.webp", title: "Siete Vidas Imagen 5", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-9.webp", title: "Siete Vidas Imagen 6", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },
      { src: "images/7vidas/7v-11.webp", title: "Siete Vidas Imagen 7", description: "La representación del vínculo entre una voluntaria y los gatitos del refugio en el que asiste" },

    ]
  },
  {
    id: 10,
    title: "Curso de Cuidados y Manejos del Caballo - APACHE INNOVACIÓN",
    description: "Podemos evidenciar los vínculos entre personas y caballos",
    thumbnail: "images/caballos/cab-portada.webp",
    images: [
      { src: "images/caballos/cab-portada.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 1", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-4.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 2", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-5.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 3", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-6.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 4", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-8.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 5", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-10.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 6", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-14.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 7", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-15.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 8", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-17.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 9", description: "Podemos evidenciar los vínculos entre personas y caballos" },
      { src: "images/caballos/cab-19.webp", title: "Curso de Cuidados y Manejos del Caballo Imagen 10", description: "Podemos evidenciar los vínculos entre personas y caballos" },

    ]
  },
  {
    id: 11,
    title: "Venezuela Unida por la Libertad a lo largo del mundo",
    description: "Crónica de las protestas por la libertad de Venezuela en 2024",
    thumbnail: "images/venezuela/ven-portada.webp",
    images: [
      { src: "images/venezuela/ven-portada.webp", title: "Venezuela Unida a lo largo del mundo Imagen 1", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-7.webp", title: "Venezuela Unida a lo largo del mundo Imagen 2", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-9.webp", title: "Venezuela Unida a lo largo del mundo Imagen 3", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-10.webp", title: "Venezuela Unida a lo largo del mundo Imagen 4", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-11.webp", title: "Venezuela Unida a lo largo del mundo Imagen 5", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-12.webp", title: "Venezuela Unida a lo largo del mundo Imagen 6", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
      { src: "images/venezuela/ven-15.webp", title: "Venezuela Unida a lo largo del mundo Imagen 7", description: "Crónica de las protestas por la libertad de Venezuela en 2024" },
    ]
  },
  {
    id: 12,
    title: "Proyecto Gato Teruel",
    description: "Una protectora para gatos y colonias felinas",
    thumbnail: "images/proyectogato/pg-portada.webp",
    images: [
      { src: "images/proyectogato/pg-portada.webp", title: "Proyecto Gato Teruel Imagen 1", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-1.webp", title: "Proyecto Gato Teruel Imagen 2", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-7.webp", title: "Proyecto Gato Teruel Imagen 3", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-9.webp", title: "Proyecto Gato Teruel Imagen 4", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-10.webp", title: "Proyecto Gato Teruel Imagen 5", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-11.webp", title: "Proyecto Gato Teruel Imagen 6", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-12.webp", title: "Proyecto Gato Teruel Imagen 7", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-14.webp", title: "Proyecto Gato Teruel Imagen 8", description: "Una protectora para gatos y colonias felinas" },
      { src: "images/proyectogato/pg-17.webp", title: "Proyecto Gato Teruel Imagen 9", description: "Una protectora para gatos y colonias felinas" },

    ]
  },
  {
    id: 13,
    title: "Escuchando el mar",
    description: "Un atardecer en el mar de Gandia",
    thumbnail: "images/gandia/gandia_portada.webp",
    images: [
      { src: "images/gandia/gandia_portada.webp", title: "Escuchando el mar Imagen 1", description: "Un atardecer en el mar de Gandia" },
      { src: "images/gandia/gandia1.webp", title: "Escuchando el mar Imagen 2", description: "Un atardecer en el mar de Gandia" },
      { src: "images/gandia/gandia2.webp", title: "Escuchando el mar Imagen 3", description: "Un atardecer en el mar de Gandia" },
      { src: "images/gandia/gandia3.webp", title: "Escuchando el mar Imagen 4", description: "Un atardecer en el mar de Gandia" },

    ]
  },
  {
    id: 14,
    title: "California Dreamin'",
    description: "Recorriendo los rincones más lindos de California",
    thumbnail: "images/LA/la_portada.webp",
    images: [
      { src: "images/LA/la1.webp", title: "California Dreamin' Imagen 1", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/la2.webp", title: "California Dreamin' Imagen 2", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/la3.webp", title: "California Dreamin' Imagen 3", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/la4.webp", title: "California Dreamin' Imagen 4", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/la5.webp", title: "California Dreamin' Imagen 5", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/la6.webp", title: "California Dreamin' Imagen 6", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf1.webp", title: "California Dreamin' Imagen 7", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf2.webp", title: "California Dreamin' Imagen 8", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf3.webp", title: "California Dreamin' Imagen 9", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf4.webp", title: "California Dreamin' Imagen 10", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf5.webp", title: "California Dreamin' Imagen 11", description: "Recorriendo los rincones más lindos de California" },
      { src: "images/LA/sf6.webp", title: "California Dreamin' Imagen 12", description: "Recorriendo los rincones más lindos de California" },

    ]
  },
  {
    id: 15,
    title: "Templo Dag Shang Kagyu",
    description: "Visitando el templo budista de Huesca",
    thumbnail: "images/templo/templo_portada.webp",
    images: [
      { src: "images/templo/templo_portada.webp", title: "Templo Dag Shang Kagyu Imagen 1", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo2.webp", title: "Templo Dag Shang Kagyu Imagen 2", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo3.webp", title: "Templo Dag Shang Kagyu Imagen 3", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo4.webp", title: "Templo Dag Shang Kagyu Imagen 4", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo5.webp", title: "Templo Dag Shang Kagyu Imagen 5", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo6.webp", title: "Templo Dag Shang Kagyu Imagen 6", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo7.webp", title: "Templo Dag Shang Kagyu Imagen 7", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo8.webp", title: "Templo Dag Shang Kagyu Imagen 8", description: "Visitando el templo budista de Huesca" },
      { src: "images/templo/templo9.webp", title: "Templo Dag Shang Kagyu Imagen 9", description: "Visitando el templo budista de Huesca" },
     

    ]
  },

];

// Asegúrate de que el DOM está cargado
document.addEventListener('DOMContentLoaded', function() {
  console.log("Documento cargado - Inicializando visualizador de galería");
  
  // Inicializar el visualizador
  init();
});

// Función de inicialización
function init() {
  // Obtener elementos del DOM para el modal
  const projectModal = document.getElementById('projectModal');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalThumbnails = document.getElementById('modalThumbnails');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const imageTitle = document.getElementById('imageTitle');
  const imageDesc = document.getElementById('imageDesc');
  
  // Verificar que todos los elementos necesarios existen
  if (!projectModal || !modalProjectTitle || !modalThumbnails || !modalImage || 
      !modalClose || !modalPrev || !modalNext || !imageTitle || !imageDesc) {
    console.error("No se pudieron encontrar todos los elementos del modal");
    return; // Salir si faltan elementos
  }
  
  console.log("Elementos del modal encontrados");
  
  // Variable para rastrear el proyecto y la imagen actual
  let currentProject = null;
  let currentImageIndex = 0;
  
  // Delegación de eventos: funciona incluso con los slides clonados que
  // Swiper genera para el loop infinito (loop: true)
  document.querySelectorAll('.gallery-swiper').forEach(function(swiperEl) {
    swiperEl.addEventListener('click', function(e) {
      const card = e.target.closest('.img-box.project-card');
      if (!card) return;

      e.preventDefault();
      const projectId = parseInt(card.dataset.projectId);
      console.log(`Clic en proyecto ID: ${projectId}`);

      if (projectId) {
        openProject(projectId);
      } else {
        console.warn("Este elemento no tiene un ID de proyecto asignado");
      }
    });
  });
  
  /* // Función para añadir evento de clic a un elemento
  function addClickEvent(element) {
    // Asegurarnos de que tiene el estilo de puntero
    element.style.cursor = 'pointer';
    
    // Añadir evento de clic
    element.addEventListener('click', function(e) {
      e.preventDefault();
      const projectId = parseInt(this.dataset.projectId);
      console.log(`Clic en proyecto ID: ${projectId}`);
      
      if (projectId) {
        openProject(projectId);
      } else {
        console.warn("Este elemento no tiene un ID de proyecto asignado");
      }
    });
    
    console.log(`Evento de clic añadido a elemento con ID de proyecto: ${element.dataset.projectId}`);
  }*/
   
  // Función para abrir un proyecto
  function openProject(projectId) {
    // Buscar el proyecto
    currentProject = projects.find(p => p.id === projectId);
    
    if (!currentProject) {
      console.error(`No se encontró ningún proyecto con ID: ${projectId}`);
      return;
    }
    
    console.log(`Abriendo proyecto: ${currentProject.title}`);
    
    // Actualizar título
    modalProjectTitle.textContent = currentProject.title;
    
    // Resetear índice de imagen
    currentImageIndex = 0;
    
    // Limpiar miniaturas
    modalThumbnails.innerHTML = '';
    
    // Crear miniaturas
    currentProject.images.forEach((image, index) => {
      const thumbnail = document.createElement('img');
      thumbnail.className = index === 0 ? 'modal-thumbnail active' : 'modal-thumbnail';
      thumbnail.src = image.src;
      thumbnail.alt = image.title;
      thumbnail.dataset.index = index;
      
      thumbnail.addEventListener('click', function() {
        // Actualizar miniaturas activas
        const thumbs = modalThumbnails.querySelectorAll('.modal-thumbnail');
        thumbs.forEach(thumb => thumb.classList.remove('active'));
        this.classList.add('active');
        
        // Actualizar imagen
        currentImageIndex = parseInt(this.dataset.index);
        updateModalImage();
      });
      
      modalThumbnails.appendChild(thumbnail);
    });
    
    // Mostrar primera imagen
    updateModalImage();
    
    // Mostrar modal
    projectModal.style.display = 'block';
    console.log("Modal mostrado");
  }
  
  // Función para actualizar la imagen mostrada
  function updateModalImage() {
    if (!currentProject || !currentProject.images.length) {
      console.error("No hay proyecto actual o no tiene imágenes");
      return;
    }
    
    const image = currentProject.images[currentImageIndex];
    console.log(`Mostrando imagen: ${image.title}`);
    
    modalImage.src = image.src;
    modalImage.alt = image.title;
    imageTitle.textContent = image.title;
    imageDesc.textContent = image.description;
    
    // Actualizar miniatura activa
    const thumbs = modalThumbnails.querySelectorAll('.modal-thumbnail');
    thumbs.forEach(thumb => {
      thumb.classList.remove('active');
      if (parseInt(thumb.dataset.index) === currentImageIndex) {
        thumb.classList.add('active');
        thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
  
  // Evento para cerrar modal
  modalClose.addEventListener('click', function() {
    projectModal.style.display = 'none';
    console.log("Modal cerrado");
  });
  
  // Evento para ir a imagen anterior
  modalPrev.addEventListener('click', function() {
    if (!currentProject || !currentProject.images.length) return;
    
    currentImageIndex = (currentImageIndex - 1 + currentProject.images.length) % currentProject.images.length;
    updateModalImage();
    console.log("Navegación: imagen anterior");
  });
  
  // Evento para ir a imagen siguiente
  modalNext.addEventListener('click', function() {
    if (!currentProject || !currentProject.images.length) return;
    
    currentImageIndex = (currentImageIndex + 1) % currentProject.images.length;
    updateModalImage();
    console.log("Navegación: imagen siguiente");
  });
  
  // Cerrar modal al hacer clic fuera del contenido
  projectModal.addEventListener('click', function(e) {
    if (e.target === projectModal) {
      projectModal.style.display = 'none';
      console.log("Modal cerrado por clic fuera");
    }
  });
  
  // Navegación con teclado
  document.addEventListener('keydown', function(e) {
    if (projectModal.style.display === 'block') {
      if (e.key === 'ArrowLeft') {
        modalPrev.click();
      } else if (e.key === 'ArrowRight') {
        modalNext.click();
      } else if (e.key === 'Escape') {
        projectModal.style.display = 'none';
        console.log("Modal cerrado por tecla Escape");
      }
    }
  });
  
    // Navegación por swipe (móvil)
  let touchStartX = 0;

  modalImage.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modalImage.addEventListener('touchend', function(e) {
    const touchEndX = e.changedTouches[0].screenX;
    const deltaX = touchEndX - touchStartX;
    const swipeThreshold = 40; // px mínimos para contar como swipe

    if (Math.abs(deltaX) < swipeThreshold) return;

    if (deltaX < 0) {
      modalNext.click(); // swipe izquierda → siguiente
    } else {
      modalPrev.click(); // swipe derecha → anterior
    }
  }, { passive: true });

  console.log("Visualizador inicializado correctamente");
}