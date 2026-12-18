import { Store } from '@core/config/external-links';
import { OwnershipPoint } from '../domain/ownership-point';
import { Familiar, QuizMode } from '../domain/quiz-mode';
import { AppScreen } from '../domain/app-screen';
import type { LandingMessages } from './landing-messages';

export const pt: LandingMessages = {
  meta: {
    title: 'VoCat - Seu próprio vocabulário',
    description:
      'Anote as palavras que você não conhece e o VoCat vai mostrá-las em widgets e notificações e, com o FSRS, perguntar de novo pouco antes de você esquecer. Quatro tipos de teste, palavras ilimitadas, uso offline e backup no Google Drive.',
  },
  header: {
    themeToggle: 'Alternar entre modo claro e escuro',
    languageMenu: 'Idioma',
    download: 'Baixar o app',
  },
  backToTop: 'Voltar ao topo',
  stores: {
    [Store.AppStore]: { action: 'Baixar na', name: 'App Store' },
    [Store.GooglePlay]: { action: 'Disponível no', name: 'Google Play' },
  },
  hero: {
    titleLines: ['De tanto ver, você decora.', 'Seu próprio vocabulário'],
    lead: 'Estude com eficiência, sem limite de palavras.',
    screenAlt: 'Tela de apresentação do VoCat: itinerary vai sumindo aos poucos e volta destacada com marca-texto, acima da frase “Mostramos de novo quando você estiver esquecendo”',
    banner: {
      word: 'itinerary',
      meaning: 'roteiro de viagem',
      taglineLines: ['Mostramos de novo quando', 'você estiver esquecendo'],
    },
  },
  forgetting: {
    title: 'Pergunta de novo quando você está esquecendo.',
    body: 'O VoCat usa o FSRS, um algoritmo de repetição espaçada, para calcular quando você vai esquecer cada palavra, e pergunta logo antes disso. Quanto melhor você lembra, mais longe fica a próxima revisão. Nada de perder tempo com o que você já sabe.',
    learned: 'Aprendida',
    review: 'Revisão {value}',
    interval: '{value} dias depois',
  },
  wordReport: {
    title: 'Não precisa revisar tudo de novo.',
    body: 'O VoCat lembra separadamente a palavra, o significado, a classe gramatical e o exemplo, e só pergunta o que você ainda não domina. Cada um tem sua própria taxa de memorização e próxima revisão: se você domina a palavra mas o significado está vago, o significado volta para revisão mais cedo.',
    screenAlt: 'Histórico de estudo FSRS de allocate: palavra, significado, classe gramatical e exemplo têm cada um sua taxa de lembrança e próxima revisão, e a linha do significado, aberta, mostra uma curva do esquecimento e a próxima revisão em 21 de dezembro',
  },
  quiz: {
    title: 'Faça testes variados e as palavras ficam.',
    body: 'Vire cartões, escolha entre alternativas, escreva você mesmo ou só escute. Depois refaça só as palavras que errou.',
    tryHint: 'Clique para experimentar você mesmo.',
    modes: {
      [QuizMode.Flashcard]: { name: 'Flashcards', description: 'Vire os cartões e separe as palavras que você sabe das que não sabe.' },
      [QuizMode.MultipleChoice]: { name: 'Múltipla escolha', description: 'Escolha a palavra certa entre quatro alternativas.' },
      [QuizMode.Dictation]: { name: 'Ditado', description: 'Veja o significado e digite a palavra.' },
      [QuizMode.Blinker]: { name: 'Pisca-pisca', description: 'Palavras e significados passam sem parar, em voz alta. No ônibus ou na academia.' },
    },
    app: {
      vocabulary: 'Inglês essencial',
      words: [
        { word: 'abundant', pos: 'adjetivo', meanings: ['abundante', 'farto'] },
        { word: 'reluctant', pos: 'adjetivo', meanings: ['relutante', 'hesitante'] },
        { word: 'vivid', pos: 'adjetivo', meanings: ['vívido', 'intenso'] },
        { word: 'diligent', pos: 'adjetivo', meanings: ['dedicado', 'esforçado'] },
      ],
      languages: { word: 'en-US', meaning: 'pt-BR' },
      nero: 'Nero',
      guides: {
        [QuizMode.Flashcard]: 'Se você sabe a palavra, deslize para a direita (🙆‍♂️️); se não, para a esquerda (🙅‍♀️)!',
        [QuizMode.MultipleChoice]: 'Escolha Palavra que corresponde a: Significado',
        [QuizMode.Dictation]: 'A correção ignora maiúsculas, caracteres especiais e texto entre parênteses.',
        [QuizMode.Blinker]: 'Toque no botão de reprodução abaixo e eu leio todas as palavras. Para editar uma palavra, toque e segure.',
      },
      familiar: {
        [Familiar.Unmarked]: { label: 'Palavras sem marcação', toast: 'Remover marcação' },
        [Familiar.Familiar]: { label: 'Palavras aprendidas', toast: 'Marcar como aprendida' },
        [Familiar.Unfamiliar]: { label: 'Palavras duvidosas', toast: 'Marcar como duvidosa' },
      },
      dictationHint: 'Digite: Palavra',
      right: 'Certo',
      wrong: 'Errado',
      buttons: {
        dontKnow: 'Não sei',
        know: 'Sei',
        rewind: 'Voltar ao cartão anterior',
        previous: 'Voltar',
        next: 'Avançar',
        submit: 'Enviar',
        retry: 'Repetir',
        speak: 'Ler palavra',
        showAnswer: 'Mostrar resposta',
        play: 'Reproduzir',
        pause: 'Pausar',
      },
    },
  },
  glance: {
    title: 'Veja suas palavras sem abrir o app.',
    body: 'Toda vez que você olha o celular, uma palavra anotada está ali. Você continua vendo as palavras sem precisar separar um tempo.',
    items: {
      [AppScreen.HomeWidget]: {
        title: 'Widget da tela inicial',
        body: 'Mostra palavras das listas que você escolher, com significado, classe gramatical e exemplo. Você decide de quanto em quanto tempo elas mudam.',
        screenAlt: 'Um widget da tela inicial mostrando attire com classe gramatical, significado e uma frase de exemplo',
      },
      [AppScreen.LockScreen]: {
        title: 'Tela de bloqueio e notificações de palavras',
        body: 'Coloque uma palavra na tela de bloqueio e receba notificações de palavras até a cada 15 minutos.',
        screenAlt: 'Uma tela de bloqueio com a notificação da palavra reimburse e um widget mostrando attire',
      },
    },
  },
  ownership: {
    title: 'Sem limites. Sem internet. Em qualquer idioma.',
    points: {
      [OwnershipPoint.Unlimited]: { title: 'Palavras ilimitadas', body: 'Crie quantas listas e palavras quiser.' },
      [OwnershipPoint.Import]: { title: 'Importe do Excel, Google Planilhas ou CSV', body: 'Adicione de uma vez as palavras que você já tem no Excel, no Google Planilhas ou em um arquivo CSV.' },
      [OwnershipPoint.Offline]: { title: 'Funciona offline', body: 'Use o app mesmo sem internet.' },
      [OwnershipPoint.Languages]: { title: 'Suporte a {count} idiomas', body: 'Inglês, japonês, chinês e muitos outros. Seja qual for o idioma em que você encontrou a palavra, dá para guardar.' },
      [OwnershipPoint.Backup]: {
        title: 'Backup e sincronização no Google Drive',
        body: 'Faça backup com um toque e mantenha o celular e o tablet sincronizados.',
      },
      [OwnershipPoint.Share]: { title: 'Compartilhe listas', body: 'Mande uma lista para um amigo e estudem juntos.' },
    },
  },
  features: {
    title: 'Um pouco por dia, sem parar.',
    items: {
      [AppScreen.Calendar]: {
        title: 'Cada palavra vai para um calendário.',
        body: 'Toque em um dia para ver as palavras adicionadas nele ou fazer um teste só com elas.',
        screenAlt: 'Um calendário de dezembro com o número de palavras de cada dia e as palavras adicionadas no dia 13',
      },
      [AppScreen.QuizPraise]: {
        title: 'Tirou 100? O gato elogia.',
        body: 'Para cada nota, o gato tem algo diferente a dizer. Acertar tudo rende um elogio que dá vontade de ouvir de novo.',
        screenAlt: 'Um teste de flashcards com as 10 respostas certas e nota 100, com o gato elogiando',
      },
      [AppScreen.Statistics]: {
        title: 'Saiba o que revisar hoje.',
        body: 'Veja de relance sua taxa média de lembrança e as próximas revisões. É só fazer a parte de hoje.',
        screenAlt: 'Estatísticas de estudo com a taxa média de lembrança, revisões de hoje e gráficos de estudo e próximas revisões',
      },
      [AppScreen.DarkMode]: {
        title: 'Não ofusca à noite.',
        body: 'Não curte gatos? Troque para a cachorrinha Nell. Todo tema tem versão escura, então dá para estudar na cama com a luz apagada.',
        screenAlt: 'Listas de vocabulário na versão preta do tema da cachorrinha Nell, que espia por cima de cada lista',
      },
    },
  },
  reviews: {
    title: 'Confie nas avaliações, não nos anúncios.',
  },
  closing: {
    title: 'Viu uma palavra nova hoje? Anote agora.',
    body: 'É grátis. Você só anota; mostrar de novo é com o VoCat.',
  },
  footer: {
    contact: 'Contato',
  },
};
