'use strict';

async function showTriviaResults() {
  const status = document.getElementById('triviaStatus');
  const options = { timeZone: 'America/Argentina/Buenos_Aires' };
  const closingDate = new Intl.DateTimeFormat('es-AR', { ...options, dateStyle: 'long' });
  const submissionDate = new Intl.DateTimeFormat('es-AR', {
    ...options, dateStyle: 'short', timeStyle: 'medium', hourCycle: 'h23'
  });

  try {
    const response = await fetch('trivia-resultados.php', { cache: 'no-store' });
    if (response.status === 403) {
      status.textContent = 'Los resultados aparecerán acá cuando la administración los publique.';
      return;
    }
    if (!response.ok) throw Error('Resultados no disponibles');
    const { edition, closesAt, ranking, questions } = await response.json();
    document.getElementById('triviaMedal').hidden = !(
      edition === 'Primera trivia Team-MGA' && ranking[0]?.nick === '|MGA|ElMagnifico'
    );
    status.textContent = closesAt
      ? `${edition} · Cierre: ${closingDate.format(new Date(closesAt))} (Argentina)`
      : edition;

    const rankingList = document.getElementById('triviaRanking');
    rankingList.replaceChildren(...ranking.map(({ nick, score, submitted }) => {
      const item = document.createElement('li');
      const time = document.createElement('time');
      time.dateTime = submitted;
      time.textContent = submissionDate.format(new Date(submitted));
      item.append(`${nick} · ${score}/${questions.length} · `, time);
      return item;
    }));
    if (!ranking.length) rankingList.replaceWith('No hubo participaciones válidas.');

    const answerList = document.getElementById('triviaAnswers');
    answerList.replaceChildren(...questions.map(({ text, correct }) => {
      const item = document.createElement('li');
      item.textContent = `${text} — ${correct}`;
      return item;
    }));
    document.getElementById('triviaResults').hidden = false;
  } catch {
    status.textContent = 'No se pudieron cargar los resultados. Volvé a intentar más tarde.';
  }
}

showTriviaResults();
