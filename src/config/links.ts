/** The game's website. For now the server serves these pages itself; swap for your own site any time. */
const SITE = 'https://word-rivals-api.onrender.com';

/** Every outside page the app opens. Google Play requires `privacy` and `accountDeletion`. */
export const LINKS = {
  website: SITE,
  privacy: `${SITE}/privacy`,
  terms: `${SITE}/terms`,
  /** Used only if the server has no SUPPORT_EMAIL set. */
  support: SITE,
  accountDeletion: `${SITE}/delete-account`,
  /** Prefix of shared invites. Swap for your site once it can open the app (Android App Links). */
  invite: 'wordrivals://join/',
  /** Prefix of shared tournament links (the server builds the same one: TOURNAMENT_JOIN_URL). */
  tournament: 'wordrivals://tournament/',
  /** Page for websites and apps that want to run tournaments (the organizer guide). */
  organizers: 'https://github.com/NzeStan/django-word-battle/blob/main/docs/tournaments.md',
};
