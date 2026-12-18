import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const es: LandingMessages = {
  meta: {
    title: 'VoCat - Tu propio vocabulario',
    description:
      'Anota las palabras que no conoces y VoCat te las mostrará en widgets y notificaciones, y con FSRS te las preguntará justo antes de que las olvides. Cuatro tipos de prueba, palabras ilimitadas, uso sin conexión y copia de seguridad en Google Drive.',
  },
  header: {
    themeToggle: 'Cambiar entre modo claro y oscuro',
    languageMenu: 'Idioma',
    download: 'Descargar',
  },
  backToTop: 'Volver arriba',
  stores: {
    [Store.AppStore]: { action: 'Descárgalo en el', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Disponible en', name: 'Google Play' },
  },
  hero: {
    titleLines: ['De tanto verlas, se te quedan.', 'Tu propio vocabulario'],
    lead: 'Estudia de forma eficaz, sin límite de palabras.',
    screenAlt: 'Pantalla de presentación de VoCat: itinerary se desvanece poco a poco y vuelve a aparecer resaltada, sobre el texto «Te la mostramos otra vez justo cuando la ibas a olvidar»',
    banner: {
      word: 'itinerary',
      meaning: 'itinerario de viaje',
      taglineLines: ['Te la mostramos otra vez', 'justo cuando la ibas a olvidar'],
    },
  },
  forgetting: {
    title: 'Te pregunta justo antes de que la olvides.',
    body: 'VoCat usa FSRS, un algoritmo de repetición espaciada, para calcular cuándo olvidarás cada palabra, y te la pregunta justo antes. Cuanto mejor la recuerdas, más se aleja el siguiente repaso. No pierdes tiempo con lo que ya sabes.',
    learned: 'Aprendida',
    review: 'Repaso {value}',
    interval: '{value} d después',
  },
  wordReport: {
    title: 'No hace falta repasarlo todo.',
    body: 'VoCat recuerda por separado la palabra, el significado, la categoría gramatical y el ejemplo, y solo te pregunta lo que no tienes claro. Cada uno tiene su propio nivel de recuerdo y su próximo repaso: si dominas la palabra pero el significado se te escapa, el significado vuelve antes a repaso.',
    screenAlt: 'Historial de estudio FSRS de allocate: la palabra, el significado, la categoría gramatical y el ejemplo tienen cada uno su probabilidad de recuerdo y su próximo repaso, y la fila del significado, abierta, muestra una curva del olvido y el próximo repaso el 21 de diciembre',
  },
  quiz: {
    title: 'Haz pruebas distintas y las palabras se te quedan.',
    body: 'Pasa tarjetas, elige entre opciones, escríbela tú o simplemente escucha. Luego repite solo las que fallaste.',
    tryHint: 'Haz clic para probarlo tú mismo.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Tarjetas', description: 'Pasa las tarjetas y separa las palabras que sabes de las que no.' },
      [QuizMode.MultipleChoice]: { name: 'Opción múltiple', description: 'Elige la palabra correcta entre cuatro opciones.' },
      [QuizMode.Dictation]: { name: 'Dictado', description: 'Mira el significado y escribe la palabra.' },
      [QuizMode.Blinker]: { name: 'Parpadeo', description: 'Las palabras y sus significados pasan una y otra vez, en voz alta. En el autobús o en el gimnasio.' },
    },
    app: {
      vocabulary: 'Inglés esencial',
      words: [
        { word: 'abundant', pos: 'adjetivo', meanings: ['abundante', 'copioso'] },
        { word: 'reluctant', pos: 'adjetivo', meanings: ['reacio', 'renuente'] },
        { word: 'vivid', pos: 'adjetivo', meanings: ['vívido', 'intenso'] },
        { word: 'diligent', pos: 'adjetivo', meanings: ['diligente', 'aplicado'] },
      ],
      languages: { word: 'en-US', meaning: 'es-ES' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'Si te sabes la palabra, desliza a la derecha (🙆‍♂️️); si no, a la izquierda (🙅‍♀️).',
        [QuizMode.MultipleChoice]: 'Elige Palabra que corresponde a: Significado',
        [QuizMode.Dictation]: 'Se corrige sin tener en cuenta mayúsculas, caracteres especiales ni el texto entre paréntesis.',
        [QuizMode.Blinker]: 'Pulsa el botón de reproducción de abajo y te leeré todas las palabras. Si quieres editar una, mantenla pulsada.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'Palabras sin marcar', toast: 'Quitar marca' },
        [Familiar.Familiar]: { label: 'Palabras aprendidas', toast: 'Marcar como aprendida' },
        [Familiar.Unfamiliar]: { label: 'Palabras dudosas', toast: 'Marcar como dudosa' },
      },
      dictationHint: 'Escribe aquí: Palabra',
      right: 'Correcta',
      wrong: 'Incorrecta',
      buttons: {
        dontKnow: 'No la sé',
        know: 'La sé',
        rewind: 'Volver a la tarjeta anterior',
        previous: 'Anterior',
        next: 'Siguiente',
        submit: 'Enviar',
        retry: 'Repetir',
        speak: 'Leer palabra',
        showAnswer: 'Ver respuesta',
        play: 'Reproducir',
        pause: 'Pausa',
      },
    },
  },
  glance: {
    title: 'Ves tus palabras sin abrir la app.',
    body: 'Cada vez que miras el móvil, ahí está una palabra que guardaste. Las vuelves a ver sin tener que sacar tiempo.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Widget de pantalla de inicio',
        body: 'Muestra palabras de las listas que elijas, con significado, categoría gramatical y ejemplo. Tú decides cada cuánto cambian.',
        screenAlt: 'Un widget de pantalla de inicio que muestra commence con su categoría gramatical, significado y una frase de ejemplo',
      },
      [AppScreen.LockScreen]: {
        title: 'Pantalla de bloqueo y notificaciones de palabras',
        body: 'Pon una palabra en la pantalla de bloqueo y recibe notificaciones de palabras incluso cada 15 minutos.',
        screenAlt: 'Una pantalla de bloqueo con una notificación de la palabra reimburse y un widget que muestra commence',
      },
    },
  },
  ownership: {
    title: 'Sin límites. Sin internet. En cualquier idioma.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'Palabras ilimitadas', body: 'Crea todas las listas y palabras que quieras.' },
      [OwnershipPoint.Import]: { title: 'Importa desde Excel, Google Sheets o CSV', body: 'Añade de una vez las palabras que ya tienes en Excel, Google Sheets o un archivo CSV.' },
      [OwnershipPoint.Offline]: { title: 'Funciona sin conexión', body: 'Usa la app aunque no tengas internet.' },
      [OwnershipPoint.Languages]: { title: 'Compatible con {count} idiomas', body: 'Inglés, japonés, chino y muchos más. Encuentres la palabra en el idioma que sea, puedes guardarla.' },
      [OwnershipPoint.Backup]: {
        title: 'Copia de seguridad y sincronización con Google Drive',
        body: 'Haz una copia con un toque y mantén sincronizados el móvil y la tableta.',
      },
      [OwnershipPoint.Share]: { title: 'Comparte listas', body: 'Envía una lista a un amigo y estudiad juntos.' },
    },
  },
  features: {
    title: 'Un poco cada día, sin cortar la racha.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Cada palabra queda en un calendario.',
        body: 'Toca un día para ver las palabras que añadiste o para hacer una prueba solo con ellas.',
        screenAlt: 'Un calendario de diciembre con el número de palabras de cada día y las palabras añadidas el día 13',
      },
      [AppScreen.QuizPraise]: {
        title: 'Saca un 100 y un gato te felicita.',
        body: 'El gato tiene algo distinto que decir para cada nota. Con una puntuación perfecta te ganas un pequeño aplauso.',
        screenAlt: 'Una prueba de tarjetas con las 10 respuestas correctas y 100 puntos, y el gato felicitando',
      },
      [AppScreen.Statistics]: {
        title: 'Sabes qué repasar hoy.',
        body: 'Mira de un vistazo tu recuerdo medio y los próximos repasos. Solo haz la parte de hoy.',
        screenAlt: 'Estadísticas de estudio con el recuerdo medio, los repasos de hoy y gráficos de estudio y próximos repasos',
      },
      [AppScreen.DarkMode]: {
        title: 'Sin deslumbrarte por la noche.',
        body: '¿No eres de gatos? Cambia a Nell, la perrita. Todos los temas tienen versión oscura, así que puedes estudiar en la cama con la luz apagada.',
        screenAlt: 'Listas de vocabulario en la versión negra del tema de la perrita Nell, que asoma sobre cada lista',
      },
    },
  },
  reviews: {
    title: 'Cree en las reseñas, no en los anuncios.',
  },
  closing: {
    title: '¿Viste hoy una palabra nueva? Apúntala ya.',
    body: 'Es gratis. Tú solo apúntala; volver a mostrártela es cosa de VoCat.',
  },
  footer: {
    contact: 'Contacto',
  },
};
