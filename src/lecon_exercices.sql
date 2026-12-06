-- Ajoute les corrections repliables après chaque exercice de la leçon « Ensemble des nombres réels ».
-- Remplace toute la partie « VIII. EXERCICES D'APPLICATION » par la version avec repères.
-- Les corrections restent à relire par un enseignant.

update lecons
set contenu = split_part(contenu, 'VIII. EXERCICES D''APPLICATION', 1) || $b$VIII. EXERCICES D'APPLICATION

Exercice 1 : Classer les nombres suivants dans les ensembles auxquels ils appartiennent :
-4 ; 0 ; 3/5 ; √9 ; √5 ; 2,75.
@@CORRECTION@@
- -4 : entier relatif (Z), rationnel (Q) et réel (R).
- 0 : entier naturel (N), relatif (Z), décimal (D), rationnel (Q) et réel (R).
- 3/5 = 0,6 : décimal (D), rationnel (Q) et réel (R).
- √9 = 3 : entier naturel (N), relatif (Z), décimal (D), rationnel (Q) et réel (R).
- √5 : irrationnel, donc réel (R) mais non rationnel.
- 2,75 = 11/4 : décimal (D), rationnel (Q) et réel (R), mais non entier.
@@FIN@@

Exercice 2 : Calculer :
A = |-8| + |5| - |-3|
B = |-12| - |7| + |-2|
@@CORRECTION@@
A = 8 + 5 − 3 = 10
B = 12 − 7 + 2 = 7
@@FIN@@

Exercice 3 : Écrire en notation scientifique :
1. 650 000
2. 0,000045
3. 7 250 000
@@CORRECTION@@
1. 650 000 = 6,5 × 10⁵
2. 0,000045 = 4,5 × 10⁻⁵
3. 7 250 000 = 7,25 × 10⁶
@@FIN@@

Exercice 4 : Donner l'écriture sous forme d'intervalle :
1. 2 ≤ x ≤ 8
2. -3 < x < 5
3. x ≥ 4
@@CORRECTION@@
1. 2 ≤ x ≤ 8 : [2 ; 8]
2. -3 < x < 5 : ]-3 ; 5[
3. x ≥ 4 : [4 ; +∞[
@@FIN@@
$b$
where titre = 'Ensemble des nombres réels';

-- Vérification
select regexp_split_to_table(contenu, E'\n') as ligne
from lecons
where titre = 'Ensemble des nombres réels'
  and contenu like '%VIII.%';
