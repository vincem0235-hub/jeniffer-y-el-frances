# Sources de « Jeniffer y el francés »

- `bonjour-jennifer.html` : la source de l'appli (aussi publiée sur Claude).
- `build_standalone.py` : fabrique la version autonome (index.html, studio.html, manifest, sw.js) à partir de la source.
- `extract_phrases.js` : liste toutes les phrases françaises (pour la voix de Vincent). Demande jsdom.
- `studio-template.html` : modèle de la page studio.html (voix de Vincent via ElevenLabs ou micro).
- `ingest_voice.py` : ajoute un zip exporté du studio dans `voice/` (conversion MP3 + voice/index.json).


## Règles pour toutes les prochaines modifications
- **Toujours penser iPhone ET Android** (Jeniffer est sur iPhone) :
  - tester en simulant Safari iPhone et Chrome Android ;
  - sur iPhone, l'icône ne se met jamais à jour toute seule et supprimer l'appli efface sa progression : avant tout changement d'icône, prévoir l'alerte + la sauvegarde par code (Ajustes → Mi progreso) ;
  - pas de fonction qui n'existe que sur une seule plateforme sans solution de repli (micro, partage, raccourcis, notifications, vrais widgets impossibles depuis une appli web) ;
  - sons : ne jamais les faire passer par le service worker (Safari iPhone ne les lit pas) ;
  - boutons d'au moins 44 px, zones sûres (encoche, barre du bas), clavier iPhone qui ne masque pas les champs.
- Pas de mots vulgaires dans les leçons avant le niveau C2.
- Aucune mention de « Claude » dans l'appli de Jeniffer.
- Ne pas renommer le dépôt (le lien changerait).
