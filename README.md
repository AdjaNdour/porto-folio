# Portfolio Adja Coura Ndour

Le portfolio est une seule page dans le navigateur. Chaque partie est conservée dans son propre fichier HTML dans `sections/`.

Après avoir modifié une section, reconstruisez `index.html` avec Node.js :

```bash
node build.js
```

`template.html` contient la structure commune et `style.css` les styles. Les scripts sont séparés par responsabilité dans `scripts/` :

- `scripts/sections/` contient les interactions propres aux sections Accueil, Compétences, Projets et Contact.
- `scripts/shared/` contient les utilitaires partagés, comme les notifications.
- Les fichiers à la racine de `scripts/` gèrent les fonctionnalités communes (thème, navigation et aperçu du CV).

Les sections À propos et Parcours sont statiques et n'ont donc pas besoin de scripts dédiés.

Le formulaire de contact ouvre WhatsApp avec un message prérempli à destination du numéro `+221 77 479 94 79`. Le visiteur doit confirmer l'envoi dans WhatsApp.
# porto-folio
# porto-folio
# porto-folio
# porto-folio
