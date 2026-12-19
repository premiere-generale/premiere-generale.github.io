/* Épreuve anticipée de mathématiques – candidats SANS enseignement de spécialité (enseignement de mathématiques spécifique intégré à l'enseignement scientifique).
   Sujets officiels de la session 2026. Corrigés, explications et conseils : rédaction originale pour ce site. */
window.BACM = [
{id:'2026-metropole', lieu:'France métropolitaine', date:'12 juin 2026', code:'26-MATGEME1',
 pdf:'https://www.education.gouv.fr/sites/default/files/document/baccalaureat-general-2026-mathematiques-epreuve-anticipee-pour-les-candidats-sans-enseignements-de.pdf',
 themes:['fractions','pourcentages','lecture graphique','tableau croisé','probabilités conditionnelles','indépendance','suites arithmétiques et géométriques','tableur'],
 qcm:[
  {q:'Le nombre {{2/5}} est égal à :',o:['0,2','0,25','0,4','0,5'],r:2,e:'{{2/5}} = {{4/10}} = 0,4. Réflexe : multiplier numérateur et dénominateur pour obtenir un dénominateur 10, 100 ou 1 000.'},
  {q:'30 % de 150 est égal à :',o:['15','30','45','60'],r:2,e:'10 % de 150 = 15, donc 30 % = 3 × 15 = 45. Méthode « 10 % puis multiplier » : très rapide sans calculatrice.'},
  {q:'On donne ci-contre la représentation graphique d’une fonction <i>f</i>. Lequel de ces nombres est un antécédent de 3 ?',o:['0,5','1','1,5','2'],r:1,e:'Un antécédent de 3 est une abscisse <i>x</i> telle que <i>f</i>(<i>x</i>) = 3. On trace la droite horizontale <i>y</i> = 3 et on lit l’abscisse du point d’intersection : la courbe atteint 3 en <i>x</i> = 1. Attention à ne pas confondre image (on lit en ordonnée) et antécédent (on lit en abscisse).',
   fig:{x:[-3,4],y:[-2,4],spline:[[-3,-0.2],[-2.5,0.9],[-2,1.7],[-1.5,0.6],[-1,-1.4],[-0.5,-1.0],[0,0.6],[0.5,2],[1,3],[1.5,2.3],[2,1.6],[2.5,0.9],[3,1.4],[4,2.6]],hline:3}},
  {q:'La solution de l’équation 7<i>x</i> + 4 = 5<i>x</i> + 6 est :',o:['<i>x</i> = −1','<i>x</i> = 0','<i>x</i> = 2','<i>x</i> = 1'],r:3,e:'7<i>x</i> − 5<i>x</i> = 6 − 4, donc 2<i>x</i> = 2 et <i>x</i> = 1. Vérification : 7 + 4 = 11 et 5 + 6 = 11. ✔'},
  {q:'Un article coûte initialement 50 €. Son prix diminue de 10 % puis augmente de 10 %. Son prix final est de :',o:['49,50 €','49,90 €','50 €','50,10 €'],r:0,e:'50 × 0,9 = 45 puis 45 × 1,1 = 49,5. Piège classique : −10 % puis +10 % ne ramène pas au prix de départ (coefficient global 0,9 × 1,1 = 0,99, soit −1 %).'},
  {q:'On considère la courbe d’équation <i>y</i> = 2<i>x</i>² − <i>x</i> + 3. Le point d’abscisse −1 de la courbe est :',o:['A(−1 ; 0)','B(−1 ; 2)','C(−1 ; 4)','D(−1 ; 6)'],r:3,e:'On remplace <i>x</i> par −1 : 2 × (−1)² − (−1) + 3 = 2 + 1 + 3 = 6. Attention : (−1)² = 1 et −(−1) = +1.'},
  {q:'Une droite passe par les points A(−1 ; 2) et B(−3 ; 4). Son coefficient directeur est :',o:['−2','−1','1','2'],r:1,e:'<i>m</i> = {{y_B − y_A/x_B − x_A}} = {{4 − 2/−3 − (−1)}} = {{2/−2}} = −1.'},
  {q:'On s’intéresse au confort d’un hôtel. Les six dernières notes obtenues sont : 2 ; 3 ; 5 ; 4 ; 2 ; 3. La médiane de cette série est :',o:['2','3','3,5','4'],r:1,e:'On range dans l’ordre : 2 ; 2 ; 3 ; 3 ; 4 ; 5. Effectif pair (6) : la médiane est la moyenne des 3<sup>e</sup> et 4<sup>e</sup> valeurs, soit (3 + 3) ÷ 2 = 3. Toujours ranger les valeurs avant de chercher la médiane !'}
 ],
 ex:[
  {t:'Exercice 1 – Sportifs de haut niveau (6 points)', th:'tableau croisé, probabilités conditionnelles, indépendance',
   en:`<p>Dans un lycée, 120 élèves sont sportifs de haut niveau et sont séparés en deux sections : la section aquatique et la section judo. Pour chaque section, les élèves peuvent être en seconde, en première ou en terminale. La répartition de ces 120 élèves est donnée dans le tableau ci-dessous.</p>
   <table class="tb"><tr><th></th><th>Seconde</th><th>Première</th><th>Terminale</th><th>Total</th></tr><tr><th>Section judo</th><td></td><td></td><td>8</td><td>24</td></tr><tr><th>Section aquatique</th><td>40</td><td></td><td></td><td></td></tr><tr><th>Total</th><td>50</td><td></td><td>14</td><td>120</td></tr></table>
   <p>On choisit au hasard un élève parmi les sportifs de haut niveau. On considère les événements : <i>S</i> : « l’élève est en seconde » ; <i>P</i> : « l’élève est en première » ; <i>T</i> : « l’élève est en terminale » ; <i>A</i> : « l’élève est en section aquatique » ; <i>J</i> : « l’élève est en section judo ». Pour un événement <i>E</i>, on note <i>P</i>(<i>E</i>) sa probabilité et <i>P<sub>F</sub></i>(<i>E</i>) la probabilité de <i>E</i> sachant <i>F</i>. Les résultats seront donnés sous forme de fraction.</p>`,
   st:[
    {q:'1. Reproduire le tableau en complétant les données manquantes.',a:`<table class="tb"><tr><th></th><th>Seconde</th><th>Première</th><th>Terminale</th><th>Total</th></tr><tr><th>Judo</th><td><b>10</b></td><td><b>6</b></td><td>8</td><td>24</td></tr><tr><th>Aquatique</th><td>40</td><td><b>50</b></td><td><b>6</b></td><td><b>96</b></td></tr><tr><th>Total</th><td>50</td><td><b>56</b></td><td>14</td><td>120</td></tr></table><p>Ordre de calcul : judo/seconde = 50 − 40 = 10 ; judo/première = 24 − 10 − 8 = 6 ; aquatique/terminale = 14 − 8 = 6 ; total aquatique = 120 − 24 = 96 ; aquatique/première = 96 − 40 − 6 = 50 ; total première = 6 + 50 = 56.</p>`,tip:'Commence toujours par la ligne ou la colonne où il ne manque qu’une seule case. Vérifie à la fin : la somme des totaux de colonnes doit redonner 120.'},
    {q:'2. Décrire l’événement <i>A</i> ∩ <i>S</i> par une phrase puis calculer sa probabilité.',a:'<i>A</i> ∩ <i>S</i> : « l’élève est en section aquatique <b>et</b> en seconde ». <i>P</i>(<i>A</i> ∩ <i>S</i>) = {{40/120}} = {{1/3}}.',tip:'Le symbole ∩ se lit « et » : on cherche la case à l’intersection de la ligne et de la colonne. On divise par l’effectif total.'},
    {q:'3. On choisit au hasard un élève sportif en seconde. Calculer la probabilité qu’il soit en section aquatique.',a:'On cherche <i>P<sub>S</sub></i>(<i>A</i>) = {{40/50}} = {{4/5}}.',tip:'« On choisit un élève de seconde » = l’univers se réduit à la colonne Seconde : on divise par 50, pas par 120. C’est une probabilité conditionnelle.'},
    {q:'4. a. Calculer la probabilité de l’événement <i>J</i>.',a:'<i>P</i>(<i>J</i>) = {{24/120}} = {{1/5}}.'},
    {q:'4. b. Calculer <i>P<sub>T</sub></i>(<i>J</i>).',a:'<i>P<sub>T</sub></i>(<i>J</i>) = {{8/14}} = {{4/7}}.'},
    {q:'4. c. Les événements <i>J</i> et <i>T</i> sont-ils indépendants ? Justifier.',a:'<i>P<sub>T</sub></i>(<i>J</i>) = {{4/7}} ≈ 0,57 alors que <i>P</i>(<i>J</i>) = {{1/5}} = 0,2. Comme <i>P<sub>T</sub></i>(<i>J</i>) ≠ <i>P</i>(<i>J</i>), les événements <i>J</i> et <i>T</i> ne sont <b>pas indépendants</b> : être en terminale change la probabilité d’être en judo.',tip:'Deux méthodes équivalentes : comparer <i>P<sub>T</sub></i>(<i>J</i>) et <i>P</i>(<i>J</i>), ou comparer <i>P</i>(<i>J</i> ∩ <i>T</i>) et <i>P</i>(<i>J</i>) × <i>P</i>(<i>T</i>). Ici la question 4b invite à la première.'}
   ]},
  {t:'Exercice 2 – Deux placements (8 points)', th:'suites arithmétiques et géométriques, seuil, tableur',
   en:`<p>En 2025, Emma et Pierre disposent d’un capital initial de 20 000 €. Pour réaliser un projet, ils ont besoin que le capital s’élève à 22 000 €. Ils souhaitent donc placer leur capital durant plusieurs années. Ils ont le choix entre deux placements.</p>
   <p><b>A – Premier placement.</b> Avec ce placement A, le capital augmente chaque année de 200 € par rapport au capital de l’année précédente. On note <i>a<sub>n</sub></i> la somme disponible en 2025 + <i>n</i>. On a donc <i>a</i><sub>0</sub> = 20 000.</p>
   <p><b>B – Second placement.</b> Avec le placement B, le capital augmente chaque année de 2 % par rapport au capital de l’année précédente. On note <i>b<sub>n</sub></i> la somme disponible en 2025 + <i>n</i>. On a donc <i>b</i><sub>0</sub> = 20 000.</p>
   <p>Extrait de tableur (capital arrondi à l’euro) :</p><table class="tb"><tr><th><i>n</i></th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th><i>b<sub>n</sub></i></th><td>20 000</td><td>20 400</td><td>20 808</td><td>21 224</td><td>21 649</td><td>22 082</td><td>22 523</td><td>22 974</td><td>23 433</td><td>23 902</td><td>24 380</td></tr></table>`,
   st:[
    {q:'A1. Calculer <i>a</i><sub>1</sub> et <i>a</i><sub>2</sub>.',a:'<i>a</i><sub>1</sub> = 20 000 + 200 = 20 200 ; <i>a</i><sub>2</sub> = 20 200 + 200 = 20 400.'},
    {q:'A2. a. Exprimer <i>a</i><sub><i>n</i>+1</sub> en fonction de <i>a<sub>n</sub></i>. b. En déduire la nature de la suite et sa raison.',a:'<i>a</i><sub><i>n</i>+1</sub> = <i>a<sub>n</sub></i> + 200. On ajoute toujours le même nombre : la suite (<i>a<sub>n</sub></i>) est <b>arithmétique de raison 200</b> et de premier terme <i>a</i><sub>0</sub> = 20 000.',tip:'« Augmente de 200 € » (un montant fixe) → on <b>ajoute</b> → suite arithmétique. « Augmente de 2 % » (un pourcentage) → on <b>multiplie</b> → suite géométrique.'},
    {q:'A3. Exprimer <i>a<sub>n</sub></i> en fonction de <i>n</i>.',a:'Pour une suite arithmétique : <i>a<sub>n</sub></i> = <i>a</i><sub>0</sub> + <i>n</i> × <i>r</i>, donc <i>a<sub>n</sub></i> = 20 000 + 200<i>n</i>.'},
    {q:'A4. À partir de quelle année auront-ils la somme nécessaire ?',a:'On résout 20 000 + 200<i>n</i> ≥ 22 000 ⇔ 200<i>n</i> ≥ 2 000 ⇔ <i>n</i> ≥ 10. Avec le placement A, ils auront 22 000 € en 2025 + 10 = <b>2035</b>.',tip:'Problème de seuil : on pose une inéquation, puis on <b>revient au contexte</b> (une année, pas « n = 10 »).'},
    {q:'B1. Détailler le calcul qui permet d’obtenir <i>b</i><sub>1</sub> = 20 400.',a:'Augmenter de 2 %, c’est multiplier par 1 + {{2/100}} = 1,02 : <i>b</i><sub>1</sub> = 20 000 × 1,02 = 20 400.'},
    {q:'B2. a. Exprimer <i>b</i><sub><i>n</i>+1</sub> en fonction de <i>b<sub>n</sub></i>. b. Nature et raison de la suite.',a:'<i>b</i><sub><i>n</i>+1</sub> = 1,02 × <i>b<sub>n</sub></i> : on multiplie toujours par le même nombre, la suite est <b>géométrique de raison 1,02</b> et de premier terme 20 000.'},
    {q:'B3. Exprimer <i>b<sub>n</sub></i> en fonction de <i>n</i>.',a:'<i>b<sub>n</sub></i> = <i>b</i><sub>0</sub> × <i>q</i><sup><i>n</i></sup> = 20 000 × 1,02<sup><i>n</i></sup>.'},
    {q:'B4. Grâce au tableur, déterminer à partir de quelle année ils auront la somme nécessaire.',a:'Dans le tableau, <i>b</i><sub>4</sub> = 21 649 < 22 000 et <i>b</i><sub>5</sub> = 22 082 ≥ 22 000. Ils auront la somme en 2025 + 5 = <b>2030</b>.',tip:'Cite les deux valeurs qui encadrent le seuil : c’est ce qui justifie ta réponse.'},
    {q:'C. Quel placement conseiller pour réaliser le projet le plus tôt possible ? Justifier.',a:'Avec A, le projet est possible en 2035 ; avec B, dès 2030. On conseille donc le <b>placement B</b>.'}
   ]}
 ]},

{id:'2026-amerique-nord', lieu:'Amérique du Nord', date:'1<sup>er</sup> juin 2026', code:'26-MATGEAN1',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-amerique-nord-sujet-officiel.pdf',
 themes:['comparaison','fractions','puissances','ordre de grandeur','identités remarquables','évolutions successives','lecture graphique','suites','tableau croisé','dérivation'],
 qcm:[
  {q:'On veut comparer deux nombres réels A et B. On sait que la différence A − B est strictement positive. Alors :',o:['A < B','A > B','A = B','On ne peut pas savoir.'],r:1,e:'A − B > 0 ⇔ A > B. Comparer deux nombres revient à étudier le signe de leur différence.'},
  {q:'On considère le nombre C = {{1/2}} + 3 × {{5/6}}. On a :',o:['C = 2','C = {{35/12}}','C = {{31/2}}','C = 3'],r:3,e:'La multiplication est prioritaire : 3 × {{5/6}} = {{15/6}} = {{5/2}}. Puis {{1/2}} + {{5/2}} = {{6/2}} = 3.'},
  {q:'On considère le nombre D = 3 × 2<sup>5</sup> × 2<sup>3</sup>. On a :',o:['D = 3 × 2<sup>8</sup>','D = 6<sup>8</sup>','D = 3 × 2<sup>15</sup>','D = 7<sup>8</sup>'],r:0,e:'2<sup>5</sup> × 2<sup>3</sup> = 2<sup>5+3</sup> = 2<sup>8</sup> (on additionne les exposants quand la base est la même). Le 3 reste devant.'},
  {q:'On considère le nombre E = 999 × 1001. Un ordre de grandeur de E est :',o:['1 000','10 000','100 000','1 000 000'],r:3,e:'999 ≈ 1 000 et 1 001 ≈ 1 000, donc E ≈ 1 000 × 1 000 = 1 000 000.'},
  {q:'Quand on développe (<i>x</i> + 2)², on obtient :',o:['<i>x</i>² + 4<i>x</i> + 4','2<i>x</i> + 4','<i>x</i>² + 4','<i>x</i>² − 4'],r:0,e:'(<i>a</i> + <i>b</i>)² = <i>a</i>² + 2<i>ab</i> + <i>b</i>² : <i>x</i>² + 2 × <i>x</i> × 2 + 4 = <i>x</i>² + 4<i>x</i> + 4. Ne jamais oublier le double produit !'},
  {q:'L’équation 3<i>x</i> − 5 = <i>x</i> + 3 a pour solution :',o:['<i>x</i> = −4','<i>x</i> = 8','<i>x</i> = 6','<i>x</i> = 4'],r:3,e:'3<i>x</i> − <i>x</i> = 3 + 5 ⇔ 2<i>x</i> = 8 ⇔ <i>x</i> = 4.'},
  {q:'Dans une boîte de 60 chocolats, 40 % sont des chocolats au lait. Combien y a-t-il de chocolats au lait dans la boîte ?',o:['20','24','25','40'],r:1,e:'10 % de 60 = 6, donc 40 % = 24.'},
  {q:'Le taux d’évolution équivalent à une baisse de 10 % suivie d’une baisse de 20 % est :',o:['−38 %','−30 %','−28 %','−18 %'],r:2,e:'Coefficient global : 0,9 × 0,8 = 0,72 = 1 − 0,28, soit une baisse de 28 %. Les pourcentages successifs ne s’additionnent pas, les coefficients se multiplient.'},
  {q:'Une droite est représentée ci-contre. L’équation réduite de cette droite est :',o:['<i>y</i> = −2<i>x</i> + 3','<i>y</i> = 3<i>x</i> + 1,5','<i>y</i> = −0,5<i>x</i> + 3','<i>y</i> = −2<i>x</i> + 1,5'],r:0,e:'La droite coupe l’axe des ordonnées en 3 (ordonnée à l’origine <i>b</i> = 3). Elle passe par (0 ; 3) et (1,5 ; 0) : <i>m</i> = {{0 − 3/1,5 − 0}} = −2. Donc <i>y</i> = −2<i>x</i> + 3.',
   fig:{x:[-2,4],y:[-4,5],lines:['-2*x+3']}},
  {q:'En physique, l’énergie cinétique d’un véhicule est donnée par E = {{1/2}}<i>mv</i>² où <i>m</i> est la masse et <i>v</i> la vitesse. Une expression de <i>v</i> est :',o:['<i>v</i> = √({{2E/m}})','<i>v</i> = {{2E/m}}','<i>v</i> = √(E − {{1/2}}<i>m</i>)','<i>v</i> = √(2<i>m</i>E)'],r:0,e:'E = {{1/2}}<i>mv</i>² ⇔ 2E = <i>mv</i>² ⇔ <i>v</i>² = {{2E/m}} ⇔ <i>v</i> = √({{2E/m}}) (une vitesse est positive).'},
  {q:'Une fonction <i>h</i> définie sur [−3 ; 4] est représentée ci-contre. L’équation <i>h</i>(<i>x</i>) = 2 a pour ensemble solution :',o:['S = {2}','S = {−2 ; 2 ; 3}','S = [−2 ; 3]','S = {−0,5 ; 0,5}'],r:1,e:'On trace la droite horizontale <i>y</i> = 2 : elle coupe la courbe en trois points d’abscisses −2, 2 et 3. Une équation donne des <b>valeurs isolées</b> (accolades), une inéquation donne des <b>intervalles</b> (crochets).',
   fig:{x:[-3,4],y:[-5,5],spline:[[-3,3],[-2.5,2.6],[-2,2],[-1.5,0.9],[-1,-1.6],[-0.5,-4],[0,-4.2],[0.5,-1.8],[1,0.6],[1.5,1.4],[2,2],[2.5,3.6],[2.8,4.1],[3,2],[3.5,0.3],[4,-4]],hline:2}},
  {q:'Un élève a obtenu les notes 9 ; 11 ; 13. Il obtient ensuite 10 et 17 : nouvelle série 9 ; 10 ; 11 ; 13 ; 17. Laquelle des propositions est vraie ?',o:['Moyennes égales et médianes égales.','Moyennes égales et médianes différentes.','Moyennes différentes et médianes égales.','Moyennes différentes et médianes différentes.'],r:2,e:'Série 1 : moyenne 33 ÷ 3 = 11, médiane 11. Série 2 : moyenne 60 ÷ 5 = 12, médiane (3<sup>e</sup> valeur) 11. Moyennes différentes, médianes égales : la médiane résiste aux valeurs extrêmes (le 17).'}
 ],
 ex:[
  {t:'Exercice 1 – Les marmottes (5 points)', th:'suites arithmétiques et géométriques, modélisation',
   en:`<p>En juin 2019, une population de 200 marmottes a été introduite dans un massif montagneux où cette espèce était absente. Un zoologue souhaite modéliser l’évolution de cette population en fonction du temps. Il constate qu’entre juin 2019 et juin 2020, la population a augmenté de 20 individus.</p>
   <p><b>Partie A : premier modèle.</b> Le zoologue propose un premier modèle où la population augmente de 20 individus tous les ans. On note <i>u<sub>n</sub></i> la population estimée en juin 2019 + <i>n</i>. On a donc <i>u</i><sub>0</sub> = 200.</p>
   <p><b>Partie B : second modèle.</b> On rappelle que la population était de 200 individus en juin 2019 et de 220 en juin 2020. Le zoologue propose un second modèle où la population augmente du même pourcentage tous les ans : on représente la population en juin 2019 + <i>n</i> par <i>v<sub>n</sub></i> avec <i>v</i><sub><i>n</i>+1</sub> = 1,1 × <i>v<sub>n</sub></i>.</p>
   <table class="tb"><tr><th><i>n</i></th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th><i>v</i>(<i>n</i>)</th><td>200</td><td>220</td><td>242</td><td>266</td><td>293</td><td>322</td><td>354</td><td>390</td><td>429</td><td>472</td><td>519</td></tr></table>`,
   st:[
    {q:'A1. Quelle est la nature de la suite (<i>u<sub>n</sub></i>) ? Préciser sa raison.',a:'On ajoute 20 chaque année : (<i>u<sub>n</sub></i>) est arithmétique de raison 20 (et <i>u</i><sub>0</sub> = 200).'},
    {q:'A2. À combien peut-on estimer le nombre de marmottes en juin 2025 ?',a:'Juin 2025 = 2019 + 6 : <i>u</i><sub>6</sub> = 200 + 6 × 20 = 320 marmottes.'},
    {q:'A3. En juin 2025, un décompte donne 355 individus. Ce premier modèle semble-t-il adapté ?',a:'Le modèle prévoit 320, loin de 355 (écart de 35, environ 10 %) : le modèle linéaire sous-estime la croissance, il ne semble pas adapté.'},
    {q:'B1. De quel pourcentage la population a-t-elle augmenté entre juin 2019 et juin 2020 ?',a:'Taux = {{220 − 200/200}} = {{20/200}} = 0,1 = <b>10 %</b>.',tip:'Taux d’évolution = (valeur d’arrivée − valeur de départ) ÷ valeur de départ.'},
    {q:'B2. a. Nature de la suite (<i>v<sub>n</sub></i>), raison et premier terme. b. Exprimer <i>v<sub>n</sub></i> en fonction de <i>n</i>.',a:'Suite géométrique de raison 1,1 et de premier terme <i>v</i><sub>0</sub> = 200. Donc <i>v<sub>n</sub></i> = 200 × 1,1<sup><i>n</i></sup>.'},
    {q:'B3. a. Selon ce modèle, combien de marmottes en juin 2025 ? b. Ce modèle semble-t-il pertinent ?',a:'a. <i>v</i><sub>6</sub> ≈ 354 marmottes. b. 354 est très proche de 355 : le modèle géométrique est pertinent.'},
    {q:'B3. c. En juin de quelle année la population aura-t-elle dépassé 400 individus ?',a:'<i>v</i><sub>7</sub> ≈ 390 < 400 et <i>v</i><sub>8</sub> ≈ 429 > 400 : dépassement en juin 2019 + 8 = <b>2027</b>.'}
   ]},
  {t:'Exercice 2 – Salle de sport (5 points)', th:'tableau croisé, probabilités, indépendance',
   en:`<p>Les 200 adhérents d’une salle de sport ne pratiquent qu’une seule activité parmi le step et le crossfit.</p><table class="tb"><tr><th></th><th>Step</th><th>Crossfit</th><th>Total</th></tr><tr><th>Homme</th><td>20</td><td>80</td><td>100</td></tr><tr><th>Femme</th><td>60</td><td>40</td><td>100</td></tr><tr><th>Total</th><td>80</td><td>120</td><td>200</td></tr></table><p>On choisit un adhérent au hasard. F : « femme » ; H : « homme » ; S : « step » ; C : « crossfit ».</p>`,
   st:[
    {q:'1. Déterminer <i>P</i>(F).',a:'<i>P</i>(F) = {{100/200}} = {{1/2}} = 0,5.'},
    {q:'2. Probabilité que l’adhérent soit un homme qui pratique le step.',a:'<i>P</i>(H ∩ S) = {{20/200}} = {{1/10}} = 0,1.'},
    {q:'3. Déterminer <i>P</i>(F ∩ S).',a:'<i>P</i>(F ∩ S) = {{60/200}} = {{3/10}} = 0,3.'},
    {q:'4. Les événements F et S sont-ils indépendants ?',a:'<i>P</i>(F) × <i>P</i>(S) = 0,5 × {{80/200}} = 0,5 × 0,4 = 0,2 ≠ 0,3 = <i>P</i>(F ∩ S). F et S ne sont <b>pas indépendants</b>.'},
    {q:'5. On choisit au hasard une femme. Probabilité qu’elle pratique le crossfit ?',a:'<i>P</i><sub>F</sub>(C) = {{40/100}} = 0,4.'},
    {q:'6. Déterminer <i>P</i><sub>C</sub>(F).',a:'<i>P</i><sub>C</sub>(F) = {{40/120}} = {{1/3}}.',tip:'Ne confonds pas <i>P</i><sub>F</sub>(C) (on divise par le total des femmes) et <i>P</i><sub>C</sub>(F) (on divise par le total du crossfit).'}
   ]},
  {t:'Exercice 3 – Fonction et tangente (4 points)', th:'lecture graphique, nombre dérivé, dérivée, variations',
   en:`<p>On considère ci-dessous la représentation graphique d’une fonction <i>f</i> définie sur [−2 ; 4]. On a également tracé sa tangente au point A d’abscisse −1.</p>`,
   fig:{x:[-2,4],y:[-1,10],fn:'-x*x+2*x+8',lines:['4*x+9'],dots:[[-1,5,'A']]},
   st:[
    {q:'1. Par lecture graphique, donner : a. <i>f</i>(3) ; b. <i>f</i> ′(−1).',a:'a. <i>f</i>(3) = 5. b. <i>f</i> ′(−1) est le coefficient directeur de la tangente en A : elle passe par A(−1 ; 5) et par (0 ; 9), donc <i>f</i> ′(−1) = {{9 − 5/0 − (−1)}} = 4.',tip:'<i>f</i> ′(<i>a</i>) = coefficient directeur de la tangente au point d’abscisse <i>a</i>. Prends deux points bien lisibles de la tangente.'},
    {q:'2. On admet que <i>f</i>(<i>x</i>) = −<i>x</i>² + 2<i>x</i> + 8. a. Calculer <i>f</i> ′(<i>x</i>).',a:'<i>f</i> ′(<i>x</i>) = −2<i>x</i> + 2. (Rappels : (<i>x</i>²)′ = 2<i>x</i> ; (<i>x</i>)′ = 1 ; une constante a pour dérivée 0.) Vérification : <i>f</i> ′(−1) = 2 + 2 = 4 ✔'},
    {q:'2. b. Étudier le signe de <i>f</i> ′(<i>x</i>) sur [−2 ; 4].',a:'−2<i>x</i> + 2 ≥ 0 ⇔ <i>x</i> ≤ 1. Donc <i>f</i> ′(<i>x</i>) > 0 sur [−2 ; 1[, <i>f</i> ′(1) = 0 et <i>f</i> ′(<i>x</i>) < 0 sur ]1 ; 4].'},
    {q:'3. Donner les variations de <i>f</i> sur [−2 ; 4].',a:'<i>f</i> est croissante sur [−2 ; 1] et décroissante sur [1 ; 4]. Maximum : <i>f</i>(1) = −1 + 2 + 8 = 9. <i>f</i>(−2) = 0 et <i>f</i>(4) = 0.<div class="vt">x : −2 ↗ 1 ↘ 4 &nbsp;|&nbsp; f : 0 ↗ 9 ↘ 0</div>'}
   ]}
 ]},

{id:'2026-asie', lieu:'Asie-Pacifique', date:'juin 2026', code:'26-MATGEJA1',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-asie-sujet-officiel.pdf',
 themes:['pourcentages','puissances','équation x² = a','conversions','probabilités','documents','suites','nombre dérivé (lecture)'],
 qcm:[
  {q:'Un article de 5 g perd 10 % de sa masse. Sa nouvelle masse est :',o:['4,0 g','4,1 g','4,5 g','4,9 g'],r:2,e:'5 × 0,9 = 4,5 g.'},
  {q:'Pour augmenter un prix de 15 %, je dois le multiplier par :',o:['0,15','1,15','0,85','1,015'],r:1,e:'Coefficient multiplicateur d’une hausse de <i>t</i> % : 1 + {{t/100}} = 1,15.'},
  {q:'On considère A = {{2/5}}. Alors :',o:['A = 2,5 %','A = 4 %','A = 40 %','A = 25 %'],r:2,e:'{{2/5}} = 0,4 = {{40/100}} = 40 %.'},
  {q:'On considère B = (5<sup>3</sup>)<sup>4</sup> × 5<sup>10</sup>. Alors :',o:['B = 5<sup>17</sup>','B = 5<sup>120</sup>','B = 5<sup>22</sup>','B = 5<sup>70</sup>'],r:2,e:'(5<sup>3</sup>)<sup>4</sup> = 5<sup>12</sup> (on multiplie les exposants), puis 5<sup>12</sup> × 5<sup>10</sup> = 5<sup>22</sup>.'},
  {q:'Le triple de 3<sup>12</sup> est :',o:['9<sup>12</sup>','3<sup>36</sup>','3<sup>13</sup>','9<sup>36</sup>'],r:2,e:'3 × 3<sup>12</sup> = 3<sup>1</sup> × 3<sup>12</sup> = 3<sup>13</sup>.'},
  {q:'Une expression développée de (2<i>x</i> + 5)² est :',o:['4<i>x</i>² + 25','4<i>x</i>² + 10<i>x</i> + 25','2<i>x</i>² + 20<i>x</i> + 25','4<i>x</i>² + 20<i>x</i> + 25'],r:3,e:'(2<i>x</i>)² + 2 × 2<i>x</i> × 5 + 5² = 4<i>x</i>² + 20<i>x</i> + 25.'},
  {q:'L’ensemble des solutions de l’équation <i>x</i>² = 5 est :',o:['{−2,5 ; 2,5}','{√5}','{2,5}','{−√5 ; √5}'],r:3,e:'Si <i>a</i> > 0, <i>x</i>² = <i>a</i> a deux solutions : √<i>a</i> et −√<i>a</i>. Ne pas oublier la solution négative !'},
  {q:'En convertissant 3 400 mm³ en cm³, on obtient :',o:['3,4 cm³','34 cm³','340 cm³','0,34 cm³'],r:0,e:'1 cm³ = 1 000 mm³ (10 × 10 × 10). 3 400 ÷ 1 000 = 3,4 cm³.'},
  {q:'Le point A(−3 ; <i>y</i><sub>A</sub>) appartient à la courbe d’équation <i>y</i> = <i>x</i>². On a :',o:['<i>y</i><sub>A</sub> = −9','<i>y</i><sub>A</sub> = −6','<i>y</i><sub>A</sub> = 6','<i>y</i><sub>A</sub> = 9'],r:3,e:'(−3)² = 9. Un carré est toujours positif.'},
  {q:'Dé truqué à 4 faces : P(1) = 0,1 ; P(2) = 0,25 ; P(3) = 0,3 ; P(4) = <i>x</i>. On a :',o:['<i>x</i> = 0,35','<i>x</i> = 0,45','<i>x</i> = 0,65','<i>x</i> = 0,60'],r:0,e:'La somme des probabilités vaut 1 : <i>x</i> = 1 − (0,1 + 0,25 + 0,3) = 1 − 0,65 = 0,35.'},
  {q:'Lequel de ces nombres est supérieur à 0,1 ?',o:['{{1/12}}','10<sup>−2</sup>','{{1/5}}','7 %'],r:2,e:'{{1/12}} ≈ 0,083 ; 10<sup>−2</sup> = 0,01 ; {{1/5}} = 0,2 ; 7 % = 0,07. Seul {{1/5}} dépasse 0,1.'},
  {q:'On considère A = 3 × {{2/5}} + 1. On a :',o:['A = {{11/5}}','A = {{7/15}}','A = {{11/10}}','A = {{11/15}}'],r:0,e:'3 × {{2/5}} = {{6/5}} ; {{6/5}} + {{5/5}} = {{11/5}}.'}
 ],
 ex:[
  {t:'Exercice 1 – Vélos générateurs d’électricité (5 points)', th:'proportionnalité, conversions, probabilités conditionnelles, pourcentages',
   en:`<p>Dans un lycée, des élèves de première souhaitent installer des vélos générateurs d’électricité dans la cafétéria pour recharger des téléphones portables. À l’aide des documents, indiquer si chacune des affirmations est vraie ou fausse, en justifiant.</p>
   <p><b>Document 1.</b> Coût d’un vélo sans chargeur : 300 € ; coût du chargeur, pour chaque vélo : 45 € ; livraison par vélo : 60 €. Lorsqu’une personne pédale à intensité modérée pendant une heure, le dispositif permet de récupérer 100 kJ.</p>
   <p><b>Document 2.</b> Énergie moyenne pour une charge complète : ordinateur portable 200 kJ ; casque audio 18 kJ ; téléphone portable 40 kJ ; montre connectée 5 kJ.</p>
   <p><b>Document 3.</b> Sondage :</p><table class="tb"><tr><th></th><th>Favorable</th><th>Défavorable</th><th>Total</th></tr><tr><th>Seconde</th><td>260</td><td>170</td><td>430</td></tr><tr><th>Première</th><td>180</td><td>120</td><td>300</td></tr><tr><th>Terminale</th><td>120</td><td>150</td><td>270</td></tr><tr><th>Total</th><td>560</td><td>440</td><td>1 000</td></tr></table>
   <p><b>Document 4.</b> Message de la proviseure : le projet ne sera lancé que si plus de la moitié des élèves du lycée sont favorables et si au moins 60 % des élèves de première sont favorables. Le budget sera alors de 2 000 € (vélos, chargeurs et livraison).</p>`,
   st:[
    {q:'Affirmation 1 : le budget permet de financer cinq vélos (vélo, chargeur et livraison).',a:'Un vélo complet coûte 300 + 45 + 60 = 405 €. Cinq vélos : 5 × 405 = 2 025 € > 2 000 €. L’affirmation est <b>fausse</b>.',tip:'Pense à toutes les composantes du coût : c’est le piège de la question.'},
    {q:'Affirmation 2 : il faut pédaler 24 minutes à intensité modérée pour recharger un téléphone.',a:'En 1 h = 60 min on produit 100 kJ. Pour 40 kJ : 60 × {{40/100}} = 24 min. L’affirmation est <b>vraie</b>.'},
    {q:'Affirmation 3 : la probabilité qu’un élève soit en première sachant qu’il est favorable est supérieure à un quart.',a:'<i>P</i><sub>Fav</sub>(Première) = {{180/560}} = {{9/28}} ≈ 0,32 > 0,25. L’affirmation est <b>vraie</b>.'},
    {q:'Affirmation 4 : le projet va pouvoir être lancé.',a:'Favorables : {{560/1 000}} = 56 % > 50 % ✔. Favorables en première : {{180/300}} = 60 % ≥ 60 % ✔. Les deux critères sont remplis : l’affirmation est <b>vraie</b>.'}
   ]},
  {t:'Exercice 2 – Jeu vidéo (7 points)', th:'suites arithmétiques et géométriques, seuil',
   en:`<p>Votre personnage gagne de l’expérience et obtient de la potion magique.</p><p><b>Partie A.</b> Quand votre personnage passe d’un niveau au niveau supérieur, il gagne 80 points d’expérience. Au niveau 0, il a 20 points d’expérience.</p><p><b>Partie B.</b> À la fin de chaque niveau, votre personnage neutralise un monstre qui rapporte de la potion magique. Au niveau 0, il récupère 10 cl. À chaque niveau, cette quantité augmente de 20 % par rapport au niveau précédent. On note <i>v<sub>n</sub></i> la quantité (en cl) récupérée au niveau <i>n</i>.</p><p>Aide : 1,2<sup>5</sup> ≈ 2,488 ; 1,2<sup>9</sup> ≈ 5,160 ; 1,2<sup>10</sup> ≈ 6,192 ; 1,2<sup>11</sup> ≈ 7,430.</p>`,
   st:[
    {q:'A1. Combien de points d’expérience au niveau 1 ?',a:'20 + 80 = 100 points.'},
    {q:'A2. Montrer qu’au niveau 10, il a plus de 800 points.',a:'Au niveau <i>n</i> : 20 + 80<i>n</i> points (suite arithmétique de raison 80). Au niveau 10 : 20 + 800 = 820 > 800.'},
    {q:'A3. À quel niveau est-il s’il a 2 020 points ?',a:'20 + 80<i>n</i> = 2 020 ⇔ 80<i>n</i> = 2 000 ⇔ <i>n</i> = 25 : niveau 25.'},
    {q:'B1 à B3. Expliquer pourquoi <i>v</i><sub>0</sub> = 10, justifier que <i>v</i><sub><i>n</i>+1</sub> = 1,2<i>v<sub>n</sub></i> et donner la nature de la suite.',a:'Au niveau 0, le monstre rapporte 10 cl, donc <i>v</i><sub>0</sub> = 10. Augmenter de 20 %, c’est multiplier par 1,2 : <i>v</i><sub><i>n</i>+1</sub> = 1,2<i>v<sub>n</sub></i>. La suite est géométrique de raison 1,2 et de premier terme 10.'},
    {q:'B4. Exprimer <i>v<sub>n</sub></i> en fonction de <i>n</i>.',a:'<i>v<sub>n</sub></i> = 10 × 1,2<sup><i>n</i></sup>.'},
    {q:'B5. a. Montrer que <i>v</i><sub>5</sub> ≈ 25. b. Interpréter.',a:'<i>v</i><sub>5</sub> = 10 × 1,2<sup>5</sup> ≈ 10 × 2,488 ≈ 25. Au niveau 5, le monstre neutralisé rapporte environ 25 cl de potion.'},
    {q:'B6. À partir de quel niveau la quantité dépasse-t-elle 0,6 litre ?',a:'0,6 L = 60 cl. 10 × 1,2<sup><i>n</i></sup> > 60 ⇔ 1,2<sup><i>n</i></sup> > 6. Or 1,2<sup>9</sup> ≈ 5,16 < 6 et 1,2<sup>10</sup> ≈ 6,19 > 6 : à partir du <b>niveau 10</b>.',tip:'Convertis d’abord les unités (litres → centilitres) !'}
   ]},
  {t:'Exercice 3 – La croissance de Juliette (2 points)', th:'lecture graphique, tangente, nombre dérivé',
   en:`<p>La croissance de Juliette est modélisée par la fonction <i>f</i> représentée ci-dessous (taille en cm en fonction de l’âge en années). La vitesse de croissance à la date <i>t</i> est égale au nombre dérivé <i>f</i> ′(<i>t</i>). On a représenté trois tangentes à la courbe : en A (12 ans), B (14 ans) et C (17 ans).</p>`,
   fig:{x:[5,19],y:[100,180],fn:'110+54/(1+Math.exp(-(x-11.5)/1.1))',tangents:[12,14,17],dots:[[12,0,'A'],[14,0,'B'],[17,0,'C']],xs:1,ys:10},
   st:[
    {q:'1. Estimer la taille de Juliette le jour de ses 14 ans.',a:'On lit l’ordonnée du point d’abscisse 14 : environ <b>160 cm</b>.'},
    {q:'2. À quel âge grandissait-elle le plus vite, à 12 ou à 14 ans ? Justifier.',a:'La vitesse de croissance est le coefficient directeur de la tangente. La tangente en A (12 ans) est plus pentue que celle en B (14 ans) : <i>f</i> ′(12) > <i>f</i> ′(14). Elle grandissait plus vite à <b>12 ans</b>.'},
    {q:'3. Pourquoi peut-on considérer qu’elle a terminé sa croissance à 17 ans ?',a:'La tangente en C est (presque) horizontale : <i>f</i> ′(17) ≈ 0, la vitesse de croissance est quasi nulle.'},
    {q:'4. Estimer la taille adulte de Juliette.',a:'La courbe se stabilise autour de <b>164 cm</b>.'}
   ]}
 ]},

{id:'2026-centres-etrangers', lieu:'Centres étrangers (Afrique)', date:'juin 2026', code:'26-MATGEG11',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-centres-etrangers-sujet-officiel.pdf',
 themes:['priorités','pourcentages','droites','identités remarquables','inéquation graphique','équation produit','formules','arbres','tableau croisé','dérivée degré 3','suites'],
 qcm:[
  {q:'On considère A = 4 − 2 × {{1/3}}. On a :',o:['A = {{2/3}}','A = {{10/3}}','A = {{4/3}}','A = {{11/3}}'],r:1,e:'Multiplication prioritaire : 2 × {{1/3}} = {{2/3}}. Puis 4 − {{2/3}} = {{12/3}} − {{2/3}} = {{10/3}}.'},
  {q:'On considère B = 2 × 5² + 3. On a :',o:['B = 103','B = 53','B = 97','B = 23'],r:1,e:'La puissance est prioritaire : 5² = 25 ; 2 × 25 + 3 = 53.'},
  {q:'25 % de 250 est égal à :',o:['62,5','125','50','225'],r:0,e:'25 % = un quart : 250 ÷ 4 = 62,5.'},
  {q:'Un article coûtant 300 € subit une baisse de 15 %. Pour obtenir le nouveau prix, il faut calculer :',o:['300 − 0,15','300 × 0,85','300 × 1,15','300 × 0,15'],r:1,e:'Baisse de 15 % : coefficient 1 − 0,15 = 0,85.'},
  {q:'Dans un repère, on a représenté la droite (AB). L’équation réduite de (AB) est :',o:['<i>y</i> = 4<i>x</i> + 2','<i>y</i> = −2<i>x</i> + 2','<i>y</i> = 2<i>x</i> + 4','<i>y</i> = −0,5<i>x</i> + 2'],r:3,e:'Ordonnée à l’origine 2 ; la droite descend de 1 quand on avance de 2 : <i>m</i> = −{{1/2}} = −0,5.',fig:{x:[-2,6],y:[-2,4],lines:['-0.5*x+2'],dots:[[0,2,'A'],[4,0,'B']]}},
  {q:'La valeur de 2<i>x</i>² − 3<i>x</i> − 4 pour <i>x</i> = −1 est :',o:['−9','−3','−5','1'],r:3,e:'2 × 1 − 3 × (−1) − 4 = 2 + 3 − 4 = 1.'},
  {q:'L’expression (<i>x</i> − 4)² est égale à :',o:['<i>x</i>² − 8<i>x</i> + 16','<i>x</i>² + 8<i>x</i> + 16','<i>x</i>² − 8<i>x</i> − 16','<i>x</i>² + 8<i>x</i> − 16'],r:0,e:'(<i>a</i> − <i>b</i>)² = <i>a</i>² − 2<i>ab</i> + <i>b</i>².'},
  {q:'Voici la courbe d’une fonction <i>f</i> définie sur [−6 ; 5]. L’ensemble des solutions de <i>f</i>(<i>x</i>) ≥ 3 est :',o:['[−6 ; −5] ∪ [−2 ; 5]','{−5 ; −2}','[−5 ; −2]','{−3}'],r:2,e:'On cherche les abscisses des points de la courbe situés <b>sur ou au-dessus</b> de la droite <i>y</i> = 3 : entre −5 et −2, bornes comprises.',fig:{x:[-6,5],y:[-3,5],spline:[[-6,0],[-5,3],[-4,4.4],[-3,4.6],[-2,3],[-1,1],[0,-1],[1,-2],[2,-1.5],[3,0],[4,1.5],[5,2.5]],hline:3}},
  {q:'L’ensemble des solutions de (2<i>x</i> + 4)(−3<i>x</i> − 9) = 0 est :',o:['{−5}','{−4 ; 9}','{−2 ; 3}','{−3 ; −2}'],r:3,e:'Un produit est nul si et seulement si l’un des facteurs est nul : 2<i>x</i> + 4 = 0 ⇔ <i>x</i> = −2 ; −3<i>x</i> − 9 = 0 ⇔ <i>x</i> = −3.'},
  {q:'Soit F = G × {{m<sub>1</sub> × m<sub>2</sub>/R²}}. On a :',o:['<i>m</i><sub>1</sub> = {{F × G/R² × m<sub>2</sub>}}','<i>m</i><sub>1</sub> = {{F × R²/G × m<sub>2</sub>}}','<i>m</i><sub>1</sub> = √({{G × R²/F × m<sub>2</sub>}})','<i>m</i><sub>1</sub> = F × R² × G × <i>m</i><sub>2</sub>'],r:1,e:'On multiplie par R² : F × R² = G × <i>m</i><sub>1</sub> × <i>m</i><sub>2</sub>, puis on divise par G × <i>m</i><sub>2</sub>.'},
  {q:'Arbre ci-contre. On a <i>P</i><sub>Ā</sub>(B̄) =',o:['0,3','0,48','0,8','0,6'],r:3,e:'Sur la branche partant de Ā, <i>P</i><sub>Ā</sub>(B) = 0,4 donc <i>P</i><sub>Ā</sub>(B̄) = 1 − 0,4 = 0,6.',tree:{A:0.4,AB:0.3,nAB:0.4,hide:['nAnB','AnB']}},
  {q:'Avec le même arbre, <i>P</i><sub>A</sub>(B̄) =',o:['0,3','0,2','0,14','0,7'],r:3,e:'<i>P</i><sub>A</sub>(B) = 0,3, donc <i>P</i><sub>A</sub>(B̄) = 1 − 0,3 = 0,7. Les branches issues d’un même nœud ont une somme égale à 1.'}
 ],
 ex:[
  {t:'Exercice 1 – Compagnie aérienne (5 points)', th:'tableau croisé, probabilités conditionnelles, indépendance',
   en:`<p>Une compagnie aérienne mène une enquête de satisfaction.</p><table class="tb"><tr><th></th><th>Billet par internet</th><th>Billet en agence</th><th>Total</th></tr><tr><th>Satisfait</th><td>720</td><td>180</td><td>900</td></tr><tr><th>Pas satisfait</th><td>80</td><td>20</td><td>100</td></tr><tr><th>Total</th><td>800</td><td>200</td><td>1 000</td></tr></table><p>S : « le client est satisfait » ; I : « le client a acheté son billet par internet ».</p>`,
   st:[
    {q:'1. Probabilité qu’un client soit satisfait.',a:'<i>P</i>(S) = {{900/1 000}} = 0,9.'},
    {q:'2. Calculer <i>P</i>(S ∩ I) et interpréter.',a:'<i>P</i>(S ∩ I) = {{720/1 000}} = 0,72 : 72 % des clients ont acheté par internet et sont satisfaits.'},
    {q:'3. Calculer <i>P</i><sub>S</sub>(I).',a:'<i>P</i><sub>S</sub>(I) = {{720/900}} = 0,8.'},
    {q:'4. I et S sont-ils indépendants ?',a:'<i>P</i>(S) × <i>P</i>(I) = 0,9 × 0,8 = 0,72 = <i>P</i>(S ∩ I) : les événements sont <b>indépendants</b>.'},
    {q:'5. Le marketing affirme que 90 % des clients ayant acheté en agence sont satisfaits. Est-ce le cas ?',a:'<i>P</i><sub>agence</sub>(S) = {{180/200}} = 0,9 : oui, 90 %.'}
   ]},
  {t:'Exercice 2 – Étude d’une fonction de degré 3 (4 points)', th:'dérivée, signe d’un produit, variations',
   en:`<p>Soit <i>f</i> définie et dérivable sur [0 ; 10] par <i>f</i>(<i>x</i>) = −<i>x</i>³ + 4,5<i>x</i>² − 6<i>x</i> + 2.</p>`,
   st:[
    {q:'1. Calculer <i>f</i> ′(<i>x</i>).',a:'<i>f</i> ′(<i>x</i>) = −3<i>x</i>² + 9<i>x</i> − 6. (Rappels : (<i>x</i>³)′ = 3<i>x</i>² ; (4,5<i>x</i>²)′ = 9<i>x</i>.)'},
    {q:'2. Vérifier que <i>f</i> ′(<i>x</i>) = (3<i>x</i> − 6)(1 − <i>x</i>).',a:'(3<i>x</i> − 6)(1 − <i>x</i>) = 3<i>x</i> − 3<i>x</i>² − 6 + 6<i>x</i> = −3<i>x</i>² + 9<i>x</i> − 6 ✔',tip:'« Vérifier » : on développe la forme proposée et on retrouve l’expression trouvée en 1.'},
    {q:'3. Étudier le signe de <i>f</i> ′(<i>x</i>) sur [0 ; 10].',a:'3<i>x</i> − 6 s’annule en 2 (négatif avant, positif après) ; 1 − <i>x</i> s’annule en 1 (positif avant, négatif après). Tableau de signes : <div class="vt">x : 0 … 1 … 2 … 10<br>3x − 6 : − − − 0 +<br>1 − x : + 0 − − −<br>f ′(x) : − 0 + 0 −</div>'},
    {q:'4. En déduire les variations de <i>f</i>.',a:'<i>f</i> est décroissante sur [0 ; 1], croissante sur [1 ; 2], décroissante sur [2 ; 10].'}
   ]},
  {t:'Exercice 3 – Clubs de basket et de handball (5 points)', th:'suites arithmétiques et géométriques, lecture graphique, comparaison',
   en:`<p>En 2025, le club de basketball comptait 900 adhérents ; il en perd 10 chaque année. On note <i>B<sub>n</sub></i> le nombre d’adhérents l’année 2025 + <i>n</i>.</p><p>Dans la même ville en 2025, le club de handball comptait 200 adhérents ; l’évolution prévue est représentée par le graphique.</p>`,
   fig:{x:[0,10],y:[0,1300],pts:'200*Math.pow(1.2,n)',ys:100,xs:1},
   st:[
    {q:'1. Calculer <i>B</i><sub>1</sub> et interpréter.',a:'<i>B</i><sub>1</sub> = 900 − 10 = 890 : en 2026, le club de basket compte 890 adhérents.'},
    {q:'2. Exprimer <i>B<sub>n</sub></i> en fonction de <i>n</i>.',a:'Suite arithmétique de raison −10 : <i>B<sub>n</sub></i> = 900 − 10<i>n</i>.'},
    {q:'3. Justifier que le club aura perdu plus de 10 % de ses adhérents entre 2025 et 2035.',a:'<i>B</i><sub>10</sub> = 800 : perte de 100 adhérents, soit {{100/900}} ≈ 11,1 % > 10 %.'},
    {q:'4. Par lecture graphique, estimer le nombre d’adhérents au handball en 2028.',a:'2028 correspond à <i>n</i> = 3 : on lit environ <b>345</b> adhérents (200 × 1,2³ = 345,6).'},
    {q:'5. On admet que <i>H</i><sub><i>n</i>+1</sub> = 1,2 × <i>H<sub>n</sub></i>. Nature, premier terme et raison ?',a:'Suite géométrique de premier terme <i>H</i><sub>0</sub> = 200 et de raison 1,2.'},
    {q:'6. À partir de quelle année le handball aura-t-il plus d’adhérents que le basket ?',a:'<i>H</i><sub>7</sub> = 200 × 1,2<sup>7</sup> ≈ 717 < <i>B</i><sub>7</sub> = 830 ; <i>H</i><sub>8</sub> ≈ 860 > <i>B</i><sub>8</sub> = 820. À partir de <b>2033</b>.',tip:'Sans calculatrice, on peut lire le graphique et confirmer par un calcul ou utiliser 1,2<sup>8</sup> ≈ 4,3 s’il est fourni.'}
   ]}
 ]},

{id:'2026-polynesie', lieu:'Polynésie', date:'juin 2026', code:'26-MATGEPO1',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-polynesie-sujet-officiel.pdf',
 themes:['fractions','équations','identités remarquables','pourcentages','vitesse','évolutions','droites','lecture graphique','suites','tableur','tableau croisé','dérivée degré 3'],
 qcm:[
  {q:'Le nombre {{1/3}} × {{6/5}} − {{1/5}} est égal à :',o:['{{1/3}}','{{5/10}}','{{1/5}}','{{5/3}}'],r:2,e:'{{1/3}} × {{6/5}} = {{6/15}} = {{2/5}} ; {{2/5}} − {{1/5}} = {{1/5}}.'},
  {q:'L’équation 3<i>x</i> + 2 = −5<i>x</i> + 4 a pour solution :',o:['<i>x</i> = −1','<i>x</i> = −6','<i>x</i> = {{1/4}}','<i>x</i> = 4'],r:2,e:'8<i>x</i> = 2 ⇔ <i>x</i> = {{2/8}} = {{1/4}}.'},
  {q:'Pour tout réel <i>x</i>, (2<i>x</i> − 3)(2<i>x</i> + 3) est égal à :',o:['2<i>x</i>² − 9','2<i>x</i>² − 6','4<i>x</i>² − 12<i>x</i> + 9','4<i>x</i>² − 9'],r:3,e:'(<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>) = <i>a</i>² − <i>b</i>² = 4<i>x</i>² − 9.'},
  {q:'Dans un parc, 20 singes représentent 5 % de l’effectif total. L’effectif total est :',o:['4 000','400','1 000','100'],r:1,e:'5 % ↔ 20, donc 100 % ↔ 20 × 20 = 400.'},
  {q:'Une voiture parcourt 30 km à 60 km/h de moyenne. La durée, en minutes, est :',o:['30','60','120','18'],r:0,e:'À 60 km/h on fait 1 km par minute : 30 km → 30 min.'},
  {q:'Une production augmente de 5 % par an. Après 3 ans, elle a été multipliée par :',o:['1,15','1,05³','3 × 1,05','0,05³'],r:1,e:'On multiplie trois fois par 1,05 : 1,05³ (≈ 1,158, pas 1,15).'},
  {q:'L’équation réduite de la droite (d) tracée ci-contre est :',o:['<i>y</i> = 4<i>x</i> − 1','<i>y</i> = {{1/4}}<i>x</i> − 1','<i>y</i> = <i>x</i> − {{1/4}}','<i>y</i> = {{1/4}}<i>x</i> + 1'],r:1,e:'La droite passe par (0 ; −1) et (4 ; 0) : <i>m</i> = {{1/4}}, <i>b</i> = −1.',fig:{x:[-2,6],y:[-2,2],lines:['x/4-1']}},
  {q:'Fonction <i>f</i> définie sur [−2 ; 3] (courbe ci-contre). On peut dire que :',o:['<i>f</i> est croissante sur [−2 ; 0]','<i>f</i> est positive sur [−2 ; 0]','<i>f</i> est décroissante sur [0 ; 3]','<i>f</i> est négative sur [0 ; 3]'],r:0,e:'La courbe monte sur [−2 ; 0] ; elle est négative au début (donc pas positive sur tout [−2 ; 0]) ; elle redescend puis remonte sur [0 ; 3].',fig:{x:[-2,3],y:[-3,3],spline:[[-2,-2.5],[-1.5,-1],[-1,0.5],[-0.5,1.6],[0,2],[0.5,1.5],[1,0.2],[1.5,-0.8],[2,-1],[2.5,-0.3],[3,1]]}}
 ],
 ex:[
  {t:'Exercice 1 – Déchets plastiques (6 points)', th:'suites arithmétiques et géométriques, lecture graphique, tableur, seuil',
   en:`<p>L’entreprise A réduit ses déchets de 15 tonnes chaque année ; elle produit 500 tonnes en 2020. L’entreprise B réduit ses déchets de 8 % chaque année ; elle produit 600 tonnes en 2020. On a représenté les quantités annuelles estimées entre 2020 (rang 0) et 2030 : croix pour une entreprise, ronds pour l’autre.</p>`,
   fig:{x:[0,10],y:[200,650],pts:'500-15*n',pts2:'600*Math.pow(0.92,n)',ys:50,xs:1},
   st:[
    {q:'A1. Justifier que les croix représentent l’entreprise A.',a:'Les croix partent de 500 au rang 0 et baissent régulièrement de 15 par rang (500, 485, 470…) : c’est l’entreprise A.'},
    {q:'A2. Graphiquement, à partir de quelle année B produit-elle moins de déchets que A ?',a:'Au rang 3, B (≈ 467) est encore au-dessus de A (455) ; au rang 4, B (≈ 430) passe en dessous de A (440) : à partir de <b>2024</b>.'},
    {q:'A3. A atteindra-t-elle son objectif de réduire au moins de moitié ses déchets en 2030 ?',a:'Objectif : 250 t. En 2030 : 500 − 15 × 10 = 350 t > 250 t. Non.'},
    {q:'B1. a. Calculer <i>u</i><sub>1</sub>. b. Justifier que (<i>u<sub>n</sub></i>) est arithmétique.',a:'<i>u</i><sub>1</sub> = 485 : en 2021, A produit 485 t. On retire 15 chaque année : arithmétique de raison −15.'},
    {q:'B1. c. Formule à saisir dans le tableur pour obtenir les termes de (<i>u<sub>n</sub></i>).',a:'Si <i>u</i><sub>0</sub> se trouve dans la cellule C3, on saisit en C4 : <b>=C3-15</b> puis on recopie vers le bas.',tip:'Formule de récurrence d’une suite arithmétique : cellule précédente + raison.'},
    {q:'B1. d. Au bout de combien d’années A atteindra-t-elle son objectif ?',a:'500 − 15<i>n</i> ≤ 250 ⇔ 15<i>n</i> ≥ 250 ⇔ <i>n</i> ≥ 16,7 : au bout de <b>17 ans</b> (2037).'},
    {q:'B2. a. Justifier que <i>v</i><sub><i>n</i>+1</sub> = 0,92 <i>v<sub>n</sub></i>. b. Nature de la suite. c. Expression de <i>v<sub>n</sub></i>.',a:'Baisse de 8 % ⇔ coefficient 0,92. Suite géométrique de raison 0,92, <i>v<sub>n</sub></i> = 600 × 0,92<sup><i>n</i></sup>.'},
    {q:'B2. d. Au bout de combien d’années B aura-t-elle réduit de moitié ses déchets ? (0,92<sup>8</sup> ≈ 0,51 ; 0,92<sup>9</sup> ≈ 0,47)',a:'Il faut 0,92<sup><i>n</i></sup> ≤ 0,5 : 0,92<sup>8</sup> ≈ 0,51 > 0,5 et 0,92<sup>9</sup> ≈ 0,47 ≤ 0,5 : au bout de <b>9 ans</b> (2029).'}
   ]},
  {t:'Exercice 2 – Graines de basilic et d’estragon (4 points)', th:'tableau croisé, probabilités, indépendance',
   en:`<table class="tb"><tr><th></th><th>Basilic</th><th>Estragon</th><th>Total</th></tr><tr><th>Germent</th><td><i>x</i></td><td>100</td><td>250</td></tr><tr><th>Ne germent pas</th><td>450</td><td><i>y</i></td><td>750</td></tr><tr><th>Total</th><td>600</td><td>400</td><td>1 000</td></tr></table><p>B : basilic ; E : estragon ; G : la graine germe.</p>`,
   st:[
    {q:'1. Déterminer <i>x</i> et <i>y</i> et interpréter.',a:'<i>x</i> = 250 − 100 = 150 : 150 graines de basilic germent. <i>y</i> = 400 − 100 = 300 : 300 graines d’estragon ne germent pas.'},
    {q:'2. a. <i>P</i>(B) et <i>P</i>(E). b. Décrire G ∩ E et calculer sa probabilité.',a:'<i>P</i>(B) = 0,6 ; <i>P</i>(E) = 0,4. G ∩ E : « la graine est une graine d’estragon qui germe » ; <i>P</i> = {{100/1 000}} = 0,1.'},
    {q:'2. c. Sachant que la graine a germé, probabilité que ce soit de l’estragon ?',a:'<i>P</i><sub>G</sub>(E) = {{100/250}} = 0,4.'},
    {q:'2. d. Sachant que c’est de l’estragon, probabilité qu’elle germe ?',a:'<i>P</i><sub>E</sub>(G) = {{100/400}} = 0,25.'},
    {q:'2. e. « La germination ne dépend pas du type de graine. » Vrai ?',a:'<i>P</i>(G) = {{250/1 000}} = 0,25 = <i>P</i><sub>E</sub>(G) (et <i>P</i><sub>B</sub>(G) = {{150/600}} = 0,25) : G et E sont indépendants. L’affirmation est <b>vraie</b>.'}
   ]},
  {t:'Exercice 3 – Épidémie (4 points)', th:'lecture graphique, dérivée degré 3, tableau de variation',
   en:`<p>Le nombre de malades à l’instant <i>x</i> (en semaines, 0 ≤ <i>x</i> ≤ 12) est modélisé par une fonction <i>f</i> dont la courbe est donnée ci-dessous. Aide au calcul : 8³ = 512 ; 12 × 8² = 768.</p>`,
   fig:{x:[0,12],y:[0,300],fn:'-x*x*x+12*x*x+4',ys:20,xs:1},
   st:[
    {q:'1. a. Lire <i>f</i>(5) et interpréter. b. Semaine du pic et nombre de malades.',a:'a. <i>f</i>(5) ≈ 180 : 5 semaines après le début, environ 180 malades. b. Pic vers la 8<sup>e</sup> semaine, environ 260 malades.'},
    {q:'2. On admet <i>f</i>(<i>x</i>) = −<i>x</i>³ + 12<i>x</i>² + 4. a. Calculer <i>f</i>(1) et interpréter.',a:'<i>f</i>(1) = −1 + 12 + 4 = 15 : au bout d’une semaine, 15 malades.'},
    {q:'2. b. Vérifier que <i>f</i> ′(<i>x</i>) = 3<i>x</i>(−<i>x</i> + 8).',a:'<i>f</i> ′(<i>x</i>) = −3<i>x</i>² + 24<i>x</i> = 3<i>x</i>(−<i>x</i> + 8) ✔'},
    {q:'2. c. Compléter le tableau de signes et de variations.',a:'<div class="vt">x : 0 … 8 … 12<br>3x : 0 + + +<br>−x + 8 : + + 0 −<br>f ′(x) : 0 + 0 −<br>f : 4 ↗ 260 ↘ 4</div>'},
    {q:'2. d. Valeur exacte du nombre de malades au pic.',a:'<i>f</i>(8) = −512 + 768 + 4 = <b>260</b>.'}
   ]}
 ]},

{id:'2026-antilles-guyane', lieu:'Antilles-Guyane', date:'juin 2026', code:'26-MATGEAG1',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-antilles-guyane-sujet-officiel.pdf',
 themes:['fractions','fonctions affines','droites','vitesse','pourcentages','identités remarquables','formules','arbres pondérés','indépendance','suites'],
 qcm:[
  {q:'{{2/5}} − {{3/10}} =',o:['−{{3/25}}','−{{1/5}}','{{1/10}}','{{1/5}}'],r:2,e:'{{4/10}} − {{3/10}} = {{1/10}}. On met au même dénominateur avant de soustraire.'},
  {q:'Laquelle de ces fonctions est représentée graphiquement par une droite ?',o:['<i>f</i>(<i>x</i>) = {{5/2}}<i>x</i> − 5','<i>g</i>(<i>x</i>) = <i>x</i>³','<i>h</i>(<i>x</i>) = −{{1/x}} + 3','<i>i</i>(<i>x</i>) = 2<i>x</i>² + 3<i>x</i> + 1'],r:0,e:'Seules les fonctions affines <i>x</i> ↦ <i>ax</i> + <i>b</i> ont une droite pour courbe.'},
  {q:'La droite d’équation <i>y</i> = −{{1/2}}<i>x</i> + 1 est :',o:['(d<sub>1</sub>)','(d<sub>2</sub>)','(d<sub>3</sub>)','(d<sub>4</sub>)'],r:3,e:'On cherche la droite qui coupe l’axe des ordonnées en 1 et qui descend (coefficient négatif) de 1 quand on avance de 2.',fig:{x:[-4,4],y:[-3,4],lines:['2*x+1','-2*x+1','0.5*x-1','-0.5*x+1'],labels:['d1','d2','d3','d4']}},
  {q:'Un automobiliste roule à 60 km/h de moyenne pendant 2 h 30 min. La distance parcourue est :',o:['150 km','140 km','130 km','120 km'],r:0,e:'2 h 30 min = 2,5 h ; 60 × 2,5 = 150 km. Attention : 2 h 30 ≠ 2,3 h.'},
  {q:'Un article à 200 € coûtera après une augmentation de 20 % :',o:['200 + 0,2','200 × {{20/100}}','200 × 1,2','100 × 0,20 + 200'],r:2,e:'Hausse de 20 % : on multiplie par 1,2 (= 240 €).'},
  {q:'On développe (2<i>x</i> − 5)². L’expression développée réduite est :',o:['2<i>x</i>² − 10<i>x</i> + 25','4<i>x</i>² − 20<i>x</i> − 25','4<i>x</i>² − 20<i>x</i> + 25','4<i>x</i>² − 25'],r:2,e:'(2<i>x</i>)² − 2 × 2<i>x</i> × 5 + 5² = 4<i>x</i>² − 20<i>x</i> + 25.'},
  {q:'R = {{U²/P}}. Résistance pour U = 20 V et P = 80 W ?',o:['{{1/2}}','2','{{1/5}}','5'],r:3,e:'20² = 400 ; 400 ÷ 80 = 5 Ω.'},
  {q:'A = {{1/8}}, B = {{1/9}}, C = {{1/12}}, D = 0,1. Le plus petit est :',o:['A','B','C','D'],r:2,e:'À numérateur égal (1), la plus petite fraction a le plus grand dénominateur : {{1/12}} ≈ 0,083 < 0,1.'}
 ],
 ex:[
  {t:'Exercice 1 – Clubs artistiques et sportifs (6 points)', th:'arbre pondéré, probabilités conditionnelles, indépendance',
   en:`<p>40 % des élèves inscrits aux clubs ont choisi des activités artistiques ; parmi eux, 20 % ont aussi choisi des activités sportives ; parmi les élèves n’ayant pas choisi d’activités artistiques, 40 % ont choisi des activités sportives. On choisit un élève au hasard. A : « inscrit à une activité artistique » ; S : « inscrit à une activité sportive ».</p>`,
   st:[
    {q:'1. Déterminer <i>P</i><sub>A</sub>(S) et <i>P</i><sub>Ā</sub>(S).',a:'<i>P</i><sub>A</sub>(S) = 0,2 et <i>P</i><sub>Ā</sub>(S) = 0,4 (« parmi … » signale une probabilité conditionnelle).'},
    {q:'2. Compléter l’arbre de probabilités.',a:'<div class="tree-txt">A (0,4) → S (0,2) ; S̄ (0,8)<br>Ā (0,6) → S (0,4) ; S̄ (0,6)</div>',tree:{A:0.4,AB:0.2,nAB:0.4,labels:['A','S']}},
    {q:'3. Calculer <i>P</i>(A ∩ S) et <i>P</i>(Ā ∩ S).',a:'<i>P</i>(A ∩ S) = 0,4 × 0,2 = 0,08 ; <i>P</i>(Ā ∩ S) = 0,6 × 0,4 = 0,24.',tip:'Probabilité d’un chemin = produit des probabilités le long des branches.'},
    {q:'4. On admet <i>P</i>(S) = 0,32. Calculer <i>P</i><sub>S</sub>(A) et interpréter.',a:'<i>P</i><sub>S</sub>(A) = {{0,08/0,32}} = 0,25 : parmi les élèves inscrits à une activité sportive, 25 % sont aussi inscrits à une activité artistique.'},
    {q:'5. A et S sont-ils indépendants ?',a:'<i>P</i>(A) × <i>P</i>(S) = 0,4 × 0,32 = 0,128 ≠ 0,08. Non indépendants.'}
   ]},
  {t:'Exercice 2 – Deux forêts (8 points)', th:'suites arithmétiques et géométriques, seuil, tableur',
   en:`<p><b>Partie A.</b> Au 1<sup>er</sup> janvier 2010, la première forêt comptait 1 200 arbres ; le nombre d’arbres augmente de 100 par an. <i>u<sub>n</sub></i> : nombre d’arbres au 1<sup>er</sup> janvier 2010 + <i>n</i>.</p><p><b>Partie B.</b> La seconde forêt comptait 1 000 arbres au 1<sup>er</sup> janvier 2010 ; le nombre d’arbres augmente de 5 % par an. <i>v<sub>n</sub></i> : nombre d’arbres au 1<sup>er</sup> janvier 2010 + <i>n</i>.</p><table class="tb"><tr><th><i>n</i></th><td>0</td><td>1</td><td>2</td><td>3</td><td>…</td><td>26</td><td>27</td><td>28</td><td>29</td></tr><tr><th><i>u<sub>n</sub></i></th><td>1 200</td><td>1 300</td><td>1 400</td><td>1 500</td><td>…</td><td>3 800</td><td>3 900</td><td>4 000</td><td><b>4 100</b></td></tr><tr><th><i>v<sub>n</sub></i></th><td>1 000</td><td>1 050</td><td>1 103</td><td>1 158</td><td>…</td><td>3 556</td><td>3 733</td><td>3 920</td><td><b>4 116</b></td></tr></table>`,
   st:[
    {q:'A1. Calculer <i>u</i><sub>1</sub> et <i>u</i><sub>2</sub>. Interpréter <i>u</i><sub>2</sub>.',a:'<i>u</i><sub>1</sub> = 1 300 ; <i>u</i><sub>2</sub> = 1 400 : au 1<sup>er</sup> janvier 2012, la première forêt compte 1 400 arbres.'},
    {q:'A2. Exprimer <i>u</i><sub><i>n</i>+1</sub> en fonction de <i>u<sub>n</sub></i>. Nature et raison.',a:'<i>u</i><sub><i>n</i>+1</sub> = <i>u<sub>n</sub></i> + 100 : suite arithmétique de raison <i>r</i> = 100.'},
    {q:'A3. Exprimer <i>u<sub>n</sub></i> en fonction de <i>n</i>.',a:'<i>u<sub>n</sub></i> = 1 200 + 100<i>n</i>.'},
    {q:'A4. À partir de quelle année la forêt comptera-t-elle plus de 2 950 arbres ?',a:'1 200 + 100<i>n</i> > 2 950 ⇔ <i>n</i> > 17,5 ⇔ <i>n</i> ≥ 18 : à partir de <b>2028</b>.'},
    {q:'B1. Nombre d’arbres au 1<sup>er</sup> janvier 2011 ?',a:'1 000 × 1,05 = 1 050 arbres.'},
    {q:'B2. Nature et raison de (<i>v<sub>n</sub></i>).',a:'Hausse de 5 % ⇔ ×1,05 : suite géométrique de raison 1,05.'},
    {q:'B3. Au 1<sup>er</sup> janvier 2030, environ 2 653 arbres. Quel terme a-t-on calculé ? Quel calcul ?',a:'2030 = 2010 + 20 : on a calculé <i>v</i><sub>20</sub> = 1 000 × 1,05<sup>20</sup> ≈ 2 653.'},
    {q:'C. Interpréter les résultats de la dernière colonne.',a:'En 2039 (<i>n</i> = 29), la seconde forêt (4 116 arbres) dépasse pour la première fois la première (4 100) : la croissance exponentielle finit par l’emporter sur la croissance linéaire.'}
   ]}
 ]},

{id:'2026-antilles-guyane-remplacement', lieu:'Antilles-Guyane (remplacement)', date:'septembre 2026', code:'26-MATGEAG3',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-antilles-guyane-remplacement-sujet-officiel.pdf',
 themes:['puissances','coefficient directeur','lecture graphique','identités remarquables','moyenne','fonctions affines','tableau de signes','pourcentages','arbre','suites','second degré'],
 qcm:[
  {q:'Le nombre 3<sup>4</sup> × 3<sup>2</sup> est égal à :',o:['3<sup>8</sup>','3<sup>6</sup>','9<sup>6</sup>','27<sup>5</sup>'],r:1,e:'Même base : on additionne les exposants, 4 + 2 = 6.'},
  {q:'Droite passant par A(1 ; 2) et B(3 ; 6). Son coefficient directeur est :',o:['1','2','3','4'],r:1,e:'{{6 − 2/3 − 1}} = {{4/2}} = 2.'},
  {q:'Graphique du taux de pauvreté en France (%). Années pour lesquelles il valait 14,5 % ?',o:['2012 et 2015','2013 et 2020','2018 et 2021','2018, 2021 et 2023'],r:2,e:'On trace la droite horizontale à 14,5 et on lit les années des points qui sont dessus : 2018 et 2021.',fig:{x:[2012,2023],y:[13.5,16],poly:[[2012,14.2],[2013,14.0],[2014,14.1],[2015,14.2],[2016,14.0],[2017,14.1],[2018,14.5],[2019,14.6],[2020,14.4],[2021,14.5],[2022,14.8],[2023,15.4]],hline:14.5,xs:1,ys:0.5}},
  {q:'La forme développée réduite de (<i>x</i> − 5)² est :',o:['<i>x</i>² − 25','<i>x</i>² + 25','<i>x</i>² − 10<i>x</i> + 25','<i>x</i>² + 10<i>x</i> + 25'],r:2,e:'(<i>a</i> − <i>b</i>)² = <i>a</i>² − 2<i>ab</i> + <i>b</i>².'},
  {q:'Série de notes : 14 ; 11 ; 11 ; 4 ; 10. La moyenne est :',o:['11','10,5','10','8'],r:2,e:'(14 + 11 + 11 + 4 + 10) ÷ 5 = 50 ÷ 5 = 10.'},
  {q:'La fonction affine représentée ci-contre est :',o:['<i>f</i>(<i>x</i>) = −2<i>x</i> + 3','<i>f</i>(<i>x</i>) = −{{2/3}}<i>x</i> + 3','<i>f</i>(<i>x</i>) = {{3/2}}<i>x</i> + 3','<i>f</i>(<i>x</i>) = {{2/3}}<i>x</i> + 3'],r:2,e:'Ordonnée à l’origine 3 ; la droite monte de 3 quand on avance de 2 : <i>m</i> = {{3/2}}.',fig:{x:[-3,3],y:[-2,7],lines:['1.5*x+3']}},
  {q:'Le tableau de signes de <i>f</i>(<i>x</i>) = −10<i>x</i> + 4 est :',o:['+ avant −0,4, − après','− avant −0,4, + après','+ avant 0,4, − après','− avant 0,4, + après'],r:2,e:'−10<i>x</i> + 4 = 0 ⇔ <i>x</i> = 0,4. Coefficient −10 < 0 : positif avant 0,4, négatif après.'},
  {q:'Un prix est passé de 25 € à 20 €. Pourcentage de réduction ?',o:['20 %','25 %','5 %','10 %'],r:0,e:'Baisse de 5 € sur 25 € : {{5/25}} = 0,2 = 20 %. On divise toujours par la valeur de départ.'}
 ],
 ex:[
  {t:'Exercice 1 – Fléchettes (4 points)', th:'arbre pondéré, probabilités',
   en:`<p>On tire à pile ou face (pièce équilibrée) le joueur qui débute la première manche. Lorsque Pierre joue en premier, il gagne la manche 2 fois sur 3 ; lorsqu’il joue en second, il gagne 2 fois sur 5. A : « Pierre joue la manche en premier » ; G : « Pierre gagne la manche ». On s’intéresse à la première manche.</p>`,
   st:[
    {q:'1. Compléter l’arbre.',a:'<div class="tree-txt">A ({{1/2}}) → G ({{2/3}}) ; Ḡ ({{1/3}})<br>Ā ({{1/2}}) → G ({{2/5}}) ; Ḡ ({{3/5}})</div>',tree:{A:0.5,AB:'2/3',nAB:'2/5',labels:['A','G']}},
    {q:'2. Donner <i>P</i><sub>A</sub>(G) et <i>P</i><sub>Ā</sub>(G).',a:'<i>P</i><sub>A</sub>(G) = {{2/3}} ; <i>P</i><sub>Ā</sub>(G) = {{2/5}}.'},
    {q:'3. Calculer <i>P</i>(A ∩ G) et interpréter.',a:'<i>P</i>(A ∩ G) = {{1/2}} × {{2/3}} = {{1/3}} : probabilité que Pierre commence la première manche et la gagne.'}
   ]},
  {t:'Exercice 2 – Population animale (6 points)', th:'suite arithmétique, sens de variation, seuil',
   en:`<p>Une population diminue chaque année de 100 individus. <i>u<sub>n</sub></i> : nombre d’individus au 1<sup>er</sup> mars 2025 + <i>n</i>. Au 1<sup>er</sup> mars 2025, la population compte 2 500 individus.</p>`,
   st:[
    {q:'1. a. Donner <i>u</i><sub>0</sub>. b. Nombre d’individus au 1<sup>er</sup> mars 2026.',a:'<i>u</i><sub>0</sub> = 2 500 ; <i>u</i><sub>1</sub> = 2 400.'},
    {q:'2. a. <i>u</i><sub><i>n</i>+1</sub> en fonction de <i>u<sub>n</sub></i>. b. Nature. c. Terme général.',a:'<i>u</i><sub><i>n</i>+1</sub> = <i>u<sub>n</sub></i> − 100 ; arithmétique de raison −100 ; <i>u<sub>n</sub></i> = 2 500 − 100<i>n</i>.'},
    {q:'3. Sens de variation de (<i>u<sub>n</sub></i>).',a:'La raison −100 est négative : la suite est décroissante.'},
    {q:'4. À partir de quelle année la population sera-t-elle inférieure à 1 250 ?',a:'2 500 − 100<i>n</i> < 1 250 ⇔ <i>n</i> > 12,5 ⇔ <i>n</i> ≥ 13 : à partir du 1<sup>er</sup> mars <b>2038</b>.'}
   ]},
  {t:'Exercice 3 – Projectile (4 points)', th:'développement, image, lecture graphique, équation produit',
   en:`<p>L’altitude d’un projectile (en m) en fonction du temps <i>t</i> (en s) est modélisée par <i>f</i>(<i>t</i>) = (2 − 0,5<i>t</i>)(7<i>t</i> + 1) sur [0 ; +∞[.</p>`,
   fig:{x:[0,4.5],y:[0,16],fn:'(2-0.5*x)*(7*x+1)',hline:12,xs:0.5,ys:2},
   st:[
    {q:'1. a. Vérifier que <i>f</i>(<i>t</i>) = −3,5<i>t</i>² + 13,5<i>t</i> + 2. b. Calculer <i>f</i>(0) et interpréter.',a:'(2 − 0,5<i>t</i>)(7<i>t</i> + 1) = 14<i>t</i> + 2 − 3,5<i>t</i>² − 0,5<i>t</i> = −3,5<i>t</i>² + 13,5<i>t</i> + 2 ✔. <i>f</i>(0) = 2 : le projectile est lancé à 2 m de hauteur.'},
    {q:'2. a. Intervalle de temps où la hauteur est au moins 12 m (lecture graphique).',a:'La courbe est au-dessus de 12 m entre <i>t</i> ≈ 1 et <i>t</i> ≈ 2,9 s : [1 ; 2,9] environ.'},
    {q:'2. b. À quel instant le projectile touchera-t-il le sol ? Justifier.',a:'<i>f</i>(<i>t</i>) = 0 ⇔ 2 − 0,5<i>t</i> = 0 ou 7<i>t</i> + 1 = 0 ⇔ <i>t</i> = 4 ou <i>t</i> = −{{1/7}}. Comme <i>t</i> ≥ 0 : au bout de <b>4 secondes</b>.',tip:'La forme factorisée est la meilleure pour résoudre <i>f</i>(<i>t</i>) = 0 : équation produit nul.'}
   ]}
 ]},

{id:'2026-metropole-remplacement', lieu:'France métropolitaine (remplacement)', date:'septembre 2026', code:'26-MATGEME3',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-metropole-remplacement-sujet-officiel.pdf',
 themes:['médiane','fonctions affines','identités remarquables','pourcentages','fractions','proportionnalité','puissances','formules','fonction exponentielle','suites','tableau croisé','arbre','indépendance'],
 qcm:[
  {q:'Notes : 11 ; 12 ; 15 ; 9 ; 17 ; 9 ; 8. La médiane est :',o:['9','11','81','12'],r:1,e:'Rangées : 8 ; 9 ; 9 ; <b>11</b> ; 12 ; 15 ; 17. Sept valeurs : la médiane est la 4<sup>e</sup>.'},
  {q:'La fonction affine <i>f</i> représentée ci-contre a pour expression :',o:['<i>f</i>(<i>x</i>) = 2<i>x</i> + 6','<i>f</i>(<i>x</i>) = −2<i>x</i> + 6','<i>f</i>(<i>x</i>) = 6<i>x</i> + 2','<i>f</i>(<i>x</i>) = −3<i>x</i> + 6'],r:3,e:'La droite passe par (0 ; 6) et (2 ; 0) : <i>m</i> = {{0 − 6/2 − 0}} = −3.',fig:{x:[-1,3],y:[-2,8],lines:['-3*x+6']}},
  {q:'<i>x</i>² − 9 est le développement de :',o:['(<i>x</i> − 3)²','(<i>x</i> − 3)(<i>x</i> + 3)','9(<i>x</i> − 1)²','(<i>x</i> − 9)(<i>x</i> + 1)'],r:1,e:'<i>a</i>² − <i>b</i>² = (<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>) avec <i>b</i> = 3.'},
  {q:'30 % de 12 est égal à :',o:['3,6','36','4','6'],r:0,e:'10 % de 12 = 1,2 ; × 3 = 3,6.'},
  {q:'A = {{3/7}} ÷ {{4/5}} est égal à :',o:['{{12/35}}','{{15/32}}','{{15/28}}','{{28/15}}'],r:2,e:'Diviser par une fraction, c’est multiplier par son inverse : {{3/7}} × {{5/4}} = {{15/28}}.'},
  {q:'1 mètre ≈ 1,1 yard. 300 mètres représentent environ :',o:['270 yards','303 yards','330 yards','333 yards'],r:2,e:'300 × 1,1 = 330.'},
  {q:'Le nombre 2 × 2<sup>5</sup> est égal à :',o:['4<sup>5</sup>','2<sup>10</sup>','4<sup>10</sup>','2<sup>6</sup>'],r:3,e:'2<sup>1</sup> × 2<sup>5</sup> = 2<sup>6</sup>.'},
  {q:'T<sub>F</sub> = 1,8 T<sub>C</sub> + 32. Pour T<sub>C</sub> = −10 °C, T<sub>F</sub> vaut :',o:['30,2','14','50','−50'],r:1,e:'1,8 × (−10) + 32 = −18 + 32 = 14.'}
 ],
 ex:[
  {t:'Exercice 1 – Bactéries (3 points)', th:'fonction exponentielle x ↦ a<sup>x</sup>',
   en:`<p>Une population de bactéries est modélisée par <i>f</i>(<i>t</i>) = 10 × 1,15<sup><i>t</i></sup> sur [0 ; +∞[, où <i>t</i> est en heures et <i>f</i>(<i>t</i>) en milliers de bactéries.</p>`,
   st:[
    {q:'1. a. Nombre de bactéries au début. b. Au bout d’une heure.',a:'<i>f</i>(0) = 10 × 1 = 10, soit 10 000 bactéries. <i>f</i>(1) = 10 × 1,15 = 11,5, soit 11 500 bactéries.'},
    {q:'2. Sens de variation de <i>f</i>.',a:'<i>f</i>(<i>t</i>) = 10 × <i>a</i><sup><i>t</i></sup> avec <i>a</i> = 1,15 > 1 et 10 > 0 : <i>f</i> est croissante sur [0 ; +∞[.',tip:'x ↦ k × a<sup>x</sup> (k > 0) est croissante si a > 1, décroissante si 0 < a < 1.'},
    {q:'3. <i>f</i>(1,5) ≈ 12,332. Interpréter.',a:'Au bout d’1 h 30 min, il y a environ 12 332 bactéries.'}
   ]},
  {t:'Exercice 2 – Valeur d’un téléphone (5 points)', th:'suite arithmétique, seuil',
   en:`<p>En 2025, Jean achète un téléphone d’une valeur de 1 060 €. Sa valeur diminue de 100 € chaque année. <i>u<sub>n</sub></i> : valeur en 2025 + <i>n</i> ; <i>u</i><sub>0</sub> = 1 060.</p>`,
   st:[
    {q:'1. Calculer <i>u</i><sub>1</sub> et <i>u</i><sub>2</sub>. Interpréter <i>u</i><sub>2</sub>.',a:'<i>u</i><sub>1</sub> = 960 ; <i>u</i><sub>2</sub> = 860 : en 2027, le téléphone vaut 860 €.'},
    {q:'2 et 3. <i>u</i><sub><i>n</i>+1</sub> en fonction de <i>u<sub>n</sub></i> ; nature et raison.',a:'<i>u</i><sub><i>n</i>+1</sub> = <i>u<sub>n</sub></i> − 100 : arithmétique de raison −100.'},
    {q:'4. Exprimer <i>u<sub>n</sub></i> en fonction de <i>n</i>.',a:'<i>u<sub>n</sub></i> = 1 060 − 100<i>n</i>.'},
    {q:'5. À partir de quelle année aura-t-il perdu plus de la moitié de sa valeur ?',a:'Moitié : 530 €. 1 060 − 100<i>n</i> < 530 ⇔ <i>n</i> > 5,3 ⇔ <i>n</i> ≥ 6 : à partir de <b>2031</b>.'}
   ]},
  {t:'Exercice 3 – Qualité de l’eau (6 points)', th:'tableau croisé, arbre, indépendance',
   en:`<p>500 échantillons : 300 proviennent de rivières ; parmi ceux des lacs, 80 sont de qualité « insatisfaisante » ; au total, 280 sont de qualité « satisfaisante ». S : « qualité satisfaisante » ; R : « provient d’une rivière ». Résultats sous forme de fraction.</p>`,
   st:[
    {q:'1. Compléter le tableau.',a:'<table class="tb"><tr><th></th><th>Rivière</th><th>Lac</th><th>Total</th></tr><tr><th>Satisfaisante</th><td>160</td><td>120</td><td>280</td></tr><tr><th>Insatisfaisante</th><td>140</td><td>80</td><td>220</td></tr><tr><th>Total</th><td>300</td><td>200</td><td>500</td></tr></table>'},
    {q:'2. a. <i>P</i>(R). b. Décrire S̄, justifier <i>P</i>(S̄) = {{11/25}}. c. <i>P</i>(S ∩ R̄) et interprétation.',a:'<i>P</i>(R) = {{300/500}} = {{3/5}}. S̄ : « l’échantillon est de qualité insatisfaisante » ; <i>P</i>(S̄) = {{220/500}} = {{11/25}}. <i>P</i>(S ∩ R̄) = {{120/500}} = {{6/25}} : probabilité qu’un échantillon provienne d’un lac et soit satisfaisant.'},
    {q:'3. a. Traduire <i>x</i> (branche R → S̄). b. Vérifier <i>x</i> = {{7/15}}. c. Compléter l’arbre.',a:'<i>x</i> = <i>P</i><sub>R</sub>(S̄) = {{140/300}} = {{7/15}}. Arbre : R ({{3/5}}) → S ({{8/15}}), S̄ ({{7/15}}) ; R̄ ({{2/5}}) → S ({{3/5}}), S̄ ({{2/5}}).'},
    {q:'4. « Rivière » et « insatisfaisante » sont-ils indépendants ?',a:'<i>P</i><sub>R</sub>(S̄) = {{7/15}} ≈ 0,47 ≠ <i>P</i>(S̄) = 0,44 : non indépendants.'}
   ]}
 ]},

{id:'2026-metropole-secours', lieu:'France métropolitaine (secours)', date:'juin 2026', code:'26-MATGEME2',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-metropole-secours-sujet-officiel.pdf',
 themes:['équation produit','fractions','image','identités remarquables','moyenne','probabilités','proportionnalité','droites','tableau croisé','second degré et dérivée','suites et graphique'],
 qcm:[
  {q:'L’équation (2<i>x</i> + 6)(7 − <i>x</i>) = 0 a pour solutions :',o:['3 et 7','3 et −7','−3 et −7','−3 et 7'],r:3,e:'2<i>x</i> + 6 = 0 ⇔ <i>x</i> = −3 ; 7 − <i>x</i> = 0 ⇔ <i>x</i> = 7.'},
  {q:'La moitié du tiers correspond à la fraction :',o:['{{3/2}}','{{1/5}}','{{1/6}}','{{2/3}}'],r:2,e:'« de » = multiplication : {{1/2}} × {{1/3}} = {{1/6}}.'},
  {q:'<i>f</i>(<i>x</i>) = 3<i>x</i>² − 7<i>x</i> + 9. <i>f</i>(2) vaut :',o:['31','7','−11','13'],r:1,e:'3 × 4 − 14 + 9 = 7.'},
  {q:'Quand on développe (3<i>x</i> − 1)², on obtient :',o:['3<i>x</i>² − 6<i>x</i> + 1','9<i>x</i>² + 6<i>x</i> − 1','9<i>x</i>² − 6<i>x</i> + 1','9<i>x</i>² − 1'],r:2,e:'9<i>x</i>² − 2 × 3<i>x</i> × 1 + 1.'},
  {q:'Notes : 8 ; 11 ; 12 ; 9 ; 20. La moyenne est :',o:['12','10','11','13'],r:0,e:'60 ÷ 5 = 12.'},
  {q:'On lance deux fois un dé équilibré à 6 faces. Probabilité d’obtenir deux fois 6 ?',o:['{{1/2}}','{{1/6}}','{{1/12}}','{{1/36}}'],r:3,e:'Lancers indépendants : {{1/6}} × {{1/6}} = {{1/36}}.'},
  {q:'30 g de sucre pour 100 g de chocolat. Quantité de sucre dans 250 g ?',o:['70 g','100 g','75 g','85 g'],r:2,e:'Proportionnalité : 30 × 2,5 = 75 g.'},
  {q:'Un prix est multiplié par 2. Il a augmenté de :',o:['100 %','20 %','200 %','2 %'],r:0,e:'Coefficient 2 = 1 + 1 : hausse de 100 %.'},
  {q:'L’équation réduite de la droite D (ci-contre) est :',o:['<i>y</i> = 2<i>x</i> + 1','<i>y</i> = 2<i>x</i> − 2','<i>y</i> = {{1/2}}<i>x</i> − 2','<i>y</i> = {{1/2}}<i>x</i> + 1'],r:3,e:'Ordonnée à l’origine 1 ; on monte de 1 quand on avance de 2 : <i>m</i> = {{1/2}}.',fig:{x:[-3,4],y:[-1,4],lines:['0.5*x+1']}}
 ],
 ex:[
  {t:'Exercice 1 – Modes de déplacement (3 points)', th:'tableau croisé, probabilités, indépendance',
   en:`<table class="tb"><tr><th></th><th>Garçon</th><th>Fille</th><th>Total</th></tr><tr><th>Marche</th><td>16</td><td>20</td><td>36</td></tr><tr><th>Transport en commun</th><td>41</td><td>45</td><td>86</td></tr><tr><th>Automobile</th><td>21</td><td>25</td><td>46</td></tr><tr><th>Vélo</th><td>18</td><td>8</td><td>26</td></tr><tr><th>Autres</th><td>4</td><td>2</td><td>6</td></tr><tr><th>Total</th><td>100</td><td>100</td><td>200</td></tr></table><p>Fractions non simplifiées acceptées.</p>`,
   st:[
    {q:'1. a. Fille et vélo. b. Transport en commun. c. Transport en commun sachant garçon. d. Garçon et pas en automobile.',a:'a. {{8/200}} ; b. {{86/200}} ; c. <i>P</i><sub>G</sub>(T) = {{41/100}} ; d. {{100 − 21/200}} = {{79/200}}.'},
    {q:'2. « Transport en commun » et « garçon » sont-ils indépendants ?',a:'<i>P</i>(T) = 0,43 et <i>P</i><sub>G</sub>(T) = 0,41 : différents, donc non indépendants.'}
   ]},
  {t:'Exercice 2 – Eau florale (6 points)', th:'recette, coût, bénéfice, dérivée, tableau de signes',
   en:`<p>Chaque litre est vendu 70 €. Coût de production de <i>x</i> litres : <i>C</i>(<i>x</i>) = <i>x</i>² + 20<i>x</i> + 400, <i>x</i> ∈ [0 ; 50]. Bénéfice : <i>B</i>(<i>x</i>) = <i>R</i>(<i>x</i>) − <i>C</i>(<i>x</i>).</p>`,
   st:[
    {q:'1. Coût de production de 10 litres.',a:'<i>C</i>(10) = 100 + 200 + 400 = 700 €.'},
    {q:'2. Exprimer <i>R</i>(<i>x</i>).',a:'<i>R</i>(<i>x</i>) = 70<i>x</i>.'},
    {q:'3. a. Montrer <i>B</i>(<i>x</i>) = −<i>x</i>² + 50<i>x</i> − 400. b. <i>B</i> ′(<i>x</i>). c. Signe de <i>B</i> ′. d. Variations. e. Production pour un bénéfice maximal.',a:'<i>B</i>(<i>x</i>) = 70<i>x</i> − <i>x</i>² − 20<i>x</i> − 400 = −<i>x</i>² + 50<i>x</i> − 400. <i>B</i> ′(<i>x</i>) = −2<i>x</i> + 50, positif sur [0 ; 25], négatif sur [25 ; 50]. <i>B</i> croissante puis décroissante : bénéfice maximal pour <b>25 litres</b> (<i>B</i>(25) = 225 €).'},
    {q:'4. a. Vérifier <i>B</i>(<i>x</i>) = (<i>x</i> − 10)(40 − <i>x</i>). b. Signe. c. Quantités pour un bénéfice positif.',a:'(<i>x</i> − 10)(40 − <i>x</i>) = 40<i>x</i> − <i>x</i>² − 400 + 10<i>x</i> ✔. <i>x</i> − 10 ≥ 0 pour <i>x</i> ≥ 10 ; 40 − <i>x</i> ≥ 0 pour <i>x</i> ≤ 40. Produit positif sur [10 ; 40] : il faut produire <b>entre 10 et 40 litres</b>.'}
   ]},
  {t:'Exercice 3 – Population de deux villes (5 points)', th:'suites géométrique et arithmétique, lecture graphique',
   en:`<p>Ville A : <i>u<sub>n</sub></i> = 3 × 1,07<sup><i>n</i></sup> (millions d’habitants, <i>n</i> années après le 1<sup>er</sup> janvier 2020). Ville B : <i>v<sub>n</sub></i> = 6 + 0,1<i>n</i>.</p>`,
   fig:{x:[0,20],y:[0,10],fn:'3*Math.pow(1.07,x)',lines:['6+0.1*x'],labels:['Ville A','Ville B'],xs:1,ys:1},
   st:[
    {q:'A1. Nombre d’habitants de A au 1<sup>er</sup> janvier 2020.',a:'<i>u</i><sub>0</sub> = 3 millions.'},
    {q:'A2. a. Justifier que (<i>u<sub>n</sub></i>) est croissante. b. Interpréter, taux annuel.',a:'Suite géométrique de raison 1,07 > 1 et de premier terme positif : croissante. La population augmente de 7 % par an.'},
    {q:'A3. Avec le graphique, au bout de combien d’années la population de A double-t-elle ?',a:'On cherche 6 millions sur la courbe A : environ <b>10 ans</b> (3 × 1,07<sup>10</sup> ≈ 5,9).'},
    {q:'B1. <i>v</i><sub>0</sub>, <i>v</i><sub>1</sub> et raison.',a:'<i>v</i><sub>0</sub> = 6 ; <i>v</i><sub>1</sub> = 6,1 ; raison 0,1.'},
    {q:'B2. Habitants de B au 1<sup>er</sup> janvier 2035.',a:'<i>n</i> = 15 : <i>v</i><sub>15</sub> = 6 + 1,5 = 7,5 millions.'},
    {q:'B3. Nombre d’années pour atteindre 7,3 millions.',a:'6 + 0,1<i>n</i> = 7,3 ⇔ <i>n</i> = 13 ans.'},
    {q:'C. En quelle année A dépassera-t-elle B ?',a:'Les courbes se croisent entre <i>n</i> = 13 et <i>n</i> = 14 : A dépasse B en <b>2034</b>.'}
   ]}
 ]},

{id:'2026-polynesie-remplacement', lieu:'Polynésie (remplacement)', date:'septembre 2026', code:'26-MATGEPO3',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-polynesie-remplacement-sujet-officiel.pdf',
 themes:['identités remarquables','fractions','coefficients multiplicateurs','équation produit','évolutions successives','fonctions affines','moyenne pondérée','durées','suites','tableur','tableau croisé','second degré'],
 qcm:[
  {q:'(5<i>x</i> − 2)² est égal à :',o:['5<i>x</i>² − 4','(5<i>x</i> − 2)(5<i>x</i> + 2)','25<i>x</i>² + 4','25<i>x</i>² − 20<i>x</i> + 4'],r:3,e:'25<i>x</i>² − 2 × 5<i>x</i> × 2 + 4.'},
  {q:'{{1/4}} × {{8/5}} − {{1/5}} est égal à :',o:['{{1/4}}','{{7/20}}','{{19/15}}','{{1/5}}'],r:3,e:'{{8/20}} − {{4/20}} = {{4/20}} = {{1/5}}.'},
  {q:'Multiplier une quantité par {{3/4}}, c’est lui appliquer :',o:['une baisse de 25 %','une hausse de 25 %','une baisse de 75 %','une hausse de 75 %'],r:0,e:'{{3/4}} = 0,75 = 1 − 0,25 : baisse de 25 %.'},
  {q:'(2<i>x</i> − 4)(−3<i>x</i> + 3) = 0 a pour ensemble de solutions :',o:['{2 ; −1}','{2 ; 1}','[2 ; −1]','[2 ; 1]'],r:1,e:'<i>x</i> = 2 ou <i>x</i> = 1. Des solutions isolées s’écrivent entre accolades.'},
  {q:'Un prix baisse de 50 % puis augmente de 50 %. Au total, le prix :',o:['n’a pas changé','a augmenté de 5 %','a diminué de 25 %','a augmenté de 25 %'],r:2,e:'0,5 × 1,5 = 0,75 : baisse de 25 %.'},
  {q:'Fonction affine dont la droite passe par A(3 ; −1) et B(1 ; 3). Pour tout réel <i>x</i> :',o:['<i>f</i>(<i>x</i>) = 5<i>x</i> + 2,5','<i>f</i>(<i>x</i>) = −2<i>x</i> + 5','<i>f</i>(<i>x</i>) = −2,5<i>x</i> + 5','<i>f</i>(<i>x</i>) = −0,5<i>x</i> + 5'],r:1,e:'<i>m</i> = {{−1 − 3/3 − 1}} = −2 ; 3 = −2 × 1 + <i>b</i> ⇒ <i>b</i> = 5.',fig:{x:[-1,4],y:[-2,6],lines:['-2*x+5'],dots:[[3,-1,'A'],[1,3,'B']]}},
  {q:'Notes 18 (coef. 1), 11 (coef. 2), 16 (coef. 1). Moyenne coefficientée ?',o:['15','14,5','14','13,5'],r:2,e:'(18 + 22 + 16) ÷ 4 = 56 ÷ 4 = 14.'},
  {q:'6,4 heures correspondent à :',o:['6 h 20 min','640 min','6 h 40 min','6 h 24 min'],r:3,e:'0,4 h = 0,4 × 60 = 24 min.'}
 ],
 ex:[
  {t:'Exercice 1 – Naissances et décès (5 points)', th:'suites géométrique et arithmétique, tableur, comparaison',
   en:`<p>En 2025 : 60 000 naissances et 40 000 décès. Les naissances diminuent de 2 % par an, les décès augmentent de 900 par an. <i>u<sub>n</sub></i> : naissances, <i>v<sub>n</sub></i> : décès l’année 2025 + <i>n</i>.</p><table class="tb"><tr><th></th><th>A</th><th>B</th><th>C</th></tr><tr><th>1</th><td><i>n</i></td><td><i>u<sub>n</sub></i></td><td><i>v<sub>n</sub></i></td></tr><tr><th>2</th><td>0</td><td>60 000</td><td>40 000</td></tr><tr><th>3</th><td>1</td><td>58 800</td><td>40 900</td></tr><tr><th>…</th><td>…</td><td>…</td><td>…</td></tr><tr><th>11</th><td>9</td><td>50 025</td><td>48 100</td></tr><tr><th>12</th><td>10</td><td>49 024</td><td>49 000</td></tr><tr><th>13</th><td>11</td><td>48 044</td><td>49 900</td></tr><tr><th>14</th><td>12</td><td>47 083</td><td>50 800</td></tr></table>`,
   st:[
    {q:'1. Naissances et décès prévus en 2026.',a:'60 000 × 0,98 = 58 800 naissances ; 40 000 + 900 = 40 900 décès.'},
    {q:'2. Justifier <i>u</i><sub><i>n</i>+1</sub> = 0,98<i>u<sub>n</sub></i> ; nature ; expression.',a:'Baisse de 2 % ⇔ ×0,98. Géométrique de raison 0,98 : <i>u<sub>n</sub></i> = 60 000 × 0,98<sup><i>n</i></sup>.'},
    {q:'3. (<i>v<sub>n</sub></i>) arithmétique ? Expression.',a:'On ajoute 900 : arithmétique de raison 900, <i>v<sub>n</sub></i> = 40 000 + 900<i>n</i>.'},
    {q:'4. a. Formule en C3. b. Pourquoi 49 000 en C12 ?',a:'C3 : <b>=C2+900</b>. C12 correspond à <i>n</i> = 10 : 40 000 + 900 × 10 = 49 000.'},
    {q:'5. À partir de quelle année le solde naturel devient-il négatif ?',a:'<i>n</i> = 10 : 49 024 − 49 000 = 24 > 0 ; <i>n</i> = 11 : 48 044 − 49 900 < 0. À partir de <b>2036</b>.'}
   ]},
  {t:'Exercice 2 – Magasin d’ameublement (4 points)', th:'tableau croisé, probabilités conditionnelles',
   en:`<p>1 000 clients, dont 400 ont acheté sur internet. 90 % des acheteurs sur internet sont satisfaits et 20 % des acheteurs en magasin ne sont pas satisfaits. I : « a acheté sur internet » ; S : « est satisfait ».</p>`,
   st:[
    {q:'1. Compléter le tableau.',a:'<table class="tb"><tr><th></th><th>Internet</th><th>Magasin</th><th>Total</th></tr><tr><th>Satisfait</th><td>360</td><td>480</td><td>840</td></tr><tr><th>Non satisfait</th><td>40</td><td>120</td><td>160</td></tr><tr><th>Total</th><td>400</td><td>600</td><td>1 000</td></tr></table>'},
    {q:'2. Probabilité magasin et satisfait.',a:'<i>P</i>(Ī ∩ S) = {{480/1 000}} = 0,48.'},
    {q:'3. Sachant qu’il n’est pas satisfait, probabilité d’achat sur internet.',a:'<i>P</i><sub>S̄</sub>(I) = {{40/160}} = 0,25.'},
    {q:'4. Stratégie si plus de 10 % des clients ne sont pas satisfaits. Mise en place ?',a:'{{160/1 000}} = 16 % > 10 % : oui.'}
   ]},
  {t:'Exercice 3 – Grippe saisonnière (5 points)', th:'lecture graphique, second degré, dérivée',
   en:`<p><i>f</i>(<i>t</i>) = −25<i>t</i>² + 300<i>t</i> + 400 sur [0 ; 10], <i>t</i> en semaines : nombre hebdomadaire de consultations.</p>`,
   fig:{x:[0,10],y:[0,1400],fn:'-25*x*x+300*x+400',hline:1200,xs:1,ys:100},
   st:[
    {q:'A1. Consultations 2 semaines après le début.',a:'<i>f</i>(2) = 900.'},
    {q:'A2. Intervalle de temps où les consultations dépassent 1 200.',a:'Entre 4 et 8 semaines (exactement : ]4 ; 8[).'},
    {q:'A3. Maximum : quand et combien ?',a:'Au bout de 6 semaines, 1 300 consultations.'},
    {q:'B1. <i>f</i>(0) et interprétation.',a:'<i>f</i>(0) = 400 consultations au début de l’épidémie.'},
    {q:'B2–B3. <i>f</i> ′(<i>t</i>) et résolution de <i>f</i> ′(<i>t</i>) = 0.',a:'<i>f</i> ′(<i>t</i>) = −50<i>t</i> + 300 ; <i>f</i> ′(<i>t</i>) = 0 ⇔ <i>t</i> = 6.'},
    {q:'B4. Signe de <i>f</i> ′ et tableau de variation.',a:'<i>f</i> ′ > 0 sur [0 ; 6[, < 0 sur ]6 ; 10]. <div class="vt">t : 0 ↗ 6 ↘ 10 | f : 400 ↗ 1 300 ↘ 900</div>'}
   ]}
 ]},

{id:'2026-nouvelle-caledonie', lieu:'Nouvelle-Calédonie', date:'2026', code:'26-MATGENC1',
 pdf:'https://www.sujetdebac.fr/annales-pdf/2026/mathematiques-non-spe-premiere-2026-nouvelle-caledonie-sujet-officiel.pdf',
 themes:['identités remarquables','pourcentages','fractions','antécédent','comparaison','inéquation','droites','variations','tableau croisé','suites','tableur','second degré et dérivée'],
 qcm:[
  {q:'Pour tout réel <i>x</i>, (3<i>x</i> − 2)² est égal à :',o:['3<i>x</i>² − 12<i>x</i> + 4','9<i>x</i>² − 12<i>x</i> + 4','9<i>x</i>² − 6<i>x</i> + 4','9<i>x</i>² + 4'],r:1,e:'9<i>x</i>² − 2 × 3<i>x</i> × 2 + 4.'},
  {q:'Article à 400 €, augmentation de 25 %. Nouveau prix :',o:['500','425','300','450'],r:0,e:'400 × 1,25 = 500.'},
  {q:'{{2/3}} − {{2/3}} × {{1/2}} est égal à :',o:['0','{{1/2}}','−{{2/3}}','{{1/3}}'],r:3,e:'{{2/3}} × {{1/2}} = {{1/3}} ; {{2/3}} − {{1/3}} = {{1/3}}.'},
  {q:'<i>f</i>(<i>x</i>) = <i>x</i>² + 2<i>x</i> + 5. Un antécédent de 5 par <i>f</i> est :',o:['−1','−0,5','−2','40'],r:2,e:'<i>f</i>(−2) = 4 − 4 + 5 = 5. (0 est aussi un antécédent.)'},
  {q:'X = {{11/16}}, Y = 1,01, Z = ({{3/4}})². Ordre croissant :',o:['X < Y < Z','Z < Y < X','X < Z < Y','Z < X < Y'],r:3,e:'Z = {{9/16}} = 0,5625 ; X = 0,6875 ; Y = 1,01.'},
  {q:'2<i>x</i> > −4. Ensemble des solutions :',o:[']−2 ; +∞[',']−4 ; +∞[','[−2 ; +∞[',']−∞ ; −2['],r:0,e:'On divise par 2 (positif, le sens ne change pas) : <i>x</i> > −2. Inégalité stricte : crochet ouvert.'},
  {q:'La droite (d) ci-contre a pour équation :',o:['<i>y</i> = 3<i>x</i> − 2','<i>y</i> = 3<i>x</i> + 1,5','<i>y</i> = −2<i>x</i> + 3','<i>y</i> = 2<i>x</i> + 3'],r:2,e:'Elle coupe l’axe des ordonnées en 3 et descend de 2 quand on avance de 1.',fig:{x:[-2,2.5],y:[-2,5],lines:['-2*x+3']}},
  {q:'Fonction <i>f</i> sur [−3,5 ; 3] (courbe ci-contre). On peut en déduire que :',o:['<i>f</i> est positive sur [−3,5 ; −3]','<i>f</i> est décroissante sur [−1 ; 1]','<i>f</i> est croissante sur [0 ; 3]','<i>f</i> est croissante sur [−3 ; 3]'],r:1,e:'La courbe atteint un maximum en −1 et un minimum en 1 : elle descend entre les deux.',fig:{x:[-3.5,3],y:[-3,5],fn:'x*x*x-3*x+3'}}
 ],
 ex:[
  {t:'Exercice 1 – Site de revente (4,5 points)', th:'tableau croisé, probabilités conditionnelles',
   en:`<table class="tb"><tr><th></th><th>Vêtements</th><th>Chaussures ou autre</th><th>Total</th></tr><tr><th>Prix &lt; 20 €</th><td>2 100</td><td>1 900</td><td>4 000</td></tr><tr><th>Prix ≥ 20 €</th><td>4 900</td><td><i>x</i></td><td>6 000</td></tr><tr><th>Total</th><td>7 000</td><td>3 000</td><td>10 000</td></tr></table><p>V : « l’article est un vêtement » ; M : « prix strictement inférieur à 20 € ».</p>`,
   st:[
    {q:'1. Valeur de <i>x</i> et interprétation.',a:'<i>x</i> = 6 000 − 4 900 = 1 100 : 1 100 articles (chaussures ou autre) coûtent au moins 20 €.'},
    {q:'2. <i>P</i>(V) et <i>P</i>(M).',a:'<i>P</i>(V) = 0,7 ; <i>P</i>(M) = 0,4.'},
    {q:'3. Vêtement à moins de 20 €.',a:'<i>P</i>(V ∩ M) = {{2 100/10 000}} = 0,21.'},
    {q:'4. Prix < 20 € : probabilité que ce soit un vêtement.',a:'<i>P</i><sub>M</sub>(V) = {{2 100/4 000}} = 0,525.'}
   ]},
  {t:'Exercice 2 – Haies de troènes et de cyprès (5,5 points)', th:'suites arithmétique et géométrique, tableur, comparaison',
   en:`<p>Troènes plantés à 90 cm, +25 cm par an : <i>u<sub>n</sub></i>. Cyprès plantés à 70 cm, +30 % par an : <i>v<sub>n</sub></i>.</p><table class="tb"><tr><th><i>n</i></th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr><tr><th><i>v<sub>n</sub></i></th><td>70</td><td>91</td><td>118,3</td><td>153,79</td><td>199,93</td><td>259,91</td><td>337,88</td><td>439,24</td><td>571,01</td></tr></table>`,
   st:[
    {q:'A1–A3. <i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, nature, expression.',a:'<i>u</i><sub>1</sub> = 115 ; <i>u</i><sub>2</sub> = 140 ; arithmétique de raison 25 ; <i>u<sub>n</sub></i> = 90 + 25<i>n</i>.'},
    {q:'A4. Au bout de combien d’années un troène atteindra 490 cm ?',a:'90 + 25<i>n</i> = 490 ⇔ <i>n</i> = {{400/25}} = 16 ans.'},
    {q:'B1–B3. Justifier <i>v</i><sub><i>n</i>+1</sub> = 1,3<i>v<sub>n</sub></i> ; nature ; expression.',a:'+30 % ⇔ ×1,3 ; géométrique de raison 1,3 ; <i>v<sub>n</sub></i> = 70 × 1,3<sup><i>n</i></sup>.'},
    {q:'B4. Formule en B3 (avec <i>v</i><sub>0</sub> en B2).',a:'<b>=B2*1,3</b> (ou =B2*1.3) puis recopier vers le bas.'},
    {q:'B5. Au bout de combien d’années les cyprès seront plus hauts que les troènes ?',a:'<i>n</i> = 3 : 153,79 < 165 ; <i>n</i> = 4 : 199,93 > 190. Au bout de <b>4 ans</b>.'}
   ]},
  {t:'Exercice 3 – Arbres malades (4 points)', th:'second degré, dérivée, variations',
   en:`<p><i>f</i>(<i>x</i>) = −15<i>x</i>² + 150<i>x</i> + 500 sur [0 ; 12] : nombre d’arbres malades <i>x</i> mois après le début du traitement.</p>`,
   st:[
    {q:'1. <i>f</i>(0) et interprétation.',a:'<i>f</i>(0) = 500 arbres malades au début du traitement.'},
    {q:'2–3. Vérifier <i>f</i> ′(<i>x</i>) = −30<i>x</i> + 150 ; résoudre <i>f</i> ′(<i>x</i>) = 0.',a:'(−15<i>x</i>²)′ = −30<i>x</i> ; (150<i>x</i>)′ = 150 ✔. −30<i>x</i> + 150 = 0 ⇔ <i>x</i> = 5.'},
    {q:'4. Signe de <i>f</i> ′ et tableau de variation.',a:'<div class="vt">x : 0 ↗ 5 ↘ 12 | f : 500 ↗ 875 ↘ 140</div>'},
    {q:'5. Quand le nombre de malades est-il maximal ? Combien ?',a:'Au bout de 5 mois, avec 875 arbres malades.'}
   ]}
 ]}
];
window.BACM_ZERO=[
 {t:'Sujet zéro n°1 (enseignement spécifique)',u:'https://eduscol.education.fr/document/65503/download'},
 {t:'Sujet zéro n°2 (enseignement spécifique)',u:'https://eduscol.education.fr/document/65506/download'},
 {t:'Sujet zéro n°3 (enseignement spécifique)',u:'https://eduscol.education.fr/document/65508/download'}];
