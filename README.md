# MD Interpreter - Mini site d'interpréteur Markdown

Petit projet autonome pour écrire et prévisualiser du Markdown en temps réel.

Fichiers:
- `index.html` : page principale
- `styles.css` : styles
- `script.js` : logique de rendu

Fonctionnalités:
- Éditeur à gauche, aperçu rendu à droite
- Sauvegarde automatique dans `localStorage`
- Bouton "Exemple" pour charger un exemple, "Effacer" pour vider, "Télécharger" pour sauvegarder en `.md`

Dépendances:
- `marked` (via CDN)
- `DOMPurify` (via CDN)

Utilisation:
- Ouvrez `index.html` dans un navigateur moderne.
- Ou servez le dossier depuis un serveur local (recommandé si vous voulez éviter certaines restrictions du navigateur).

Exemple de commande pour servir localement avec Python 3 (Windows PowerShell):

```powershell
cd "c:\Users\000022071\Documents\tests\Tests GHC\Custom-instr\md-interpreter"; python -m http.server 8000
```

Puis ouvrez http://localhost:8000 dans votre navigateur.
