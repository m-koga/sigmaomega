# Manuel d’utilisation de SigmaOmega

Simulateur de commande classique

<!-- BEGIN:version -->
**Version 1.148.0** (2027-01-02)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

<!-- BEGIN:langs -->
[日本語](manual.ja.md) | [English](manual.en.md) | [中文（简体）](manual.zh.md) | [한국어](manual.ko.md) | [ไทย](manual.th.md) | Français | [Deutsch](manual.de.md) | [Español](manual.es.md) | [Português](manual.pt.md) | [Русский](manual.ru.md) · PDF: [SigmaOmega-manual.fr.pdf](https://github.com/m-koga/sigmaomega/releases/latest/download/SigmaOmega-manual.fr.pdf)
<!-- END:langs -->

> Ce manuel complète le manuel d’utilisation qu’ouvre le menu **Aide** du simulateur : il ajoute des procédures pas à pas, la lecture des graphiques, l’essentiel de l’automatique, l’emploi du simulateur en cours et des tableaux de référence. Les noms de l’écran sont ceux de l’affichage en français. Le PDF est produit à partir de ce Markdown par `npm run manual`.

## Sommaire

<!-- BEGIN:toc -->
- [1. Introduction](#1-introduction)
  - [1.1 Qu’est-ce que SigmaOmega ?](#11-quest-ce-que-sigmaomega-)
  - [1.2 Comment lire ce manuel](#12-comment-lire-ce-manuel)
  - [1.3 Configuration requise et ouverture du simulateur](#13-configuration-requise-et-ouverture-du-simulateur)
  - [1.4 Comment les noms sont écrits](#14-comment-les-noms-sont-écrits)
- [2. Prise en main rapide](#2-prise-en-main-rapide)
- [3. L’écran](#3-lécran)
  - [3.1 Vue d’ensemble](#31-vue-densemble)
  - [3.2 La barre de menus](#32-la-barre-de-menus)
  - [3.3 Le panneau des réglages](#33-le-panneau-des-réglages)
  - [3.4 Panneaux des graphiques et onglets](#34-panneaux-des-graphiques-et-onglets)
- [4. Configurer le système](#4-configurer-le-système)
  - [4.1 Procédé P(s)](#41-procédé-ps)
  - [4.2 Écrire une fonction de transfert](#42-écrire-une-fonction-de-transfert)
  - [4.3 Correcteur C(s)](#43-correcteur-cs)
  - [4.4 Consigne, perturbation et bruit](#44-consigne-perturbation-et-bruit)
  - [4.5 Saturation et durée de simulation](#45-saturation-et-durée-de-simulation)
  - [4.6 Déplacer les pôles et les zéros](#46-déplacer-les-pôles-et-les-zéros)
- [5. Lire les graphiques](#5-lire-les-graphiques)
  - [5.1 Schéma-bloc](#51-schéma-bloc)
  - [5.2 Réponse temporelle](#52-réponse-temporelle)
  - [5.3 Fonctions de transfert et fonctions de transfert de la boucle](#53-fonctions-de-transfert-et-fonctions-de-transfert-de-la-boucle)
  - [5.4 Pôles et zéros](#54-pôles-et-zéros)
  - [5.5 Critère de Routh–Hurwitz](#55-critère-de-routhhurwitz)
  - [5.6 Erreur statique](#56-erreur-statique)
  - [5.7 Diagramme de Bode](#57-diagramme-de-bode)
  - [5.8 Diagramme de Nyquist](#58-diagramme-de-nyquist)
  - [5.9 Diagramme de Nichols](#59-diagramme-de-nichols)
  - [5.10 Carte des pôles et zéros et lieu des racines](#510-carte-des-pôles-et-zéros-et-lieu-des-racines)
- [6. Manipuler les graphiques](#6-manipuler-les-graphiques)
  - [6.1 Zoomer et déplacer](#61-zoomer-et-déplacer)
  - [6.2 Disposition et taille](#62-disposition-et-taille)
  - [6.3 Enregistrer les données et les images](#63-enregistrer-les-données-et-les-images)
- [7. Aides à la conception](#7-aides-à-la-conception)
  - [7.1 Cahier des charges](#71-cahier-des-charges)
  - [7.2 Règles de réglage automatique](#72-règles-de-réglage-automatique)
  - [7.3 Conception de correcteurs à avance et retard de phase](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)
  - [7.4 Anticipation et commande en cascade](#74-anticipation-et-commande-en-cascade)
  - [7.5 Balayage de paramètre](#75-balayage-de-paramètre)
  - [7.6 Comparer des réponses](#76-comparer-des-réponses)
- [8. Exercices et exercices de conception](#8-exercices-et-exercices-de-conception)
  - [8.1 Exercice d’estimation](#81-exercice-destimation)
  - [8.2 Exercices autocorrigés](#82-exercices-autocorrigés)
  - [8.3 Exercices de conception](#83-exercices-de-conception)
- [9. Enregistrer et partager](#9-enregistrer-et-partager)
  - [9.1 Enregistrer un scénario](#91-enregistrer-un-scénario)
  - [9.2 Distribuer en cours](#92-distribuer-en-cours)
- [10. Faire les exercices](#10-faire-les-exercices)
  - [10.1 Exercice 1 : correcteur PID d’un procédé du troisième ordre](#101-exercice-1--correcteur-pid-dun-procédé-du-troisième-ordre)
  - [10.2 Exercice 2 : correcteur PI d’un procédé à retard pur](#102-exercice-2--correcteur-pi-dun-procédé-à-retard-pur)
  - [10.3 Exercice 3 : pondération de consigne (PID à deux degrés de liberté)](#103-exercice-3--pondération-de-consigne-pid-à-deux-degrés-de-liberté)
  - [10.4 Exercice 4 : stabiliser un procédé instable](#104-exercice-4--stabiliser-un-procédé-instable)
  - [10.5 Exercice 5 : un procédé à déphasage non minimal et la limite de rapidité](#105-exercice-5--un-procédé-à-déphasage-non-minimal-et-la-limite-de-rapidité)
  - [10.6 Exercice 6 : asservissement en angle d’un moteur à courant continu](#106-exercice-6--asservissement-en-angle-dun-moteur-à-courant-continu)
  - [10.7 Exercice 7 : stabiliser une lévitation magnétique](#107-exercice-7--stabiliser-une-lévitation-magnétique)
  - [10.8 Exercice 8 : stabiliser un pendule inversé](#108-exercice-8--stabiliser-un-pendule-inversé)
  - [10.9 Exercice 9 : régulation de niveau de deux réservoirs](#109-exercice-9--régulation-de-niveau-de-deux-réservoirs)
- [11. L’essentiel de l’automatique et le simulateur](#11-lessentiel-de-lautomatique-et-le-simulateur)
  - [11.1 Fonctions de transfert, pôles et stabilité](#111-fonctions-de-transfert-pôles-et-stabilité)
  - [11.2 Indicateurs du régime transitoire et systèmes du second ordre](#112-indicateurs-du-régime-transitoire-et-systèmes-du-second-ordre)
  - [11.3 Erreur statique](#113-erreur-statique)
  - [11.4 Réponse fréquentielle et diagramme de Bode](#114-réponse-fréquentielle-et-diagramme-de-bode)
  - [11.5 Marges de stabilité et sensibilité](#115-marges-de-stabilité-et-sensibilité)
  - [11.6 Le critère de stabilité de Nyquist](#116-le-critère-de-stabilité-de-nyquist)
  - [11.7 Le lieu des racines](#117-le-lieu-des-racines)
  - [11.8 Systèmes à minimum de phase et relation gain-phase de Bode](#118-systèmes-à-minimum-de-phase-et-relation-gain-phase-de-bode)
  - [11.9 Exemples résolus à la main et vérifiés dans le simulateur](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur)
- [12. Utiliser le simulateur en cours](#12-utiliser-le-simulateur-en-cours)
  - [12.1 En cours magistral](#121-en-cours-magistral)
  - [12.2 Donner des exercices et des travaux](#122-donner-des-exercices-et-des-travaux)
  - [12.3 Un plan de cours](#123-un-plan-de-cours)
- [13. Langue, téléphones, clavier et données](#13-langue-téléphones-clavier-et-données)
- [14. Précision numérique](#14-précision-numérique)
- [15. Rapidité](#15-rapidité)
- [16. Dépannage](#16-dépannage)
- [17. Référence des fonctions](#17-référence-des-fonctions)
  - [17.1 L’écran et l’en-tête](#171-lécran-et-len-tête)
  - [17.2 Menu « Fichier »](#172-menu--fichier-)
  - [17.3 Menu « Graphiques »](#173-menu--graphiques-)
  - [17.4 Menu « Système »](#174-menu--système-)
  - [17.5 Menu « Analyse et conception »](#175-menu--analyse-et-conception-)
  - [17.6 Menu « Exercices »](#176-menu--exercices-)
  - [17.7 Menu « Affichage »](#177-menu--affichage-)
  - [17.8 Travailler dans les panneaux de graphiques](#178-travailler-dans-les-panneaux-de-graphiques)
  - [17.9 Trouver une fonction d’après ce que l’on veut faire](#179-trouver-une-fonction-daprès-ce-que-lon-veut-faire)
- [Annexe A. Procédés](#annexe-a-procédés)
- [Annexe B. Signaux de consigne](#annexe-b-signaux-de-consigne)
- [Annexe C. Cahier des charges](#annexe-c-cahier-des-charges)
- [Annexe D. Glossaire](#annexe-d-glossaire)
- [Annexe E. Comparaison avec d’autres outils](#annexe-e-comparaison-avec-dautres-outils)
- [Annexe F. Références](#annexe-f-références)
<!-- END:toc -->

## 1. Introduction

### 1.1 Qu’est-ce que SigmaOmega ?

**SigmaOmega** (simulateur de commande classique) permet d’analyser et de concevoir des systèmes asservis dans le navigateur. Choisissez un procédé et un correcteur et changez leurs valeurs : la réponse temporelle, les diagrammes de Bode, de Nyquist et de Nichols et la carte des pôles et zéros sont redessinés aussitôt. Tout le calcul se fait dans le navigateur ; le simulateur n’envoie ni réglages ni résultats nulle part (ce que la page charge depuis Internet est indiqué au chapitre [13](#13-langue-téléphones-clavier-et-données)).

Le nom vient de la variable complexe de la transformée de Laplace, $s=\sigma+j\omega$. La partie réelle σ d’un pôle fixe la vitesse à laquelle la réponse s’amortit (ou croît), et la réponse fréquentielle se lit sur l’axe imaginaire, $s=j\omega$. Le simulateur montre ensemble tout le plan *s* et ces deux points de vue.

Il simule une boucle unique : la consigne *r* entre dans le correcteur *C*(*s*), dont la sortie (la commande) *u* attaque le procédé *P*(*s*) de sortie *y*. On peut ajouter une perturbation *d* à l’entrée du procédé et un bruit *n* à la sortie mesurée.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* est la fonction de transfert en boucle ouverte, *S* la fonction de sensibilité et *T* la fonction de sensibilité complémentaire. La fonction de transfert de la consigne à la sortie est *G*<sub>yr</sub> = *T* (avec pondération de la consigne, $C_r P/(1+L)$), et celle de la perturbation à la sortie *G*<sub>yd</sub> = *P*/(1+*L*).

![Le système asservi](fig/loop.fr.svg)

<a id="fig-loop"></a>**Figure 1.1** Le système asservi du simulateur. Le correcteur calcule la commande *u* à partir de l’écart *e* = *r* − *y* (mesuré) ; une perturbation *d* s’ajoute à l’entrée du procédé et un bruit *n* à la mesure.

L’automatique elle-même s’apprend dans des manuels comme [1]–[4] (les références sont à l’annexe [F](#annexe-f-références)). Ce qui distingue SigmaOmega d’autres outils comme MATLAB et Python, et quand utiliser lequel, est expliqué à l’annexe [E](#annexe-e-comparaison-avec-dautres-outils).

### 1.2 Comment lire ce manuel

| Si vous voulez | Lisez |
|---|---|
| L’essayer d’abord | Chapitre [2](#2-prise-en-main-rapide), Prise en main rapide |
| Savoir où se trouvent les choses à l’écran | Chapitres [3](#3-lécran) et [6](#6-manipuler-les-graphiques) |
| Régler le procédé, le correcteur et la consigne | Chapitre [4](#4-configurer-le-système), annexes [A](#annexe-a-procédés) et [B](#annexe-b-signaux-de-consigne) |
| Comprendre les graphiques et les tableaux | Chapitres [5](#5-lire-les-graphiques) et [11](#11-lessentiel-de-lautomatique-et-le-simulateur) |
| Concevoir un correcteur | Chapitres [7](#7-aides-à-la-conception) et [10](#10-faire-les-exercices) |
| Faire les exercices (étudiants) | Chapitres [8](#8-exercices-et-exercices-de-conception) et [10](#10-faire-les-exercices) |
| L’utiliser en cours (enseignants) | Chapitres [9](#9-enregistrer-et-partager) et [12](#12-utiliser-le-simulateur-en-cours) |
| Connaître sa précision et sa rapidité | Chapitres [14](#14-précision-numérique) et [15](#15-rapidité) |
| Corriger quelque chose qui ne marche pas | Chapitre [16](#16-dépannage) |
| Voir toutes les fonctions dans une liste, ou trouver une fonction à partir de ce que vous voulez faire | Chapitre [17](#17-référence-des-fonctions) |

Termes : un **panneau** est le cadre d’un graphique ou d’un tableau, une **carte** un groupe de champs du panneau des réglages, un **onglet** change ce qu’affiche la zone sous un panneau, et un **scénario** l’ensemble des réglages enregistré sous un nom.

### 1.3 Configuration requise et ouverture du simulateur

- **Navigateur** : un Chrome, Edge, Firefox ou Safari récent (ordinateur, tablette ou smartphone). Rien à installer.
- **En ligne** : ouvrez <https://m-koga.github.io/sigmaomega/>. Sur téléphone et sur ordinateur, on peut l’installer comme une application (ajout à l’écran d’accueil, ou « Installer » dans le menu du navigateur). En cours, vous pouvez aussi l’ouvrir depuis un lien partagé par l’enseignant.
- **Téléchargement** : enregistrez `index.html` depuis une [version publiée sur GitHub](https://github.com/m-koga/sigmaomega/releases) et ouvrez-le dans le navigateur. Tout le simulateur tient dans ce fichier. Pour afficher les formules, il charge MathJax depuis Internet la première fois (le calcul et les graphiques fonctionnent sans).

### 1.4 Comment les noms sont écrits

Ce manuel écrit les éléments de menu sous la forme **Menu › Élément** : **Système › Procédé P(s)** signifie ouvrir le menu **Système** de la barre de menus et choisir **Procédé P(s)**. Les touches sont notées <span class="kbd">Enter</span>.

## 2. Prise en main rapide

La figure [2.1](#fig-overview) montre l’écran à l’ouverture : le panneau des réglages à gauche et les panneaux des graphiques à droite.

![L’écran à l’ouverture](img/overview.fr.webp)

<a id="fig-overview"></a>**Figure 2.1** L’écran à l’ouverture : la carte du procédé dans le panneau des réglages à gauche ; le schéma-bloc, la réponse temporelle et les fonctions de transfert à droite. Numéros : ① barre de menus, ② panneau des réglages (la carte choisie), ③ schéma-bloc, ④ réponse temporelle, ⑤ fonctions de transfert, ⑥ version (ouvre l’historique des versions), ⑦ langue.

Partez de l’écran tel qu’il s’ouvre, avec les panneaux **Schéma-bloc**, **Réponse temporelle** et **Fonctions de transfert P(s), C(s)** (chapitre [3](#3-lécran)). Si d’autres graphiques sont affichés ou si ceux-ci sont masqués, appuyez sur **Affichage › Réinitialiser la disposition** (les réglages sont conservés) ; pour repartir aussi des réglages initiaux, appuyez sur **Fichier › Comparer et réinitialiser › Valeurs par défaut**.

Suivez ces étapes pour voir ce que fait un correcteur PID.

1. Dans **Système › Procédé P(s)**, choisissez **Troisième ordre (constantes de temps égales)** : *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. Dans **Système › Correcteur C(s)**, choisissez **Correcteur PID**.
3. Déplacez le curseur de *K*<sub>P</sub>. La réponse indicielle et les indicateurs sous le graphique (temps de montée, dépassement, temps de réponse, erreur statique) suivent pendant que vous faites glisser.
4. Mettez *K*<sub>I</sub> à 0 : une erreur statique subsiste ; tout *K*<sub>I</sub> > 0 la supprime (section [11.3](#113-erreur-statique)).
5. Choisissez **Graphiques › Diagramme de Bode**. L’onglet **Marges de stabilité** en dessous affiche les marges de gain et de phase. Augmentez *K*<sub>P</sub> : la marge de phase diminue et le dépassement augmente.
6. Choisissez **Graphiques › Carte des pôles et zéros**. Les pôles en boucle fermée (●) et le lieu des racines (violet) sont tracés. Cliquer sur un point du lieu applique son gain au correcteur.
7. Dans **Analyse et conception › Cahier des charges**, entrez des limites pour le dépassement et le temps de réponse et choisissez **Afficher le cahier des charges sur les graphiques**. Les indicateurs reçoivent ✓ ou ✗.
8. Appuyez sur **Fichier › Comparer et réinitialiser › Garder la réponse actuelle** avant de changer une valeur : la réponse précédente reste en gris pour comparer.
9. Dans **Analyse et conception › Réglage automatique (règles de réglage)**, choisissez une règle et appuyez sur **Appliquer au correcteur** pour voir la réponse avec les gains de la règle.
10. Enregistrez un réglage qui vous plaît comme scénario avec **Fichier › Enregistrer et charger** (chapitre [9](#9-enregistrer-et-partager)).

Des exemples détaillés sont au chapitre [10](#10-faire-les-exercices), **Faire les exercices**.

## 3. L’écran

### 3.1 Vue d’ensemble

De haut en bas : l’**en-tête** (titre, langue, numéro de version), la **barre de menus**, et en dessous le **panneau des réglages** (à gauche) à côté des **panneaux des graphiques** (à droite). Le numéro de version en haut à droite ouvre l’historique des versions.

### 3.2 La barre de menus

Le tableau [3.1](#tab-menus-menu-bar) liste les menus de la barre de menus.

| Menu | Rôle |
|---|---|
| Fichier | Cartes **Enregistrer et charger** et **Comparer et réinitialiser** |
| Graphiques | Affiche ou masque les panneaux (plusieurs à la fois ; **Tous** affiche tous les panneaux de la liste) |
| Système | Cartes du procédé, du correcteur, de la consigne, de la perturbation et du bruit, et de la saturation de l’actionneur |
| Analyse et conception | Cartes **Cahier des charges**, **Réglage automatique (règles de réglage)**, **Conception de correcteurs à avance et retard de phase**, **Anticipation et commande en cascade**, **Balayage de paramètre** ; en dessous, les panneaux **Critère de Routh–Hurwitz** et **Erreur statique** sont affichés ou masqués |
| Exercices | Toutes les sortes d’**Exercice d’estimation** (deux sortes), d’**Exercices autocorrigés** (13 sortes) et d’**Exercices de conception** (sept sortes), regroupées en six thèmes dans l’ordre d’apprentissage (de 1. Fonctions de transfert et schémas fonctionnels à 6. Conception du correcteur) ; en choisir une affiche sa carte |
| Affichage | **Disposition** : disposition des panneaux (chapitre [6](#6-manipuler-les-graphiques)) ; **Indicateurs** : indicateurs sous forme de cartes ou de tableau |
| Aide | Le manuel d’utilisation dans l’application (le champ en haut à gauche y cherche : chaque endroit est marqué et listé, Entrée passe au suivant) |

<a id="tab-menus-menu-bar"></a>**Tableau 3.1** Les menus de la barre de menus

### 3.3 Le panneau des réglages

- Le panneau des réglages montre une seule carte à la fois, celle choisie dans un menu ; ce menu est souligné en rouge.
- Faites glisser le bord droit du panneau pour changer sa largeur (jusqu’à la fenêtre moins la place des graphiques), élargissez-le à la moitié de la fenêtre avec **⇔** (de nouveau : largeur par défaut), et utilisez **≪** pour le replier en une bande étroite.
- Changez une valeur avec son curseur ou saisissez-la dans le champ à côté. Dans le champ, <span class="kbd">Enter</span> accepte aussi des valeurs hors de la plage du curseur.

### 3.4 Panneaux des graphiques et onglets

- Choisissez les panneaux dans **Graphiques**. Le **×** à droite d’un titre masque aussi un panneau (le dernier reste).
- Sous la réponse temporelle, le diagramme de Bode, le diagramme de Nyquist et la carte des pôles et zéros, des **onglets** affichent des détails (indicateurs de réponse, marges de stabilité, entrée sinusoïdale, règles du lieu, etc.). Le chapitre [5](#5-lire-les-graphiques) les décrit.
- La poignée en bas d’un panneau change sa hauteur ; celle d’une zone d’onglets l’agrandit, la réduit ou la masque.

## 4. Configurer le système

Le plus simple pour ouvrir une carte du menu **Système** est le schéma-bloc : un clic sur un bloc ou un signal, *P*(*s*), *C*(*s*), *r*, *d*, *n*, saturation, ouvre sa carte (figure [4.1](#fig-diag-links)). C’est plus clair que de chercher la carte dans le menu, car le schéma montre où chaque élément agit dans la boucle. La perturbation *d*, le bruit de mesure *n* et la saturation ne sont dessinés que lorsqu’ils sont activés ; tant qu’ils ne le sont pas, ouvrez **Système › Perturbation d**, **Système › Bruit de mesure n** ou **Système › Saturation de l’actionneur** depuis le menu et activez-les là. On peut aussi atteindre un bloc avec <span class="kbd">Tab</span> et l’ouvrir avec <span class="kbd">Enter</span>.

![Schéma-bloc](img/diag-links.fr.webp)

<a id="fig-diag-links"></a>**Figure 4.1** Le schéma-bloc avec la perturbation, le bruit et la saturation activés. Un clic sur une partie numérotée ouvre sa carte. Numéros : ① *r* → **Système › Consigne r(t)**, ② *C*(*s*) → **Système › Correcteur C(s)**, ③ saturation → **Système › Saturation de l’actionneur**, ④ *d* → **Système › Perturbation d**, ⑤ *P*(*s*) → **Système › Procédé P(s)**, ⑥ *n* → **Système › Bruit de mesure n**.

### 4.1 Procédé P(s)

Choisissez le procédé dans **Système › Procédé P(s)**. L’annexe [A](#annexe-a-procédés) liste les procédés avec leurs fonctions de transfert et leurs paramètres.

- **Procédés de base** : premier ordre, second ordre, troisième ordre (constantes de temps égales), premier ordre avec retard pur, intégrateur avec premier ordre, premier ordre instable.
- **Modèles physiques** : le groupe **Modèles physiques** en bas du menu contient la masse–ressort–amortisseur, le circuit RLC, le moteur à courant continu (vitesse), le moteur à courant continu (angle), deux réservoirs d’eau en série, le pendule inversé sur chariot (angle), la lévitation magnétique (hauteur de la bille) et le déphasage non minimal (réponse inverse). Leurs paramètres sont des grandeurs physiques (masse, résistance, moment d’inertie, …) ; la carte montre une figure du modèle (l’entrée *u* et la sortie *y* aux couleurs de leurs courbes), ses équations, la fonction de transfert obtenue par la transformée de Laplace en fonction des paramètres physiques, et ce qu’elle signifie (gain, ω<sub>n</sub> et ζ, ou constantes de temps) (figure [4.2](#fig-plant-card)).
- **Saisir une fonction de transfert** : tapez le numérateur et le dénominateur (section [4.2](#42-écrire-une-fonction-de-transfert)), avec un retard pur *L* si besoin.

![La carte du pendule inversé](img/plant-card.fr.webp)

<a id="fig-plant-card"></a>**Figure 4.2** La carte du modèle physique « Pendule inversé sur chariot (angle) » : la figure, les équations et la fonction de transfert, et les curseurs des paramètres physiques. Numéros : ① choix du procédé, ② description du modèle, ③ figure du modèle (entrée u, sortie y), ④ fonction de transfert tirée des équations, ⑤ curseurs des paramètres physiques.

Le panneau des fonctions de transfert montre *P*(*s*) à la fois en fonction de ses paramètres et avec leurs valeurs.

### 4.2 Écrire une fonction de transfert

Écrivez un polynôme en *s*, ou ses coefficients par puissances décroissantes (tableau [4.1](#tab-how-write-transfer-function)).

| Forme | Exemple | Signification |
|---|---|---|
| Polynôme | `2*s + 1`, `2s+1` | 2*s* + 1 (`*` peut être omis) |
| Produits et puissances | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Coefficients (décroissants) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Décimales et exposants | `1e-3 s + 1` | 0.001*s* + 1 |

<a id="tab-how-write-transfer-function"></a>**Tableau 4.1** Comment écrire une fonction de transfert

- Le dénominateur d’un procédé est de degré 10 au plus, et le numérateur de degré inférieur (strictement propre). Un correcteur doit seulement être propre (degré du numérateur pas supérieur à celui du dénominateur).
- Pendant la saisie, les pôles, les zéros, le gain statique et la stabilité sont affichés, et une erreur est expliquée.
- Une dérivée idéale *K*<sub>D</sub>*s* ne peut pas être saisie : ajoutez-lui un filtre et écrivez le numérateur et le dénominateur, par exemple `0.5s/(0.05s+1)`.

### 4.3 Correcteur C(s)

Choisissez le correcteur dans **Système › Correcteur C(s)**. Le tableau [4.2](#tab-transfer-functions-controllers) donne les fonctions de transfert.

| Correcteur | Fonction de transfert *C*(*s*) | Paramètres |
|---|---|---|
| Correcteur P | $K_P$ | *K*<sub>P</sub> |
| Correcteur PI | $K_P+\dfrac{K_I}{s}$ | *K*<sub>P</sub>, *K*<sub>I</sub> |
| Correcteur PD | $K_P+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>D</sub>, coefficient de filtre *N* |
| Correcteur PID | $K_P+\dfrac{K_I}{s}+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>I</sub>, *K*<sub>D</sub>, *N* |
| Correcteur à avance de phase | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\ (\alpha<1)$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α |
| Correcteur à retard de phase | $K_c\dfrac{T_2 s+1}{\beta T_2 s+1}\ (\beta>1)$ | *K*<sub>c</sub>, *T*<sub>2</sub>, β |
| Correcteur à avance-retard de phase | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\cdot\dfrac{T_2 s+1}{\beta T_2 s+1}$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α, *T*<sub>2</sub>, β |
| Saisir une fonction de transfert | numérateur / dénominateur (propre) | peut être converti depuis les réglages PID actuels |

<a id="tab-transfer-functions-controllers"></a>**Tableau 4.2** Les fonctions de transfert des correcteurs

Les correcteurs de type PID offrent aussi :

- **PI-D** (dérivée sur la mesure) : le terme D n’agit que sur *y*, donc un échelon de consigne ne donne pas de « coup » sur la commande.
- **PID à deux degrés de liberté** : pondérations de consigne *b* (proportionnelle) et *c* (dérivée), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. Le schéma-bloc prend la forme $u=C_r(s)r-C(s)y$. Les pondérations ne changent que la réponse à la consigne, pas la rétroaction (marges de stabilité, réponse à la perturbation) (section [10.3](#103-exercice-3--pondération-de-consigne-pid-à-deux-degrés-de-liberté)) [5], [36].
- **Anti-emballement** : l’intégrateur s’arrête tant que la commande est saturée (intégration conditionnelle).

### 4.4 Consigne, perturbation et bruit

- **Consigne** : échelon, rampe, parabole, trapèze, impulsion rectangulaire (unique), signal carré, sinusoïde ou impulsion, avec son instant de départ, son amplitude, sa période, etc. (formules à l’annexe [B](#annexe-b-signaux-de-consigne)).
- **Perturbation** : une perturbation en échelon *d* à l’entrée du procédé à partir d’un instant donné. Les indicateurs comprennent alors l’écart maximal qu’elle provoque et le temps de rétablissement.
- **Bruit de mesure** : un bruit blanc d’écart type σ<sub>n</sub> ajouté à la sortie mesurée. Les mêmes réglages donnent toujours le même bruit, de sorte que toute une classe voit le même résultat.

### 4.5 Saturation et durée de simulation

- **Saturation** : limite la commande à \|*u*\| ≤ *u*<sub>max</sub> ; le schéma-bloc reçoit un bloc de saturation. Comparez la réponse avec et sans anti-emballement [5].
- **Durée de simulation** : de 0.01 à 10000 s, dans l’onglet **Durée de simulation** sous la réponse temporelle. La réponse est enregistrée en 4000 points (chapitre [14](#14-précision-numérique)).

### 4.6 Déplacer les pôles et les zéros

Dans la **Carte des pôles et zéros**, faites glisser un pôle (×) ou un zéro (○) du procédé ; une paire complexe se déplace ensemble. Le procédé devient **Saisir une fonction de transfert** avec les nouveaux facteurs (le gain en *s* = 0 est conservé), et tous les graphiques suivent. On voit ainsi comment la position d’un pôle change la réponse.

## 5. Lire les graphiques

Il y a 11 panneaux. Ce chapitre décrit chaque panneau et les onglets en dessous, avec des captures d’écran.

> **Astuce** : observez une même modification dans plusieurs graphiques à la fois. Quand on augmente *K*<sub>P</sub>, par exemple, le dépassement de la réponse temporelle, la marge de phase du diagramme de Bode, la distance du diagramme de Nyquist à −1 et la position des pôles en boucle fermée sur la carte des pôles et zéros changent ensemble. Affichez 2 à 4 panneaux côte à côte avec **Graphiques** et essayez.

### 5.1 Schéma-bloc

La structure de la boucle actuelle (les signaux sont nommés à la figure [1.1](#fig-loop)) ; la saturation, la perturbation et le bruit ne sont dessinés que s’ils sont utilisés. En haut à droite, basculez entre **Système bouclé** (par défaut) et **Procédé seul**. Avec le procédé seul, la réponse temporelle montre la réponse de *P*(*s*) à l’entrée réglée comme consigne (*u* → *P*(*s*) → *y*), avec les indicateurs de cette réponse. Le schéma-bloc peut être agrandi, déplacé et enregistré en PNG.

### 5.2 Réponse temporelle

Trace *r*, *y* et *u*, avec les indicateurs de réponse sous le graphique. Le tableau [5.1](#tab-response-metrics) et la figure [5.1](#fig-step-metrics) les définissent.

| Indicateur | Définition |
|---|---|
| Temps de montée | temps que met *y* pour passer de 10 % à 90 % de sa valeur finale |
| Dépassement | plus grand excès au-dessus de la valeur finale (en % de la valeur finale) |
| Temps de réponse | premier instant après lequel *y* reste à ±2 % de sa valeur finale |
| Erreur statique | *r* − *y* à la fin de la simulation |
| Écart et rétablissement après perturbation | plus grand écart de *y* après la perturbation et temps qu’il faut pour revenir |
| Rapport d’amplitudes et déphasage | de *y* en régime permanent pour une consigne sinusoïdale |

<a id="tab-response-metrics"></a>**Tableau 5.1** Indicateurs de réponse

![Définitions des indicateurs de réponse](fig/step-metrics.fr.svg)

<a id="fig-step-metrics"></a>**Figure 5.1** Les indicateurs sur la réponse indicielle d’un système du second ordre (ζ = 0.4, ω<sub>n</sub> = 1 rad/s) : temps de montée *t*<sub>r</sub>, dépassement *M*<sub>p</sub> avec l’instant du pic *t*<sub>p</sub>, la bande de ±2 % et le temps de réponse *t*<sub>s</sub>.

![La réponse temporelle et ses indicateurs](img/time-metrics.fr.webp)

<a id="fig-time-metrics"></a>**Figure 5.2** Les réglages de l’exercice 1 (troisième ordre, PID : *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4, *K*<sub>D</sub> = 0.5). En haut : sortie *y* et consigne *r* ; en bas : commande *u*. La ligne rouge en tirets est la limite de dépassement de 12 %, les lignes vertes en pointillés la bande de réponse. Le temps de réponse de 8.44 s reçoit ✓. Numéros : ① sortie y, ② limite de dépassement (cahier des charges), ③ commande u, ④ onglets sous le graphique, ⑤ valeur et vérification du temps de réponse.

Quand la réponse diverge, aucun indicateur n’est affiché et le panneau l’indique. Les onglets sous le graphique :

- **Indicateurs de réponse** : les valeurs du tableau [5.1](#tab-response-metrics), avec ✓ ou ✗ quand un cahier des charges est utilisé.
- **Approximation du second ordre** : dépassement, instant du pic, temps de réponse et temps de montée donnés par les formules classiques pour les pôles dominants en boucle fermée (ζ, ω<sub>n</sub>), à côté des valeurs simulées (rapportées à la valeur finale), et si l’approximation tient (pôle suivant assez loin, pas de zéro proche) (figure [5.3](#fig-time-so2)). La réponse approchée peut aussi être tracée.
- **Modes** : pour une consigne en échelon, en rampe, à accélération constante, impulsionnelle ou sinusoïdale, *y*(*t*) comme somme des termes de $Y(s)=G_{yr}(s)R(s)$ pour chaque pôle (éléments simples) avec leurs constantes de temps ; chaque terme peut être tracé (figure [5.4](#fig-time-modes)).
- **Durée de simulation** : section [4.5](#45-saturation-et-durée-de-simulation).
- **Affichage** : superpose la réponse du procédé seul à *r*(*t*) (boucle ouverte : ni correcteur ni rétroaction ; la consigne attaque directement *P*(*s*)) pour comparer avec la boucle fermée.

![Onglet « Approximation du second ordre »](img/time-so2.fr.webp)

<a id="fig-time-so2"></a>**Figure 5.3** L’onglet « Approximation du second ordre » pour le système de la figure [5.2](#fig-time-metrics). Le pôle dominant est réel (−0.3876), il est donc approché par un premier ordre (constante de temps τ = 2.58 s) : le temps de réponse 4τ = 10.3 s et le temps de montée 2.2τ = 5.68 s sont comparés à la simulation (8.44 s, 3.75 s). Le pôle suivant est proche et il y a des zéros à proximité, donc une remarque avertit que l’approximation est grossière.

![Onglet « Modes »](img/time-modes.fr.webp)

<a id="fig-time-modes"></a>**Figure 5.4** L’onglet « Modes » pour le système de la figure [5.2](#fig-time-metrics) : *y*(*t*) décomposé en un terme par pôle, sous forme de formule et de tableau. Le terme de constante de temps 2.58 s (pôle −0.3876) est le plus lent et fixe surtout le temps de réponse.

> **Point clé** : une réponse est une somme de termes, un par pôle. Le terme d’un pôle *p* = σ + *j*ω s’éteint comme $e^{\sigma t}$, donc le pôle le plus proche de l’axe imaginaire (le pôle dominant) dure le plus longtemps, et le temps de réponse vaut environ $4/\lvert\sigma\rvert$. Un terme de petit coefficient compte cependant moins (voir les coefficients dans le tableau de la figure [5.4](#fig-time-modes)).

### 5.3 Fonctions de transfert et fonctions de transfert de la boucle

- **Fonctions de transfert P(s), C(s)** : les formules de *P*(*s*), *C*(*s*) (et *C*<sub>r</sub>(*s*)).
- **Fonctions de transfert de la boucle** : celles de *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) choisies avec les boutons du panneau (figure [5.5](#fig-loop-tf)) : chaque définition et la fraction rationnelle avec les nombres (retard pur conservé sous la forme e<sup>−*Ls*</sup> ; facteurs communs conservés, et la forme réduite à la ligne suivante quand ils se simplifient).

Avec *P* = *N*<sub>p</sub>/*D*<sub>p</sub> et *C* = *N*<sub>c</sub>/*D*<sub>c</sub>,

$$
L=\frac{N_pN_c}{D_pD_c},\qquad G_{yr}=\frac{N_pN_c}{D_pD_c+N_pN_c},\qquad G_{yd}=\frac{N_pD_c}{D_pD_c+N_pN_c}
$$

Le dénominateur en boucle fermée $D_pD_c+N_pN_c$ est le polynôme caractéristique ; ses racines sont les pôles en boucle fermée.

![Fonctions de transfert de la boucle](img/loop-tf.fr.webp)

<a id="fig-loop-tf"></a>**Figure 5.5** *L*(*s*) et *G*<sub>yr</sub>(*s*) de l’exercice 1. Le dénominateur du cinquième degré *s*<sup>5</sup> + 23*s*<sup>4</sup> + … est le polynôme caractéristique.

> **Point clé** : les facteurs communs ne sont pas simplifiés afin que les compensations pôle-zéro restent visibles. Un pôle instable compensé par un zéro du correcteur disparaît de *G*<sub>yr</sub> mais reste dans *G*<sub>yd</sub>, et la boucle est instable vis-à-vis des perturbations.

### 5.4 Pôles et zéros

Un tableau des pôles et zéros de celles de *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) choisies avec les boutons (facteurs communs non simplifiés). Les pôles du demi-plan droit sont en rouge. Avec un retard pur, les pôles en boucle fermée sont ceux de l’approximation de Padé du troisième ordre. La section [11.1](#111-fonctions-de-transfert-pôles-et-stabilité) relie la position d’un pôle à la réponse.

### 5.5 Critère de Routh–Hurwitz

L’équation caractéristique 1 + *L*(*s*) = 0 et son tableau de Routh pour les réglages actuels (figure [5.6](#fig-routh)) : la première colonne en gras, les valeurs négatives en rouge ; le nombre de changements de signe est le nombre de pôles en boucle fermée dans le demi-plan droit. Un zéro dans la première colonne est remplacé par ε, et une ligne de zéros par la dérivée du polynôme auxiliaire. En dessous, la première colonne avec le correcteur multiplié par un facteur de gain *k* est donnée sous forme d’expressions en *k*, et la plage de *k* où toutes sont positives (pour le correcteur P aussi la plage de *K*<sub>P</sub>) est comparée à celle tirée du lieu des racines (par l’approximation de Padé du troisième ordre en cas de retard pur) [13], [14].

![Le tableau de Routh](img/routh.fr.webp)

<a id="fig-routh"></a>**Figure 5.6** Correcteur P (*K*<sub>P</sub> = 2) du troisième ordre 1/(*s*+1)<sup>3</sup>. L’équation caractéristique est *s*<sup>3</sup> + 3*s*<sup>2</sup> + 3*s* + 3 = 0 ; la première colonne 1, 3, 2, 3 est entièrement positive, donc la boucle est stable. La section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) fait ce calcul à la main. Numéros : ① tableau de Routh, ② verdict, ③ première colonne en expressions de k, ④ plage stable de k.

### 5.6 Erreur statique

La classe de *L*(*s*) (nombre de pôles à l’origine) et les constantes d’erreur de position, de vitesse et d’accélération *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub> (figure [5.7](#fig-sse)). Les erreurs statiques pour une consigne en échelon, en rampe et en parabole (unitaires et telles que réglées) et pour une perturbation en échelon à l’entrée du procédé, à côté de l’erreur à la fin de la simulation. Avec pondération de consigne, elles sont calculées à partir de 1 − *G*<sub>yr</sub>(*s*), avec les valeurs des manuels en petits caractères. Les valeurs ne valent que si la boucle fermée est stable (section [11.3](#113-erreur-statique)).

![Le panneau de l’erreur statique](img/sse.fr.webp)

<a id="fig-sse"></a>**Figure 5.7** Correcteur P (*K*<sub>P</sub> = 2) de l’intégrateur avec premier ordre 1/(*s*(*s*+1)). *L*(*s*) = 2/(*s*(*s*+1)) est de classe 1 avec *K*<sub>v</sub> = 2 : l’erreur statique est 0 pour un échelon et 1/*K*<sub>v</sub> = 0.5 pour une rampe unitaire. Numéros : ① classe du système, ② constantes d’erreur, ③ erreurs statiques vis-à-vis de la consigne, ④ erreur statique vis-à-vis d’une perturbation.

### 5.7 Diagramme de Bode

Gain et phase de *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> et *G*<sub>yr</sub> [11]. Les onglets sous le graphique :

- **Courbes** : boutons des fonctions de transfert tracées. **Asymptotes de L** ajoute les approximations asymptotiques du gain et de la phase de *L* avec les pulsations de cassure (○) ; **Facteurs des asymptotes** trace la droite de chaque facteur (*K*/*s*<sup>*q*</sup>, chaque pôle et zéro, le retard pur), dont la somme est l’asymptote (figure [5.8](#fig-bode-asym)).
- **Marges de stabilité** : marge de gain, marge de phase, Ms, Mt, bande passante et gain maximal de perturbation (section [11.5](#115-marges-de-stabilité-et-sensibilité)).
- **Entrée sinusoïdale** : applique une sinusoïde à une ω choisie au système choisi dans le panneau du schéma-bloc (figure [5.9](#fig-bode-sine)). Choisissez ω dans la plage de fréquences du graphique avec le curseur ou les boutons − et + (par pas de 0.1 sous 1 et de 0.01 sous 0.1). **Appliquer une sinusoïde à cette ω** fait de cette sinusoïde la consigne ; le rapport d’amplitudes, le retard et le déphasage du régime permanent simulé sont comparés à *P*(*j*ω) pour le procédé seul ou à *G*<sub>yr</sub>(*j*ω) pour le système bouclé, et marqués en ω sur le graphique (× simulation, ○ *P* ou *G*<sub>yr</sub>).
- **Fréquentiel et temporel** : place la boucle sur la courbe dépassement–marge de phase de la boucle du second ordre $\omega_n^2/(s(s+2\zeta\omega_n))$ et compare le dépassement, le temps de réponse et le temps de montée prédits à partir de la marge de phase, de ω<sub>gc</sub> et de ω<sub>BW</sub> avec la simulation (figure [5.10](#fig-bode-freqtime)).
- **Gain et phase** : pour le procédé *P* ou la boucle ouverte *L*, trace la phase à côté de celle du système à minimum de phase de même gain (tous les zéros et pôles ramenés dans le demi-plan gauche, sans retard pur) et de la phase 90° × pente/(20 dB/déc) de la relation gain-phase de Bode ; liste ce qui rend le système non à minimum de phase (zéros et pôles du demi-plan droit, retard pur, gain statique négatif) et donne le retard de phase supplémentaire en ω<sub>gc</sub> (figure [5.11](#fig-bode-gainphase), section [11.8](#118-systèmes-à-minimum-de-phase-et-relation-gain-phase-de-bode)).
- **Pulsations de cassure** : chaque pulsation de cassure avec ses pôles et zéros, la pente, l’écart au gain exact et la variation de phase.
- **Remarque** : la plage de fréquences des marges et la façon dont l’approximation asymptotique est construite (pour vérifier un diagramme de Bode tracé à la main).

![Asymptotes et leurs facteurs](img/bode-asym.fr.webp)

<a id="fig-bode-asym"></a>**Figure 5.8** Les asymptotes (tirets rouges) et leurs facteurs pour *L*(*s*) = 10/((*s*+1)(0.1*s*+1)) (fonction de transfert saisie, correcteur P *K*<sub>P</sub> = 1). Le gain vaut 20 dB aux basses fréquences et sa pente change de −20 dB/déc aux cassures 1 rad/s et 10 rad/s. Le tableau du bas est l’onglet « Pulsations de cassure ». La section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) fait ce calcul à la main. Numéros : ① asymptote du gain, ② asymptote de la phase, ③ tableau des pulsations de cassure.

![Entrée sinusoïdale](img/bode-sine.fr.webp)

<a id="fig-bode-sine"></a>**Figure 5.9** Une sinusoïde à ω = 1 rad/s appliquée au correcteur PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.5) d’un second ordre (ζ = 0.3). Le rapport d’amplitudes simulé 1.389 (2.85 dB) et le déphasage −56.3° concordent avec \|*G*<sub>yr</sub>(*j*1)\| = 2.84 dB et ∠*G*<sub>yr</sub>(*j*1) = −56.3° du diagramme de Bode. Numéros : ① pulsation ω, ② « Appliquer une sinusoïde à cette ω », ③ curseur de ω, ④ simulation comparée au diagramme de Bode.

![Fréquentiel et temporel](img/bode-freqtime.fr.webp)

<a id="fig-bode-freqtime"></a>**Figure 5.10** Correcteur P (*K*<sub>P</sub> = 1) de l’intégrateur avec premier ordre 1/(*s*(*s*+1)). La marge de phase de 51.8° correspond à un second ordre avec ζ = 0.5 ; le dépassement prédit de 16.3 % et le temps de réponse de 8.0 s concordent presque avec les valeurs simulées 16.4 % et 8.09 s.

![Le diagramme de Bode avec l’onglet « Gain et phase »](img/bode-gainphase.fr.webp)

<a id="fig-bode-gainphase"></a>**Figure 5.11** Correcteur PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) du procédé à déphasage non minimal *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), avec la boucle ouverte *L* choisie dans l’onglet « Gain et phase ». La phase (bleu) est en retard sur celle du système à minimum de phase de même gain (orange) du retard dû au zéro du demi-plan droit. Numéros : ① choix du système (P(s) ou L(s)), ② gain (le même pour les deux), ③ phase de L(s), ④ phase du système à minimum de phase de même gain, ⑤ causes et retard supplémentaire.

La plage de fréquences est fixée automatiquement à partir des pôles, des zéros, du retard pur et de la durée de simulation. Saisissez des valeurs dans **Plage de fréquences** sous le graphique pour la fixer à la main ; **auto** revient à la plage automatique, de même qu’un changement des pôles, des zéros, du retard pur ou de la durée de simulation. Les marges de stabilité utilisent toujours la plage automatique.

> **Point clé** : l’axe des fréquences d’un diagramme de Bode est logarithmique, donc une graduation (une décade) correspond à un facteur 10. Une pente de gain de −20 dB/déc signifie « fréquence multipliée par dix, gain divisé par dix ».

### 5.8 Diagramme de Nyquist

*L*(*j*ω) autour du point −1 (trait plein pour ω > 0, tirets pour ω < 0). Un cercle de rayon 1/Ms peut être affiché [10].

- **Critère de stabilité de Nyquist** : le nombre *P* de pôles en boucle ouverte dans le demi-plan droit, le nombre *N* de tours de −1 dans le sens horaire (la somme des croisements de l’axe réel à gauche de −1, comptés un par un), et le nombre *Z* = *N* + *P* de pôles en boucle fermée dans le demi-plan droit (figure [5.12](#fig-nyq-crit)). L’élément d’affichage « Croisements de l’axe réel à gauche de −1 » marque les croisements (▲ +1, ▼ −1).
- **Image du contour** : suivez le contour de Nyquist dans le plan *s* avec le curseur ou **▶ Lecture** (figure [5.13](#fig-nyq-map)). Le point sur le contour, son image *L*(*s*) sur le graphique et la flèche partant de −1 se déplacent ensemble ; les tours de la flèche, dans le sens horaire, totalisent *N*.

![Le diagramme de Nyquist et le critère](img/nyq-crit.fr.webp)

<a id="fig-nyq-crit"></a>**Figure 5.12** Correcteur PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) du procédé instable *K*/(*Ts* − 1) : *P* = 1 et *N* = −1 (un tour dans le sens trigonométrique), donc *Z* = 0 et la boucle fermée est stable. Numéros : ① le point −1, ② tableau du critère (P, N, Z et comptage de N).

![Image du contour](img/nyq-map.fr.webp)

<a id="fig-nyq-map"></a>**Figure 5.13** L’onglet « Image du contour » pour le système de la figure [5.12](#fig-nyq-crit). Un point suit le contour de Nyquist dans le plan *s* en bas à gauche (en contournant le pôle à l’origine par un petit demi-cercle), et son image *L*(*s*) avec la flèche partant de −1 se déplace sur le graphique au-dessus.

### 5.9 Diagramme de Nichols

Le gain [dB] de *L*(*j*ω) en fonction de sa phase [deg], sur les contours M où \|*T*(*j*ω)\| en boucle fermée est constant (étiquetés en dB), avec le point critique (−180°, 0 dB) (figure [5.14](#fig-nichols)). Le plus grand M que touche la courbe est le pic de résonance *M*<sub>t</sub> ; les marges de stabilité se lisent là où la courbe coupe −180° et 0 dB [2], [35].

![Le diagramme de Nichols](img/nichols.fr.webp)

<a id="fig-nichols"></a>**Figure 5.14** Le diagramme de Nichols de *L*(*j*ω) de l’exercice 1. La × rouge est le point critique (−180°, 0 dB). Là où la courbe coupe −180°, son gain est inférieur à 0 dB (elle passe sous le point critique), il y a donc une marge de gain.

### 5.10 Carte des pôles et zéros et lieu des racines

Les pôles en boucle fermée (●), les pôles et zéros du procédé et du correcteur, le lieu des racines, une grille de ζ et ω<sub>n</sub>, la stabilité, la plage stable de *k* et une liste des pôles [12].

- Le **lieu des racines** est le chemin des pôles en boucle fermée quand le gain de boucle est multiplié par *k* (de 0 à ∞). Le survol montre *k*, le pôle, ζ et ω<sub>n</sub> en ce point ; un clic applique ce *k* au gain du correcteur. Un retard pur est traité par l’approximation de Padé du troisième ordre ; la saturation n’est pas prise en compte.
- **Règles de construction du lieu des racines** trace le lieu sur l’axe réel, les asymptotes et leur centre, les points de séparation et de rencontre, les croisements de l’axe imaginaire et les angles de départ et d’arrivée, et l’onglet **Règles du lieu** liste comment on les obtient et leurs valeurs (figure [5.15](#fig-pz-rules)). Utilisez-le pour vérifier un lieu des racines tracé à la main.
- **Paramètre** (à côté du lieu des racines) trace à la place le lieu quand un paramètre du procédé ou du correcteur (*K*<sub>I</sub>, *T*, ζ, …) va de 1/1000 à 1000 fois sa valeur (lieu des racines paramétrique) (figure [5.16](#fig-pz-param)). Le survol montre la valeur et un clic l’applique ; la plage du paramètre donnant une boucle fermée stable est affichée sous le graphique.
- Les pôles et zéros du procédé peuvent être déplacés (section [4.6](#46-déplacer-les-pôles-et-les-zéros)).

![Les règles de construction du lieu des racines](img/pz-rules.fr.webp)

<a id="fig-pz-rules"></a>**Figure 5.15** Lieu des racines du correcteur P du troisième ordre avec ses règles de construction : asymptotes (60°, 180°, −60°, centre −1), croisements de l’axe imaginaire (*s* = ±*j*1.732, *k* = 4) et angles de départ. Numéros : ① asymptote, ② croisement de l’axe imaginaire, ③ tableau des règles de construction.

![Le lieu des racines paramétrique](img/pz-param.fr.webp)

<a id="fig-pz-param"></a>**Figure 5.16** Le lieu des racines paramétrique en *K*<sub>I</sub> pour le correcteur PI (*K*<sub>P</sub> = 1) du troisième ordre. L’onglet « Plages de gain » donne la plage stable 0 < *K*<sub>I</sub> < 1.558.

> **Point clé** : plus les pôles en boucle fermée s’approchent de l’axe imaginaire sur le lieu des racines, plus la réponse oscille et plus elle s’établit lentement. La grille de ζ (demi-droites issues de l’origine) est formée de lignes d’égal coefficient d’amortissement : les pôles en haut à gauche d’une demi-droite ont un ζ plus grand, donc un dépassement plus faible.

## 6. Manipuler les graphiques

### 6.1 Zoomer et déplacer

- Tournez la **molette** sur un graphique pour zoomer (<span class="kbd">Shift</span> : horizontalement seulement, <span class="kbd">Alt</span> : verticalement seulement), **faites glisser** pour déplacer, **double-cliquez** pour ajuster. Le survol affiche les boutons **＋**, **−**, **Ajuster** et **PNG**. Le schéma-bloc se zoome de la même façon.
- Le survol d’une courbe affiche sa valeur en ce point.

### 6.2 Disposition et taille

Choisissez la disposition dans **Affichage › Disposition** (tableau [6.1](#tab-choices-plot-arrangement)).

| Disposition | Agencement |
|---|---|
| 1 colonne, 2 colonnes, une rangée | Le schéma-bloc en haut sur toute la largeur, les autres panneaux en dessous |
| Libre (glisser ⠿) | Jusqu’à 4 colonnes ; faites glisser le **⠿** d’un panneau (ou son titre) vers un autre endroit, une autre colonne ou une nouvelle colonne |
| Rangées (glisser ⠿) | 1 à 3 panneaux côte à côte par rangée ; faites glisser **⠿** vers une autre rangée ou une nouvelle rangée |

<a id="tab-choices-plot-arrangement"></a>**Tableau 6.1** Les choix de disposition

- Faites glisser le bord inférieur d’un panneau ou la limite entre colonnes pour redimensionner ; un double-clic revient à la taille d’origine et <span class="kbd">Esc</span> pendant le glissement annule. Les poignées fonctionnent aussi avec les flèches du clavier.
- Le bouton **⧉** dans le titre d’un panneau, ou en haut à droite d’une carte du panneau des réglages, l’ouvre dans une fenêtre séparée du navigateur, où il fonctionne comme dans la page (un panneau suit les réglages ; une carte modifie le système). **↩** ou la fermeture de la fenêtre le ramène. Tant qu’une carte est dans sa fenêtre, la choisir dans le panneau des réglages affiche une remarque avec des boutons pour montrer sa fenêtre ou la ramener. Si le navigateur bloque les fenêtres surgissantes, un message l’indique.
- Le manuel d’utilisation a aussi **⧉**. Les fenêtres se ferment avec la page ; après un rechargement, **Affichage › Rouvrir les fenêtres séparées** rouvre celles qui étaient ouvertes, à leur place (une fenêtre fermée à la main n’est pas rouverte). Un navigateur qui n’ouvre qu’une fenêtre par clic montre les autres dans une barre, ouvertes une par clic avec **Ouvrir la suivante**.
- Les zones sous les graphiques (indicateurs, éléments d’affichage, remarques) se changent par onglets ; leurs poignées les agrandissent, les réduisent ou les masquent.
- La disposition est mémorisée par le navigateur. **Affichage › Réinitialiser la disposition** revient à la disposition initiale.

Les boutons en haut à droite du panneau des réglages, de ses cartes, des panneaux et des zones sous les graphiques (figure [6.1](#fig-corner)) ont les rôles du tableau [6.2](#tab-buttons-top-right).

![Les boutons en haut à droite](img/corner.fr.webp)

<a id="fig-corner"></a>**Figure 6.1** Les boutons en haut à droite. Numéros : ① ⇔ du panneau des réglages, ② ⧉ d’une carte, ③ Enregistrer les données (CSV), ④ MATLAB (et Python à côté), ⑤ Système bouclé et Procédé seul, ⑥ ⇤, ⑦ ⧉, ⑧ ×, ⑨ ▴ de la zone sous le graphique.

| Bouton | Emplacement | Rôle |
|---|---|---|
| ① ⇔ | Panneau des réglages | Élargit le panneau des réglages à la moitié de la fenêtre ; de nouveau, largeur par défaut (**≪** en haut à gauche le replie) |
| ② ⧉ / ↩ | Chaque carte du panneau des réglages | Ouvre la carte dans une fenêtre séparée du navigateur, où elle modifie le système comme dans la page ; ↩ (dans la fenêtre) ou la fermeture de la fenêtre la remet en place |
| ③ **Enregistrer les données (CSV)** | Titre de chaque panneau | Enregistre les données du graphique ou du tableau dans un fichier CSV |
| ④ **MATLAB**, **Python** | Titre des panneaux de fonctions de transfert | Copient les fonctions de transfert sous forme de code à coller dans MATLAB ou Python |
| ⑤ **Système bouclé**, **Procédé seul** | Titre du schéma-bloc | Montre la boucle, ou le procédé seul (la réponse temporelle montre alors celle du procédé) |
| ⑥ ⇤ / ⇥ | Titre de chaque panneau | Place le panneau sous le panneau des réglages, à sa largeur ; ⇥ (affiché là) le remet dans la zone des graphiques |
| ⑦ ⧉ / ↩ | Titre de chaque panneau | Ouvre le panneau dans une fenêtre séparée, tenue à jour avec les réglages ; ↩ (dans la fenêtre) ou la fermeture de la fenêtre le remet en place |
| ⑧ × | Extrémité droite du titre de chaque panneau | Masque le panneau ; on le réaffiche depuis **Graphiques** (ou **Analyse et conception**). Le dernier panneau affiché ne peut pas être masqué |
| ⑨ ▴ / ▾ | À droite des onglets sous un graphique | Réduit la zone sous le graphique à ses onglets ; ▾ ou un onglet la réaffiche |

<a id="tab-buttons-top-right"></a>**Tableau 6.2** Les boutons en haut à droite

### 6.3 Enregistrer les données et les images

- **Enregistrer les données (CSV)** dans le titre d’un panneau enregistre ses données, **PNG** son image. Là où les fichiers ne peuvent pas être enregistrés, ils sont copiés dans le presse-papiers.
- Les panneaux **Fonctions de transfert P(s), C(s)** et **Fonctions de transfert de la boucle** enregistrent les coefficients du numérateur et du dénominateur (puissance de *s* la plus élevée d’abord) avec le retard pur.
- Les boutons **MATLAB** et **Python** copient les fonctions de transfert sous forme de code à coller dans MATLAB (Control System Toolbox, avec le retard pur) ou Python (python-control, retard pur par une approximation de Padé), de sorte qu’un système étudié dans le simulateur peut passer dans un rapport ou un autre outil.

## 7. Aides à la conception

### 7.1 Cahier des charges

Dans **Analyse et conception › Cahier des charges**, choisissez les spécifications à utiliser et leurs valeurs (annexe [C](#annexe-c-cahier-des-charges)). Chacune est jugée ✓ ou ✗. **Afficher le cahier des charges sur les graphiques** trace leurs lignes sur les graphiques et, sur la carte des pôles et zéros, la région où doivent se trouver les pôles et la plage de *k* du lieu des racines qui les y maintient.

### 7.2 Règles de réglage automatique

Dans **Analyse et conception › Réglage automatique (règles de réglage)**, choisissez une règle et le type de correcteur (P, PI, PID) : le modèle obtenu à partir du procédé et les gains calculés sont affichés. **Appliquer au correcteur** les reporte dans le correcteur. Quand une règle ne peut pas être utilisée (procédé instable, par exemple), la raison est donnée [6]–[9].

Les règles fondées sur la réponse indicielle [6], CHR [7], IMC [8] et SIMC [9] utilisent un modèle premier ordre + retard pur $Ke^{-Ls}/(Ts+1)$ de la réponse indicielle (*R* = *K*/*T* est la pente de la tangente) ; la règle du pompage [6] utilise le gain *K*<sub>u</sub> pour lequel le correcteur P atteint la limite de stabilité et la période *P*<sub>u</sub> de l’oscillation. Les gains du PID sont $K_I=K_P/T_i$ et $K_D=K_P T_d$ (tableau [7.1](#tab-tuning-rules)).

| Règle | P : *K*<sub>P</sub> | PI : *K*<sub>P</sub>, *T*<sub>i</sub> | PID : *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (réponse indicielle) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (pompage) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (consigne, 0 % de dépassement) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (consigne, 20 % de dépassement) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (perturbation, 0 % de dépassement) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (perturbation, 20 % de dépassement) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (modèle premier ordre + retard pur) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |
| SIMC (Skogestad) | — | 1/(*R*(τ<sub>c</sub>+*L*)), min(*T*, 4(τ<sub>c</sub>+*L*)) | la forme série *K*<sub>c</sub> = τ<sub>1</sub>/(*k*(τ<sub>c</sub>+θ)), τ<sub>I</sub> = min(τ<sub>1</sub>, 4(τ<sub>c</sub>+θ)), τ<sub>D</sub> = τ<sub>2</sub> convertie en forme idéale |

<a id="tab-tuning-rules"></a>**Tableau 7.1** Règles de réglage (la constante de temps du filtre IMC λ, sauf indication, vaut max(1.7*L*, 0.25*T*) pour le PI et max(0.8*L*, 0.25*T*) pour le PID ; la constante de temps en boucle fermée τ<sub>c</sub> de SIMC [9], sauf indication, vaut *L*, et avec un intégrateur *T*<sub>i</sub> = 4(τ<sub>c</sub>+*L*) ; le PID de SIMC utilise le modèle second ordre + retard pur *k*, τ<sub>1</sub>, τ<sub>2</sub>, θ construit à partir de la fonction de transfert par la règle de la moitié : parmi les constantes de temps des pôles réels, la plus grande d’abord, τ<sub>2</sub> reçoit la moitié de la troisième, et θ est le retard pur plus les constantes de temps des zéros du demi-plan droit, la moitié de la troisième et toutes les plus petites ; quand les pôles forment une seule paire complexe, *K*<sub>P</sub> = 2τ<sub>0</sub>ζ/(*k*(τ<sub>c</sub>+θ)), *T*<sub>i</sub> = 2τ<sub>0</sub>ζ, *T*<sub>d</sub> = τ<sub>0</sub>/(2ζ))

![La carte du réglage automatique](img/tune-card.fr.webp)

<a id="fig-tune-card"></a>**Figure 7.1** La carte avec le PID de CHR (consigne, 0 % de dépassement) pour le procédé de l’exercice 1 (troisième ordre) : le modèle *K* = 1, *T* = 3.695, *L* = 0.8055 tiré de la réponse indicielle, et les gains *K*<sub>P</sub> = 2.752, *K*<sub>I</sub> = 0.7449, *K*<sub>D</sub> = 1.108 par les formules du tableau [7.1](#tab-tuning-rules). Numéros : ① règle de réglage, ② type de correcteur, ③ modèle et gains, ④ Appliquer au correcteur.

> **Point clé** : les règles de réglage sont des règles empiriques pour un modèle qui approche le procédé par un premier ordre + retard pur. Quand l’approximation est grossière, la réponse peut ne pas être celle que vise la règle (c’est pourquoi les trois règles de la section [10.1](#101-exercice-1--correcteur-pid-dun-procédé-du-troisième-ordre) donnent des résultats si différents). Prenez le résultat d’une règle comme point de départ et ajustez-le selon le cahier des charges.


### 7.3 Conception de correcteurs à avance et retard de phase

Dans **Analyse et conception › Conception de correcteurs à avance et retard de phase**, choisissez un correcteur à avance ou à retard de phase et entrez la marge de phase visée PM\*, le gain *K*<sub>c</sub> (fixé par l’erreur statique) et une marge supplémentaire θ. À partir de la réponse fréquentielle de *K*<sub>c</sub>*P*(*s*), la carte montre chaque étape de la procédure classique : [2], [3]

- **Avance de phase** : la phase à ajouter φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, la nouvelle pulsation de coupure ω<sub>m</sub> où \|*K*<sub>c</sub>*P*\| = √α, et $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Retard de phase** : la nouvelle pulsation de coupure ω où la phase vaut −180° + PM\* + θ, β à partir du gain en ce point, et *T*<sub>2</sub> = 10/ω.
- **Avance-retard** : la nouvelle pulsation de coupure ω<sub>c</sub> (la pulsation de phase −180° de *K*<sub>c</sub>*P*, ou une valeur saisie), la phase φ<sub>m</sub> à y ajouter, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α et *T*<sub>2</sub> = 10/ω<sub>c</sub>.

La marge de phase obtenue est affichée à la fin, et **Appliquer au correcteur** règle le correcteur. Si la marge n’atteint pas l’objectif (pour un correcteur à avance de phase, quand la coupure se déplace là où la phase chute vite), augmentez θ.

La phase qu’ajoute un correcteur à avance de phase $K_c(T_1s+1)/(\alpha T_1s+1)$ est maximale en ω<sub>m</sub> = 1/(*T*<sub>1</sub>√α), où elle vaut

$$
\varphi_m=\arcsin\frac{1-\alpha}{1+\alpha}
$$

Le gain y est multiplié par 1/√α (−10 log<sub>10</sub>α dB), donc choisir comme nouvelle coupure la pulsation où le gain non corrigé vaut √α ajoute la phase de la façon la plus efficace (figure [7.2](#fig-comp-card)).

![La carte de conception d’un correcteur à avance de phase](img/comp-card.fr.webp)

<a id="fig-comp-card"></a>**Figure 7.2** La carte concevant un correcteur à avance de phase pour l’intégrateur avec premier ordre 1/(*s*(*s*+1)) avec PM\* = 50°, *K*<sub>c</sub> = 10 et θ = 5°. Elle ajoute 37.04° à la marge de phase non corrigée de 17.96° (coupure 3.084 rad/s), ce qui donne une marge de phase de 49.77° à la coupure 4.425 rad/s. Numéros : ① type de correcteur, ② étapes de la conception, ③ Appliquer au correcteur.


**Correcteur à avance de phase (lieu des racines)** prend le coefficient d’amortissement ζ et la pulsation propre ω<sub>n</sub> des pôles dominants $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ à placer. La carte suit la méthode du lieu des racines : la phase φ que doit ajouter le correcteur en *s*<sub>d</sub> d’après la condition des angles, le zéro et le pôle par la méthode de la bissectrice, et le gain d’après la condition des modules. Elle montre ensuite les pôles en boucle fermée corrigés et avertit quand *s*<sub>d</sub> n’est pas dominant.

### 7.4 Anticipation et commande en cascade

Dans **Analyse et conception › Anticipation et commande en cascade**: Choisissez **Anticipation sur la consigne**, **Anticipation sur la perturbation** ou **Commande en cascade** ; la carte montre la structure en schéma-bloc avec ses paramètres. Lorsque **Appliquer** est coché, le panneau **Réponse temporelle** trace la structure simulée avec le procédé et le correcteur actuels à côté de la rétroaction seule (en tirets), à la place de la sortie des réglages, et en dessous un tableau à la place des cartes d’indicateurs (dépassement, temps de réponse et temps de montée, ou plus grand écart dû à la perturbation en échelon et temps de rétablissement, et IAE). Un changement dans la carte est suivi aussitôt. Tant qu’elle est appliquée, le panneau **Schéma-bloc** montre la structure (un clic sur r, C(s), P(s) ou d ouvre sa carte ; un clic sur un bloc de la structure elle-même, K_ff, K_d/(T_m s + 1), C1(s) ou P1(s), ouvre cette carte). La perturbation en échelon de l’anticipation de la perturbation et de la cascade est celle de **Système › Perturbation d** (amplitude et instant) ; l’appliquer l’ajoute.

- Un *K*<sub>ff</sub> vide signifie 1/*P*(0).
- L’anticipation sur la perturbation soustrait *K*<sub>d</sub>*d* mesurée à travers une constante de temps *T*<sub>m</sub>.
- La commande en cascade ajoute un actionneur *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) et une boucle interne *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)).

Les autres graphiques gardent la boucle unique.

![La carte de l’anticipation](img/ff-card.fr.webp)

<a id="fig-ff-card"></a>**Figure 7.3** Anticipation sur la perturbation (*K*<sub>d</sub> = 1, *T*<sub>m</sub> = 0) ajoutée au correcteur PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4) du troisième ordre. L’écart maximal causé par la perturbation *d* = 0.5 à *t* = 10 s passe de 0.2547 à 0, et l’IAE de 3.65 à 2.60. La perturbation est mesurée et compensée à l’entrée du procédé, elle est donc traitée avant que la rétroaction ne voie un écart. Numéros : ① Appliquer, ② Structure, ③ Schéma-bloc, ④ les deux réponses, ⑤ le tableau de leurs indicateurs.

### 7.5 Balayage de paramètre

Dans **Analyse et conception › Balayage de paramètre**, choisissez un paramètre du procédé ou du correcteur et entrez jusqu’à 8 valeurs séparées par des virgules. Les résultats de toutes les valeurs sont superposés en couleurs différentes sur chaque graphique, et un tableau donne le dépassement, le temps de réponse, les marges de stabilité, la stabilité et la vérification du cahier des charges. Cliquer sur une ligne utilise cette valeur. On voit d’un coup d’œil la tendance quand un paramètre change (section [10.2](#102-exercice-2--correcteur-pi-dun-procédé-à-retard-pur)).

![Balayage de paramètre](img/sweep.fr.webp)

<a id="fig-sweep"></a>**Figure 7.4** La réponse temporelle du correcteur de l’exercice 1 avec *K*<sub>P</sub> balayé sur 0.5, 1, 2 et 4. Plus *K*<sub>P</sub> est grand, plus la réponse est rapide, mais plus le dépassement et le pic de la commande sont grands.


### 7.6 Comparer des réponses

**Fichier › Comparer et réinitialiser › Garder la réponse actuelle** garde la réponse actuelle sous forme de ligne grise (jusqu’à 4) pour la comparer à la réponse après une modification. **Effacer les réponses gardées** les supprime ; **Valeurs par défaut** rétablit les réglages initiaux. Les lignes grises sont tracées dans y(t) et dans u(t). Une étiquette saisie dans **Étiquette de la réponse à conserver** avant de conserver (par exemple K_P = 1) nomme la ligne dans les légendes ; les étiquettes des réponses conservées se modifient dans la liste sous les boutons (vide : Gardée n).

## 8. Exercices et exercices de conception

Le menu **Exercices** ouvre trois cartes sur lesquelles les étudiants travaillent seuls : [17], [20]

- **Exercice d’estimation** (deux sortes) : estimer les paramètres d’un procédé caché à partir d’un graphique (section [8.1](#81-exercice-destimation)).
- **Exercices autocorrigés** (13 sortes) : saisir les réponses pour les faire vérifier, et voir la solution pas à pas (section [8.2](#82-exercices-autocorrigés)).
- **Exercices de conception** (sept sortes) : régler soi-même un correcteur et le faire noter selon un cahier des charges (section [8.3](#83-exercices-de-conception)).

Plutôt que par carte, le menu liste toutes les sortes sous six thèmes dans l’ordre d’apprentissage (tableau [8.1](#tab-exercises-topic) ; sur un écran large, les thèmes sont côte à côte en colonnes, section [17.6](#176-menu--exercices-)), afin que les étudiants le parcourent au fil du cours (tableau [12.1](#tab-course-plan)).

| Thème | Exercice d’estimation | Exercices autocorrigés | Exercices de conception |
|---|---|---|---|
| 1. Fonctions de transfert et schémas fonctionnels | | Fonction de transfert d’un modèle physique, Réduction de schéma-bloc | |
| 2. Réponse transitoire | Estimer le procédé à partir de sa réponse indicielle | Réponse transitoire d’un système du second ordre, Pôles et réponses indicielles, Décomposition en éléments simples et réponse indicielle | |
| 3. Stabilité et erreur statique | | Tableau de Routh, Erreur statique | |
| 4. Réponse fréquentielle | Estimer le procédé à partir de son diagramme de Bode | Réponse permanente à une entrée sinusoïdale, Asymptotes du diagramme de Bode, Critère de stabilité de Nyquist, Marges de stabilité sur le diagramme de Bode | |
| 5. Lieu des racines | | Règles de construction du lieu des racines, Gain sur le lieu des racines | |
| 6. Conception du correcteur | | | Spécifications de la réponse indicielle, Marges de stabilité et temps de réponse, Correcteur à avance et retard de phase, Rejet de perturbation, Commande à deux degrés de liberté, Stabilisation d’un procédé instable, Saturation et anti-emballement |

<a id="tab-exercises-topic"></a>**Tableau 8.1** Les exercices par thème (l’ordre du menu **Exercices**)

Chaque carte construit son énoncé à partir du **Numéro de l’exercice** avec un générateur aléatoire, de sorte qu’un même numéro donne le même énoncé : un enseignant peut donner à tous le même énoncé par son numéro, et l’enregistrer dans un scénario (chapitre [9](#9-enregistrer-et-partager)). **Nouvel exercice** tire un numéro au hasard.

### 8.1 Exercice d’estimation

La carte **Exercice d’estimation** demande les paramètres d’un procédé caché, lus sur un graphique de sa réponse. Saisissez les estimations et appuyez sur **Vérifier** : la réponse des estimations est superposée à la vraie, et les estimations à moins de 10 % près reçoivent ✓. **Afficher la réponse** donne les vraies valeurs, et **Utiliser ce procédé** place ce procédé dans le simulateur.

#### Estimer le procédé à partir de sa réponse indicielle

- **Énoncé** : la réponse indicielle unitaire d’un procédé caché $P(s)=Ke^{-Ls}/(Ts+1)$ (*K* = 0.5–3, *T* = 0.5–5 s, *L* = 0.1 s à *T*) ; le survol donne *t* et *y*.
- **Réponses** : *K*, *T* et *L*.
- **Méthode** : *K* est la valeur finale (la réponse à un échelon unitaire tend vers *K*), *L* l’instant où la réponse commence à bouger, et *T* l’instant où elle atteint 63.2 % de la valeur finale, moins *L*.
- **Vérification** : comparez la réponse superposée des estimations avec la vraie ; l’endroit où elles se séparent montre quelle valeur est fausse.

<!-- BEGIN:exe_step -->
**Exemple** (exercice numéro 5)

Le procédé caché est $P(s)=\dfrac{2.26}{4s+1}e^{-0.7s}$. La réponse commence à bouger à *t* = 0.7 s (*L* = 0.7 s) et se stabilise à 2.26 (*K* = 2.26). Elle atteint 63.2 % de la valeur finale (*y* = 1.428) à *t* = 4.7 s, donc *T* = 4.7 − 0.7 = 4 s.
<!-- END:exe_step -->

![Exercice d’estimation (réponse indicielle)](img/ex-step.fr.webp)

<a id="fig-ex-step"></a>**Figure 8.1** Le graphique de l’exercice d’estimation « Réponse indicielle » (exercice numéro 5). Numéros : ① la réponse commence à bouger à *t* = 0.7 s (*L*), ② elle atteint 63.2 % de la valeur finale (*y* = 1.43) à *t* = 4.7 s (*L* + *T*), ③ la valeur finale 2.26 (*K*).

#### Estimer le procédé à partir de son diagramme de Bode

- **Énoncé** : le gain et la phase d’un procédé caché ; le survol donne ω, le gain et la phase. Le numéro de l’exercice choisit l’un de trois procédés, et les champs portent ses noms :
  - $K/((T_1s+1)(T_2s+1))$ (*T*<sub>2</sub> vaut de 1/5 à 1/20 de *T*<sub>1</sub>)
  - $Ke^{-Ls}/(Ts+1)$
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ (ζ = 0.1–0.7)
- **Réponses** : *K*, *T*<sub>1</sub>, *T*<sub>2</sub> (dans n’importe quel ordre) ; ou *K*, *T*, *L* ; ou *K*, ω<sub>n</sub>, ζ.
- **Méthode** : lisez *K* sur le gain aux basses fréquences 20 log<sub>10</sub>*K*. Le *T* d’un premier ordre se lit à la pulsation de cassure 1/*T*, où le gain a baissé de 3 dB et la phase vaut −45°. Le retard pur *L* vient du retard de phase supplémentaire ω*L* que le premier ordre seul n’explique pas. Dans un second ordre, ω<sub>n</sub> est là où la phase vaut −90°, et ζ se lit sur la hauteur du pic de résonance (plus haut pour un ζ plus petit).

### 8.2 Exercices autocorrigés

La carte **Exercices autocorrigés** donne des énoncés qui vérifient vos propres réponses. Le tableau [8.2](#tab-kinds-self-check-exercise) liste les sortes dans l’ordre des thèmes. Toutes fonctionnent de la même façon :

- **Vérifier** marque chaque réponse ✓ ou ✗ ; la tolérance est donnée dans le texte de la carte (le plus souvent 2 %).
- **Afficher la réponse** donne toutes les valeurs.
- **Afficher les étapes** montre la solution pas à pas avec les nombres de l’énoncé (le bouton devient **Étape suivante**).
- **Utiliser ce procédé**, après la réponse ou la dernière étape, fait du système de l’énoncé le procédé, afin de vérifier la réponse sur le diagramme de Bode, le tableau de Routh, la carte des pôles et zéros, etc. du simulateur.
- Une réponse de plusieurs valeurs (pulsations de cassure, angles des asymptotes, …) se saisit avec des virgules entre elles, dans n’importe quel ordre.

<!-- BEGIN:exe_bodedead -->
**Exemple** (exercice numéro 1)

Le procédé caché est $Ke^{-Ls}/(Ts+1)$. Le gain aux basses fréquences 8.53 dB donne *K* = 2.67, et la cassure où le gain a baissé de 3 dB, à ω = 0.2941 rad/s, donne *T* = 3.4 s. La phase y serait de −45° pour le premier ordre seul, mais elle vaut -55.95° : le retard supplémentaire ω*L* donne *L* = 0.65 s.
<!-- END:exe_bodedead -->

![Exercice d’estimation (diagramme de Bode)](img/ex-bode.fr.webp)

<a id="fig-ex-bode"></a>**Figure 8.2** Les graphiques de l’exercice d’estimation « Diagramme de Bode » (exercice numéro 1). Numéros : ① le gain aux basses fréquences 8.53 dB (*K* = 2.67), ② la cassure où le gain a baissé de 3 dB, ω = 0.294 rad/s (*T* = 3.4 s), ③ la phase en ce point, −56.0° (−45° pour le premier ordre seul ; la différence est le retard de phase du retard pur *L* = 0.65 s).

<!-- BEGIN:exe_bodelags -->
**Exemple** (exercice numéro 2)

Le procédé caché est $K/((T_1s+1)(T_2s+1))$. Le gain aux basses fréquences 11.43 dB donne *K* = 10<sup>11.43/20</sup> = 3.73. La première cassure, où le gain commence à baisser (phase proche de −45°), à ω = 0.1111 rad/s donne *T*<sub>1</sub> = 1/0.1111 = 9 s, et la seconde, où la pente devient −40 dB/déc, à ω = 1.111 rad/s donne *T*<sub>2</sub> = 0.9 s.
<!-- END:exe_bodelags -->

![Estimation à partir du diagramme de Bode (deux premiers ordres)](img/ex-bode-lags.fr.webp)

<a id="fig-ex-bode-lags"></a>**Figure 8.3** Le gain de l’exercice d’estimation « Diagramme de Bode » (exercice numéro 2, $K/((T_1s+1)(T_2s+1))$). Numéros : ① le gain aux basses fréquences 11.4 dB (*K* = 3.73), ② la première cassure ω = 0.111 rad/s (gain en baisse de 3 dB ; *T*<sub>1</sub> = 9 s), ③ la seconde cassure ω = 1.11 rad/s (la pente devient −40 dB/déc ; *T*<sub>2</sub> = 0.9 s).

<!-- BEGIN:exe_bodesecond -->
**Exemple** (exercice numéro 5)

Le procédé caché est $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$. Le gain aux basses fréquences -4.152 dB donne *K* = 0.62, et ω<sub>n</sub> est la pulsation où la phase vaut −90° : ω = 6.9 rad/s. Le gain à ω<sub>n</sub> moins le gain aux basses fréquences, -0.8279 dB, vaut 20 log<sub>10</sub>(1/(2ζ)), ce qui donne ζ = 0.55 (pour ζ inférieur à 0.5 la différence est positive : pic de résonance).
<!-- END:exe_bodesecond -->

![Estimation à partir du diagramme de Bode (second ordre)](img/ex-bode-second.fr.webp)

<a id="fig-ex-bode-second"></a>**Figure 8.4** L’exercice d’estimation « Diagramme de Bode » (exercice numéro 5, $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$). Numéros : ① le gain aux basses fréquences −4.15 dB (*K* = 0.62), ② le gain −4.98 dB en ω<sub>n</sub> = 6.9 rad/s (la différence −0.83 dB = 20 log<sub>10</sub>(1/(2ζ)) donne ζ = 0.55), ③ la phase −90° en ω = 6.9 rad/s (ω<sub>n</sub>).

| Thème | Sorte | Ce que vous répondez |
|---|---|---|
| 1 | Fonction de transfert d’un modèle physique | *P*(*s*) d’une masse–ressort–amortisseur, d’un circuit RLC, de deux réservoirs ou d’un moteur à courant continu à partir de sa figure, de ses équations et de ses paramètres : le gain statique avec ω<sub>n</sub> et ζ, les constantes de temps, ou les coefficients du dénominateur |
| 1 | Réduction de schéma-bloc | le numérateur et le dénominateur de *Y*(*s*)/*R*(*s*) d’un schéma-bloc |
| 2 | Réponse transitoire d’un système du second ordre | ζ et ω<sub>n</sub> d’une boucle fermée donnée, le dépassement, l’instant du pic et le temps de réponse 4/(ζω<sub>n</sub>) |
| 2 | Pôles et réponses indicielles | laquelle de quatre réponses indicielles va avec les pôles dessinés |
| 2 | Décomposition en éléments simples et réponse indicielle | les coefficients *A*<sub>0</sub>, *A*<sub>1</sub>, *A*<sub>2</sub> de *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> pour un *G*(*s*) donné, et *y*(1) |
| 3 | Tableau de Routh | la première colonne du tableau de Routh pour un *K* donné, ses changements de signe et le plus grand *K* stable |
| 3 | Erreur statique | la classe d’un *L*(*s*) donné et les erreurs pour un échelon, une rampe et une parabole unitaires (∞ si non borné) |
| 4 | Réponse permanente à une entrée sinusoïdale | le rapport d’amplitudes \|*G*(*j*ω)\|, l’amplitude de sortie et le déphasage pour *u*(*t*) = *A* sin ω*t* |
| 4 | Asymptotes du diagramme de Bode | les pentes aux basses et hautes fréquences, le gain de l’asymptote basse fréquence en ω = 1 rad/s et les pulsations de cassure d’un *L*(*s*) donné |
| 4 | Critère de stabilité de Nyquist | *P*, le nombre *N* de tours de −1 dans le sens horaire d’un diagramme de Nyquist dessiné, et *Z* = *N* + *P* |
| 4 | Marges de stabilité sur le diagramme de Bode | les marges de gain et de phase et leurs pulsations de coupure, lues sur le diagramme de Bode d’une boucle cachée (survoler pour lire les valeurs) |
| 5 | Règles de construction du lieu des racines | le centre et les angles des asymptotes, les points de séparation et de rencontre, les croisements de l’axe imaginaire d’un lieu dessiné |
| 5 | Gain sur le lieu des racines | le pôle en boucle fermée σ + *j*ω<sub>d</sub> où un lieu des racines dessiné coupe la droite d’un ζ donné, et son gain *K* |

<a id="tab-kinds-self-check-exercise"></a>**Tableau 8.2** Les sortes d’exercices autocorrigés (dans l’ordre des thèmes)

Chaque sorte est présentée ci-dessous dans l’ordre des thèmes : son énoncé, ce que vous répondez, comment la résoudre et comment vérifier la réponse.

#### Fonction de transfert d’un modèle physique

- **Énoncé** : la figure et les équations de la carte du modèle physique (section [4.1](#41-procédé-ps)) avec des valeurs numériques des paramètres : une masse–ressort–amortisseur, un circuit RLC, deux réservoirs d’eau en série ou un moteur à courant continu (vitesse).
- **Réponses** : pour la masse–ressort–amortisseur et le circuit RLC, le gain statique *P*(0), ω<sub>n</sub> et ζ ; pour les réservoirs, *P*(0) et les deux constantes de temps ; pour le moteur, les coefficients *a*<sub>2</sub>, *a*<sub>1</sub>, *a*<sub>0</sub> du dénominateur et *P*(0). Le tout à 2 % près.
- **Méthode** : prenez la transformée de Laplace des équations avec des conditions initiales nulles et trouvez *P*(*s*) = *Y*(*s*)/*U*(*s*). Comparez le dénominateur avec les formes types *s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup> ou (*T*<sub>1</sub>*s* + 1)(*T*<sub>2</sub>*s* + 1) pour lire chaque grandeur.
- **Vérification** : **Utiliser ce procédé** règle le modèle avec ces paramètres ; comparez avec les formules de sa carte.

<!-- BEGIN:exq_physical -->
**Exemple** (exercice numéro 1)

**Énoncé**

Masse–ressort–amortisseur : Masse $m$ [kg] = 1, Raideur du ressort $k$ [N/m] = 4, Coefficient d'amortissement visqueux $c$ [N·s/m] = 1.6

**Étape 1.** Fonction de transfert tirée des équations (transformée de Laplace, conditions initiales nulles) :

$$\begin{gathered}(ms^2+cs+k)\,Y(s)=U(s)\\P(s)=\dfrac{Y(s)}{U(s)}=\dfrac{1}{ms^2+cs+k}\\=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}\\K=\dfrac{1}{k},\quad \omega_n=\sqrt{\dfrac{k}{m}},\quad \zeta=\dfrac{c}{2\sqrt{mk}}\end{gathered}$$

**Étape 2.** Avec les valeurs des paramètres :

$$P(s)=\dfrac{1}{s^{2} + 1.6s + 4}$$

**Étape 3.** Lire les grandeurs demandées sur la fonction de transfert :

$$K=\dfrac{1}{k}=0.25,\quad \omega_n=\sqrt{\dfrac{k}{m}}=2,\quad \zeta=\dfrac{c}{2\sqrt{mk}}=0.4$$

**Réponses** Gain statique K = P(0) = 0.25, Pulsation propre ωn [rad/s] = 2, Coefficient d’amortissement ζ = 0.4
<!-- END:exq_physical -->

![L’exercice sur la fonction de transfert d’un modèle physique](img/quiz-physical.fr.webp)

<a id="fig-quiz-physical"></a>**Figure 8.5** L’énoncé de l’exercice autocorrigé « Fonction de transfert d’un modèle physique » (exercice numéro 1). Numéros : ① la figure et l’équation du modèle, ② les valeurs des paramètres.

#### Réduction de schéma-bloc

- **Énoncé** : l’un de cinq schémas-blocs avec des liaisons en série, en parallèle et en rétroaction, des boucles internes et des chemins directs, et ses blocs *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), … (figure [8.6](#fig-quiz-blocks)).
- **Réponses** : le numérateur et le dénominateur de *Y*(*s*)/*R*(*s*), comme polynômes en *s* écrits comme pour une fonction de transfert (par exemple `(s+1)(s+2)+3` ou `[1 3 5]`). Toute forme équivalente est juste ; rien n’a besoin d’être simplifié.
- **Méthode** : réduisez de l’intérieur avec les règles *G*<sub>1</sub>*G*<sub>2</sub> (série), *G*<sub>1</sub> + *G*<sub>2</sub> (parallèle) et *G*/(1 + *GH*) (rétroaction) ; déplacez un point de sommation avant de réduire un chemin direct.
- **Vérification** : les étapes montrent l’ordre de la réduction et chaque formule (**Utiliser ce procédé** n’est pas proposé pour cette sorte).

<!-- BEGIN:exq_blocks -->
**Exemple** (exercice numéro 3)

**Énoncé**

Les blocs (le schéma est dans la figure ci-dessous) : $G_1(s)=\dfrac{3}{s + 5}$, $H_1(s)=1$, $G_2(s)=\dfrac{1}{s}$, $H_2(s)=5$

**Étape 1.** Réduisez chaque boucle avec la règle G/(1 + GH) :

$$\dfrac{G_1}{1+G_1H_1},\quad \dfrac{G_2}{1+G_2H_2}$$

**Étape 2.** Multipliez les deux blocs réduits, en série :

$$\dfrac{Y(s)}{R(s)}=\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}$$

**Étape 3.** Remplacez les blocs et éliminez les fractions intérieures :

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Étape 4.** Simplifiez les facteurs communs, s’il y en a (aussi un facteur commun à tous les coefficients) :

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Réponses** Numérateur de Y(s)/R(s) = $3$, Dénominateur de Y(s)/R(s) = $s^{2} + 13s + 40$
<!-- END:exq_blocks -->

![L’exercice de réduction de schéma-bloc](img/quiz-blocks.fr.webp)

<a id="fig-quiz-blocks"></a>**Figure 8.6** L’énoncé de l’exercice autocorrigé « Réduction de schéma-bloc » (exercice numéro 3). Numéros : ① les blocs, ② le schéma-bloc (deux boucles en série : *G*<sub>1</sub> avec *H*<sub>1</sub>, *G*<sub>2</sub> avec *H*<sub>2</sub>).

#### Réponse transitoire d’un système du second ordre

- **Énoncé** : une boucle fermée *T*(*s*) = ω<sub>n</sub><sup>2</sup>/(*s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup>) en valeurs numériques (ζ = 0.1–0.8, ω<sub>n</sub> = 1–10 rad/s).
- **Réponses** : ζ, ω<sub>n</sub>, le dépassement maximal [%], l’instant du pic et le temps de réponse 4/(ζω<sub>n</sub>).
- **Méthode** : comparez le dénominateur avec la forme type pour ω<sub>n</sub> et ζ, puis utilisez 100e<sup>−πζ/√(1−ζ²)</sup> %, π/(ω<sub>n</sub>√(1−ζ²)) et 4/(ζω<sub>n</sub>).
- **Vérification** : **Utiliser ce procédé** boucle ω<sub>n</sub><sup>2</sup>/(*s*(*s* + 2ζω<sub>n</sub>)) avec un correcteur P (*K*<sub>P</sub> = 1), de sorte que la boucle fermée est *T*(*s*) ; comparez avec les indicateurs de réponse (la formule du temps de réponse est une estimation) (figure [8.7](#fig-quiz-second)).

<!-- BEGIN:exq_second -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$T(s)=\dfrac{16}{s^{2} + 3.2s + 16}$$

**Étape 1.** Comparez le dénominateur avec s² + 2ζωn s + ωn² :

$$\omega_n^2=16\ \Rightarrow\ \omega_n=4,\qquad 2\zeta\omega_n=3.2\ \Rightarrow\ \zeta=0.4$$

**Étape 2.** Le dépassement maximal :

$$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}=25.38\ \%$$

**Étape 3.** Le temps de pic :

$$t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.8569\ {\rm s}$$

**Étape 4.** Le temps de réponse (2 %) :

$$t_s\approx\dfrac{4}{\zeta\omega_n}=2.5\ {\rm s}$$

**Réponses** Coefficient d’amortissement ζ = 0.4, Pulsation propre ωn [rad/s] = 4, Dépassement maximal [%] = 25.38, Temps de pic [s] = 0.8569, Temps de réponse 4/(ζωn) [s] = 2.5
<!-- END:exq_second -->

![Vérification de la réponse transitoire du second ordre](img/quiz-second.fr.webp)

<a id="fig-quiz-second"></a>**Figure 8.7** La réponse temporelle après **Utiliser ce procédé** dans « Réponse transitoire d’un système du second ordre » (exercice numéro 1). Numéros : ① le pic 1.25 à *t* = 0.857 s (l’instant du pic de la formule), ② le dépassement maximal 25.6 % (25.4 % par la formule), ③ le temps de réponse (±2 %) 2.10 s (la formule 4/(ζω<sub>n</sub>) = 2.5 s est une estimation).

#### Pôles et réponses indicielles

- **Énoncé** : les pôles d’un système du second ordre, et les réponses indicielles unitaires de quatre systèmes de ζ et ω<sub>n</sub> différents, numérotées de 1 à 4.
- **Réponses** : le numéro de la réponse du système dont les pôles sont dessinés.
- **Méthode** : la grandeur de la partie réelle ζω<sub>n</sub> indique la vitesse d’amortissement de la réponse, la partie imaginaire ω<sub>d</sub> la rapidité des oscillations, et l’angle depuis l’origine le coefficient d’amortissement. Deux pôles sur l’axe réel donnent une réponse sans oscillation.

<!-- BEGIN:exq_poles -->
**Exemple** (exercice numéro 1)

**Énoncé**

(ζ, ω<sub>n</sub>) des quatre systèmes : 1: (0.15, 1), 2: (1.5, 1), 3: (0.4, 1), 4: (1.5, 3). Pôles tracés : $s=-0.15+j0.9887,\ -0.15-j0.9887$

**Étape 1.** Les pôles sont -0.15 ± j0.9887 : leur distance à l’origine est ωn = 1 et cos θ = ζ = 0.15 (θ mesuré depuis le demi-axe réel négatif).

**Étape 2.** Le dépassement est de 62.09 %, et la réponse se stabilise en environ 4/(ζωn) = 26.67 s.

**Étape 3.** La réponse 1 a ce dépassement et cette rapidité.

**Réponses** Numéro de la réponse indicielle correspondante = 1
<!-- END:exq_poles -->

![L’exercice sur les pôles et les réponses indicielles](img/quiz-poles.fr.webp)

<a id="fig-quiz-poles"></a>**Figure 8.8** Les graphiques de l’exercice autocorrigé « Pôles et réponses indicielles » (exercice numéro 1). Numéros : ① les pôles dessinés, −0.15 ± *j*0.989, ② la réponse de leur système, 1 (un dépassement de 62 %, une oscillation qui s’amortit lentement).

#### Décomposition en éléments simples et réponse indicielle

- **Énoncé** : *G*(*s*) = *K*/((*s* + *a*)(*s* + *b*)) ou *K*(*s* + *z*)/((*s* + *a*)(*s* + *b*)).
- **Réponses** : les coefficients de la réponse indicielle unitaire *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup>, et sa valeur *y*(1) à *t* = 1 s.
- **Méthode** : décomposez *Y*(*s*) = *G*(*s*)/*s* = *A*<sub>0</sub>/*s* + *A*<sub>1</sub>/(*s* + *a*) + *A*<sub>2</sub>/(*s* + *b*) ; chaque coefficient est *Y*(*s*) multiplié par son facteur, pris en ce pôle (le résidu). *A*<sub>0</sub> est la valeur finale *G*(0), et *A*<sub>0</sub> + *A*<sub>1</sub> + *A*<sub>2</sub> = *y*(0) = 0 vérifie le résultat.
- **Vérification** : **Utiliser ce procédé** trace la réponse indicielle unitaire du procédé seul dans la réponse temporelle, où l’on lit *y*(1) et la valeur finale (l’onglet **Modes** montre les termes de la boucle fermée, pas ceux de cet énoncé) (figure [8.9](#fig-quiz-pfrac)).

<!-- BEGIN:exq_pfrac -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$G(s)=\dfrac{12(s+3)}{(s+1)(s+4)}$$

Forme de la réponse : $y(t)=A_0+A_1e^{-1t}+A_2e^{-4t}$

**Étape 1.** La réponse indicielle est Y(s) = G(s)/s ; la décomposer en éléments simples :

$$\begin{aligned}Y(s)&=\dfrac{12s + 36}{s(s+1)(s+4)}\\&=\dfrac{A_0}{s}+\dfrac{A_1}{s+1}+\dfrac{A_2}{s+4}\end{aligned}$$

**Étape 2.** Chaque coefficient : multiplier Y(s) par son facteur et prendre s au pôle correspondant (méthode des résidus).

$$\begin{aligned}A_0&=\left.\dfrac{12s + 36}{(s+1)(s+4)}\right|_{s=0}=9\\A_1&=\left.\dfrac{12s + 36}{s(s+4)}\right|_{s=-1}=-8\\A_2&=\left.\dfrac{12s + 36}{s(s+1)}\right|_{s=-4}=-1\end{aligned}$$

**Étape 3.** La transformée de Laplace inverse de chaque terme (1/s → 1, 1/(s + a) → e^(−at)) :

$$y(t)=9-8e^{-t}-e^{-4t}$$

**Étape 4.** À t = 1 s :

$$y(1)=9-8e^{-1}-e^{-4}=6.039$$

**Réponses** A0 = y(∞) = 9, A1 (coefficient de e^(−at)) = -8, A2 (coefficient de e^(−bt)) = -1, y(1) = 6.039
<!-- END:exq_pfrac -->

![Vérification de la décomposition en éléments simples](img/quiz-pfrac.fr.webp)

<a id="fig-quiz-pfrac"></a>**Figure 8.9** La réponse temporelle après **Utiliser ce procédé** dans « Décomposition en éléments simples et réponse indicielle » (exercice numéro 1) : la réponse indicielle unitaire du procédé seul *G*(*s*) = 12(*s*+3)/((*s*+1)(*s*+4)). Numéros : ① *y*(1) = 6.04, ② la valeur finale *A*<sub>0</sub> = *G*(0) = 9.

#### Tableau de Routh

- **Énoncé** : l’équation caractéristique 1 + *K*/*D*(*s*) = 0 (*D*(*s*) d’ordre 3 ou 4) et son polynôme pour un *K* donné.
- **Réponses** : la première colonne du tableau de Routh pour ce *K*, ses changements de signe (les pôles en boucle fermée dans le demi-plan droit), et le plus grand *K* donnant une boucle fermée stable.
- **Méthode** : construisez le tableau de Routh et comptez les changements de signe de la première colonne. Pour la limite, écrivez la première colonne en fonction de *K* et cherchez où elle est entièrement positive.
- **Vérification** : **Utiliser ce procédé** règle ce *K* ; comparez avec le tableau du panneau **Critère de Routh–Hurwitz**.

<!-- BEGIN:exq_routh -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$1+\dfrac{K}{D(s)}=0,\quad D(s)=s(s+1)(s+2),\quad K=9.7:\ s^{3} + 3s^{2} + 2s + 9.7=0$$

**Étape 1.** L’équation caractéristique avec K = 9.7 :

$$s^{3} + 3s^{2} + 2s + 9.7=0$$

**Étape 2.** Les deux premières lignes sont ses coefficients pris un sur deux ; chaque élément suivant se calcule à partir des deux lignes au-dessus.

$$b_1=\dfrac{a_1a_2-a_0a_3}{a_1},\quad b_2=\dfrac{a_1a_4-a_0a_5}{a_1},\ \ldots$$

**Étape 3.** Le tableau de Routh :

$$\begin{array}{l|rr}s^{3} & 1 & 2\\s^{2} & 3 & 9.7\\s^{1} & -1.233 & 0\\s^{0} & 9.7 & 0\end{array}$$

**Étape 4.** La première colonne est 1, 3, -1.233, 9.7 : elle change 2 fois de signe, donc 2 pôles de la boucle fermée sont dans le demi-plan droit.

**Étape 5.** Avec K comme variable, la première colonne reste positive seulement pour 0 < K < 6 ; pour K = 6, une ligne s’annule et la boucle fermée a des pôles sur l’axe imaginaire.

**Réponses** Première colonne, ligne s³ = 1, Première colonne, ligne s² = 3, Première colonne, ligne s¹ = -1.233, Première colonne, ligne s⁰ = 9.7, Nombre de changements de signe = 2, Stable pour 0 < K < = 6
<!-- END:exq_routh -->

#### Erreur statique

- **Énoncé** : la boucle *L*(*s*) d’un système à retour unitaire (de classe 0, 1 ou 2 ; la boucle fermée est stable).
- **Réponses** : la classe et les erreurs pour un échelon, une rampe et une parabole unitaires de consigne ; entrez ∞ pour une erreur qui croît sans limite.
- **Méthode** : la classe est le nombre de pôles à l’origine. À partir des constantes d’erreur *K*<sub>p</sub> = *L*(0), *K*<sub>v</sub> = lim *sL*(*s*) et *K*<sub>a</sub> = lim *s*<sup>2</sup>*L*(*s*), les erreurs valent 1/(1 + *K*<sub>p</sub>), 1/*K*<sub>v</sub> et 1/*K*<sub>a</sub>.
- **Vérification** : après **Utiliser ce procédé**, comparez avec le panneau **Erreur statique**.

<!-- BEGIN:exq_sse -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Étape 1.** L(s) a 0 pôle(s) à l’origine, donc le système est de classe 0.

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Étape 2.** Les constantes d’erreur :

$$K_p=\lim_{s\to0}L(s)=5,\quad K_v=\lim_{s\to0}sL(s)=0,\quad K_a=\lim_{s\to0}s^2L(s)=0$$

**Étape 3.** Les erreurs statiques :

$$e_{\rm step}=\dfrac{1}{1+K_p}=0.1667,\quad e_{\rm ramp}=\dfrac{1}{K_v}=\infty,\quad e_{\rm parabola}=\dfrac{1}{K_a}=\infty$$

**Réponses** Classe du système = 0, Erreur statique pour un échelon unitaire = 0.1667, Erreur statique pour une rampe unitaire = ∞, Erreur statique pour une parabole unitaire = ∞
<!-- END:exq_sse -->

#### Réponse permanente à une entrée sinusoïdale

- **Énoncé** : un *G*(*s*) stable (un premier ordre, deux premiers ordres ou un second ordre) et l’entrée *u*(*t*) = *A* sin ω*t*.
- **Réponses** : le rapport d’amplitudes \|*G*(*j*ω)\|, l’amplitude de la sortie et le déphasage ∠*G*(*j*ω) [°] (négatif pour un retard).
- **Méthode** : en régime permanent, la sortie est *A*\|*G*(*j*ω)\| sin(ω*t* + ∠*G*(*j*ω)). Posez *s* = *j*ω, multipliez les modules des facteurs et additionnez leurs phases ; un premier ordre 1/(*Ts* + 1) a le module 1/√(1 + (ω*T*)<sup>2</sup>) et la phase −arctan ω*T*.
- **Vérification** : **Utiliser ce procédé** fait de *A* sin ω*t* la consigne du procédé seul et ouvre l’onglet **Entrée sinusoïdale** sous le diagramme de Bode, où le rapport d’amplitudes et le déphasage simulés figurent à côté des réponses (figure [8.10](#fig-quiz-sine)).

<!-- BEGIN:exq_sine -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$G(s)=\dfrac{5}{(s+1)(0.1s+1)},\quad u(t)=2\sin 0.5t$$

**Étape 1.** En régime permanent, la sortie d’un système stable est une sinusoïde de même fréquence, multipliée par \|G(jω)\| et déphasée de ∠G(jω) :

$$y(t)=A\,|G(j\omega)|\sin\bigl(\omega t+\angle G(j\omega)\bigr)$$

**Étape 2.** Poser s = jω avec ω = 0.5 rad/s :

$$|G(j\omega)|=\dfrac{5}{\sqrt{1+(0.5/1)^2}\sqrt{1+(0.5/10)^2}}=4.467$$

**Étape 3.** La phase :

$$\angle G(j\omega)=-\arctan\dfrac{0.5}{1}-\arctan\dfrac{0.5}{10}=-29.43^\circ$$

**Étape 4.** La sortie :

$$y(t)=2\cdot4.467\,\sin(0.5t-0.5136)=8.933\sin(0.5t-0.5136)$$

**Réponses** Rapport d’amplitude \|G(jω)\| = 4.467, Amplitude de la sortie = 8.933, Déphasage ∠G(jω) [°] = -29.43
<!-- END:exq_sine -->

![Vérification de la réponse permanente sinusoïdale](img/quiz-sine.fr.webp)

<a id="fig-quiz-sine"></a>**Figure 8.10** Le diagramme de Bode et l’onglet **Entrée sinusoïdale** après **Utiliser ce procédé** dans « Réponse permanente à une entrée sinusoïdale » (exercice numéro 1 ; *G*(*s*) = 5/((*s*+1)(0.1*s*+1)), *u* = 2 sin 0.5*t*). Numéros : ① le gain 13.0 dB en ω = 0.5 rad/s (\|*G*(*j*ω)\| = 4.47), ② la phase −29.4°, ③ le rapport d’amplitudes et le déphasage simulés (comme sur le diagramme de Bode).

#### Asymptotes du diagramme de Bode

- **Énoncé** : *L*(*s*) = *K*/*s*<sup>*m*</sup> (*m* = 0 ou 1) multiplié par deux premiers ordres et, une fois sur deux, une avance du premier ordre.
- **Réponses** : la pente aux basses fréquences, le gain [dB] de l’asymptote basse fréquence en ω = 1 rad/s, les pulsations de cassure (séparées par des virgules) et la pente aux hautes fréquences.
- **Méthode** : écrivez chaque facteur sous la forme (*s*/ω<sub>b</sub> + 1) : ω<sub>b</sub> est sa pulsation de cassure. L’asymptote basse fréquence est *K*/ω<sup>*m*</sup>, de pente −20*m* dB/déc et de gain 20 log<sub>10</sub>*K* en ω = 1. À chaque cassure, la pente change de −20 dB/déc pour un pôle et de +20 dB/déc pour un zéro.
- **Vérification** : après **Utiliser ce procédé**, comparez avec les asymptotes tracées sur le diagramme de Bode et l’onglet **Pulsations de cassure** en dessous (figure [8.11](#fig-quiz-asym)).

<!-- BEGIN:exq_asym -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Étape 1.** Écrire chaque facteur sous la forme (s/ωb + 1) = (Ts + 1) avec T = 1/ωb : les pulsations de cassure sont 0.1, 1, 5 rad/s.

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Étape 2.** Sous la plus basse pulsation de cassure, L(jω) ≈ K/(jω)^m : l’asymptote descend de 20m = 20 dB/déc et passe par 20 log₁₀ K = 40 dB à ω = 1 rad/s.

**Étape 3.** À chaque pulsation de cassure, la pente change de −20 dB/déc pour un pôle et de +20 dB/déc pour un zéro. La pente après chacune [dB/déc] :

$$\omega=0.1:\ -40,\quad \omega=1:\ -20,\quad \omega=5:\ -40$$

**Étape 4.** Au-dessus de la plus haute pulsation de cassure, la pente est de -40 dB/déc.

**Réponses** Pente aux basses fréquences [dB/déc] = -20, Gain de l’asymptote basse fréquence à ω = 1 rad/s [dB] = 40, Pulsations de cassure [rad/s] = 0.1, 1, 5, Pente aux hautes fréquences [dB/déc] = -40
<!-- END:exq_asym -->

![Vérification des asymptotes](img/quiz-asym.fr.webp)

<a id="fig-quiz-asym"></a>**Figure 8.11** Le diagramme de Bode avec la courbe **Asymptotes de L** et l’onglet **Pulsations de cassure** après **Utiliser ce procédé** dans « Asymptotes du diagramme de Bode » (exercice numéro 1 ; *L*(*s*) = 100(*s*+1)/(*s*(10*s*+1)(0.2*s*+1))). Numéros : ① la cassure à 0.1 rad/s (pente −20 → −40 dB/déc), ② la cassure à 1 rad/s (un zéro : −40 → −20), ③ la cassure à 5 rad/s (−20 → −40), ④ le tableau des cassures et des pentes.

#### Critère de stabilité de Nyquist

- **Énoncé** : *L*(*s*) et son diagramme de Nyquist (ω > 0 en trait plein avec des flèches, ω < 0 en tirets, −1 marqué) ; certaines boucles ont un pôle dans le demi-plan droit.
- **Réponses** : le nombre *P* de pôles en boucle ouverte dans le demi-plan droit, le nombre *N* de tours de −1 dans le sens horaire (ceux dans le sens trigonométrique comptent négativement) et le nombre *Z* = *N* + *P* de pôles en boucle fermée dans le demi-plan droit.
- **Méthode** : comptez *P* sur le dénominateur de *L*(*s*). Comptez *N* d’après les sens dans lesquels le diagramme traverse une demi-droite partant de −1 vers la droite. La boucle fermée est stable quand *Z* = 0.
- **Vérification** : après **Utiliser ce procédé**, comparez avec l’onglet **Critère de Nyquist** sous le diagramme de Nyquist.

<!-- BEGIN:exq_nyquist -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$L(s)=\dfrac{9.3}{(s-1)(s+6)}$$

**Étape 1.** Les pôles de L(s) sont -6, 1 : P = 1 d’entre eux sont dans le demi-plan droit.

**Étape 2.** Le tracé part de L(j0) = -1.55 et ne coupe le demi-axe réel négatif nulle part ailleurs ; comparez ce point à −1.

**Étape 3.** En suivant le tracé de ω = −∞ à ∞, il fait N = -1 tours de −1 dans le sens horaire (un nombre négatif : sens antihoraire).

**Étape 4.** Z = N + P = 0 : la boucle fermée est stable.

**Réponses** Pôles en boucle ouverte dans le demi-plan droit P = 1, Tours de −1 dans le sens horaire N = -1, Pôles en boucle fermée dans le demi-plan droit Z = 0
<!-- END:exq_nyquist -->

![L’exercice sur le critère de stabilité de Nyquist](img/quiz-nyquist.fr.webp)

<a id="fig-quiz-nyquist"></a>**Figure 8.12** L’énoncé et le graphique de l’exercice autocorrigé « Critère de stabilité de Nyquist » (exercice numéro 1). Numéros : ① l’énoncé *L*(*s*) (un pôle dans le demi-plan droit : *P* = 1), ② le point −1 (entouré une fois dans le sens trigonométrique : *N* = −1, *Z* = 0).

#### Marges de stabilité sur le diagramme de Bode

- **Énoncé** : le diagramme de Bode d’une boucle cachée (avec des lignes à 0 dB et −180°) ; le survol donne ω, le gain et la phase.
- **Réponses** : la marge de gain [dB] (à 1 dB près), la pulsation de phase −180°, la marge de phase [°] (à 3° près) et la pulsation de coupure (à 10 % près).
- **Méthode** : à la pulsation où le gain vaut 0 dB (coupure), lisez la phase et ajoutez 180° pour la marge de phase ; à la pulsation où la phase vaut −180°, lisez le gain et changez son signe pour la marge de gain.
- **Vérification** : après **Utiliser ce procédé**, comparez avec l’onglet **Marges de stabilité** sous le diagramme de Bode.

<!-- BEGIN:exq_margins -->
**Exemple** (exercice numéro 1)

**Énoncé**

La carte trace le diagramme de Bode de cette boucle (sans sa formule).

$$L(s)=\dfrac{8.5}{2.621s^{3} + 8.982s^{2} + 6.19s + 1}$$

**Étape 1.** Trouvez la pulsation de coupure en gain, où le gain vaut 0 dB : ωgc = 0.9843 rad/s.

**Étape 2.** La phase y vaut -155°, donc la marge de phase est 180° + (-155°) = 25.01°.

**Étape 3.** Trouvez la pulsation de coupure en phase, où la phase vaut −180° : ωpc = 1.537 rad/s.

**Étape 4.** Le gain y vaut -7.525 dB, donc la marge de gain est 0 dB − (-7.525 dB) = 7.525 dB.

**Réponses** Marge de gain [dB] = 7.525, Pulsation de croisement de phase ωpc [rad/s] = 1.537, Marge de phase [°] = 25.01, Pulsation de croisement de gain ωgc [rad/s] = 0.9843
<!-- END:exq_margins -->

![L’exercice sur les marges de stabilité sur le diagramme de Bode](img/quiz-margins.fr.webp)

<a id="fig-quiz-margins"></a>**Figure 8.13** Les graphiques de l’exercice autocorrigé « Marges de stabilité sur le diagramme de Bode » (exercice numéro 1). Numéros : ① la coupure (0 dB en ω = 0.984 rad/s), ② la phase en ce point, −155° (marge de phase 25.0°), ③ la pulsation de phase −180° (ω = 1.54 rad/s), ④ le gain en ce point, −7.53 dB (marge de gain 7.53 dB).

#### Règles de construction du lieu des racines

- **Énoncé** : une boucle telle que *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) avec ses pôles (×) et zéros (○).
- **Réponses** : le centre et les angles des asymptotes, les points de séparation et de rencontre sur l’axe réel, et le ω où le lieu coupe l’axe imaginaire avec son *K* (vide s’il ne le coupe pas). Plusieurs valeurs sont séparées par des virgules.
- **Méthode** : le centre est (somme des pôles − somme des zéros)/(*n* − *m*) et les angles 180°(2*k* + 1)/(*n* − *m*) ; les points de séparation sont les racines réelles de d*K*/d*s* = 0 situées sur le lieu ; le croisement se trouve avec le tableau de Routh.
- **Vérification** : après **Utiliser ce procédé**, comparez avec le lieu des racines de la carte des pôles et zéros et l’onglet **Règles du lieu** en dessous.

<!-- BEGIN:exq_locus -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$L(s)=\dfrac{K}{s(s+1)(s+2)(s+4)}$$

**Étape 1.** Pôles : -4, -2, -1, 0 ; zéros : —. Avec n − m = 4, le lieu a 4 asymptotes.

**Étape 2.** Le centre des asymptotes est (somme des pôles − somme des zéros)/(n − m) :

$$\sigma=\dfrac{-7-(0)}{4}=-1.75$$

**Étape 3.** Les angles des asymptotes sont (2k + 1)·180°/(n − m) : 45, 135, -135, -45°.

**Étape 4.** Points de séparation et de jonction : les racines de dK/ds = 0 avec K(s) = −D(s)/N(s) situées sur le lieu de l’axe réel : -3.326, -0.3927.

**Étape 5.** Remplacez s par jω dans D(s) + K N(s) = 0 (ou utilisez la ligne nulle du tableau de Routh) : les parties réelle et imaginaire s’annulent pour ω = 1.069 rad/s avec K = 14.69.

**Réponses** Centre des asymptotes σ = -1.75, Angles des asymptotes [°] = 45, 135, -135, -45, Points de séparation et de rencontre = -3.326, -0.3927, Croisement de l'axe imaginaire ω [rad/s] = 1.069, Gain K au croisement = 14.69
<!-- END:exq_locus -->

![L’exercice sur les règles de construction du lieu des racines](img/quiz-locus.fr.webp)

<a id="fig-quiz-locus"></a>**Figure 8.14** L’énoncé et le graphique de l’exercice autocorrigé « Règles de construction du lieu des racines » (exercice numéro 1). Numéros : ① l’énoncé *L*(*s*), ② l’un des pôles (×), −4. Les pôles sont 0, −1, −2 et −4, sans zéro.

#### Gain sur le lieu des racines

- **Énoncé** : le lieu des racines (*K* de 0 à ∞) de *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) ou *K*/(*s*(*s* + *a*)(*s* + *b*)(*s* + *c*)) et la droite d’un coefficient d’amortissement ζ (figure [8.15](#fig-quiz-rlgain)).
- **Réponses** : le pôle en boucle fermée *s* = σ + *j*ω<sub>d</sub> où la droite coupe le lieu (le plus proche de l’origine), et son gain *K* (à 3 % près).
- **Méthode** : la droite de ζ fait l’angle arccos ζ avec l’axe réel négatif. Cherchez le point de la droite où les angles des vecteurs issus des pôles totalisent 180° (condition des angles) ; *K* est le produit des distances des pôles à ce point (condition des modules \|*L*(*s*)\| = 1).
- **Vérification** : **Utiliser ce procédé** règle le correcteur P avec ce *K*, de sorte que la carte des pôles et zéros montre les pôles en boucle fermée sur la droite de ζ.

<!-- BEGIN:exq_rlgain -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$L(s)=\dfrac{K}{s(s+1)(s+3)(s+4)},\quad \zeta=0.4$$

**Étape 1.** Les pôles de coefficient d’amortissement ζ sont sur la droite issue de l’origine, à l’angle θ = arccos ζ = 66.4° de l’axe réel négatif :

$$s=r\left(-0.4+j\,0.9165\right),\quad r>0$$

**Étape 2.** La condition d’angle : les angles des pôles de L(s) vers s font au total 180°. En se déplaçant le long de la droite, elle est satisfaite en s = -0.2873 + j0.6583 :

$$\begin{gathered}\angle s+\angle (s+1)+\angle (s+3)+\angle (s+4)\\=113.6^\circ+42.7^\circ+13.6^\circ+10.1^\circ=180^\circ\end{gathered}$$

**Étape 3.** La condition de module \|L(s)\| = 1 : K est le produit des distances des pôles à s.

$$\begin{gathered}K=|s||(s+1)||(s+3)||(s+4)|\\=0.7182\cdot0.9702\cdot2.791\cdot3.771=7.335\end{gathered}$$

**Réponses** Partie réelle σ du pôle = -0.2873, Partie imaginaire ωd du pôle = 0.6583, Gain K = 7.335
<!-- END:exq_rlgain -->

![L’exercice sur le gain sur le lieu des racines](img/quiz-rlgain.fr.webp)

<a id="fig-quiz-rlgain"></a>**Figure 8.15** L’énoncé et le graphique de l’exercice autocorrigé « Gain sur le lieu des racines » (exercice numéro 1) : le lieu des racines (bleu) de *L*(*s*) et la droite ζ = 0.4 (tirets). Numéros : ① l’énoncé *L*(*s*) et ζ, ② l’intersection du lieu et de la droite (la réponse : le pôle −0.287 + *j*0.658 avec *K* = 7.33).

### 8.3 Exercices de conception

La carte **Exercices de conception** construit un procédé et un cahier des charges à partir du **Numéro de l’exercice**. Le tableau [8.3](#tab-kinds-design-task) liste les sortes.

| Sorte | Procédé et conditions | Cahier des charges | Exemple de conception |
|---|---|---|---|
| Spécifications de la réponse indicielle | un premier ordre avec retard pur, ou un second ou troisième ordre | dépassement, temps de réponse, erreur statique | PID (règle IMC) |
| Marges de stabilité et temps de réponse | comme ci-dessus | marge de phase, marge de gain, temps de réponse | PI (règle IMC) |
| Correcteur à avance et retard de phase | un procédé de classe 1 (un pôle à l’origine) | marge de phase, constante d’erreur de vitesse *K*<sub>v</sub> (l’erreur pour une rampe unitaire vaut 1/*K*<sub>v</sub>) | correcteur à avance de phase (section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)) |
| Rejet de perturbation | une perturbation en échelon à l’entrée du procédé une fois la réponse à la consigne établie | l’écart maximal et le temps de rétablissement après la perturbation, marge de phase | PID (règle CHR pour les perturbations) |
| Commande à deux degrés de liberté | la même perturbation ; le PID à deux degrés de liberté activé avec *b* = *c* = 1 | dépassement vis-à-vis de la consigne, écart et temps de rétablissement | le même PID avec les pondérations *b* et *c* = 0 |
| Stabilisation d’un procédé instable | lévitation magnétique ou pendule inversé avec des paramètres donnés ; le PID à deux degrés de liberté activé avec *b* = *c* = 1 | dépassement, temps de réponse, marge de phase | PID avec trois pôles en boucle fermée en −2*a*, avec les pondérations *b* et *c* = 0 |
| Saturation et anti-emballement | \|*u*\| ≤ *u*<sub>max</sub>, anti-emballement désactivé | dépassement, temps de réponse | PI (règle IMC) avec anti-emballement |

<a id="tab-kinds-design-task"></a>**Tableau 8.3** Les sortes d’exercices de conception (*a* : la grandeur du pôle instable)

1. **Préparer l’exercice** règle le procédé, une consigne en échelon unitaire, la durée de simulation, le cahier des charges et les conditions du tableau [8.3](#tab-kinds-design-task) (perturbation, saturation, PID à deux degrés de liberté). Le cahier des charges est affiché sur les graphiques comme avec **Cahier des charges**.
2. Concevez le correcteur, de n’importe quel type ; les aides du chapitre [7](#7-aides-à-la-conception) (réglage automatique, conception de correcteurs, balayage) peuvent être utilisées. Les pondérations du PID à deux degrés de liberté et l’anti-emballement peuvent être changés librement.
3. **Noter** vérifie la boucle fermée vis-à-vis de chaque spécification et affiche ✓ ou ✗ avec la valeur mesurée ; une boucle fermée instable échoue à toutes. La notation est refusée si le procédé, la consigne, la durée de simulation, la perturbation ou la saturation ne sont pas ceux de l’exercice.
4. Chaque exercice n’est proposé qu’après avoir vérifié que son exemple de conception du tableau [8.3](#tab-kinds-design-task) le satisfait ; **Afficher un exemple** règle ce correcteur.

![La carte des exercices de conception](img/task-card.fr.webp)

<a id="fig-task-card"></a>**Figure 8.16** L’exercice de conception « Spécifications de la réponse indicielle » (exercice numéro 2) : concevoir un correcteur pour le procédé 2e<sup>−2.5*s*</sup>/(5*s*+1) avec un dépassement d’au plus 23 %, un temps de réponse d’au plus 14 s et une erreur statique d’au plus 0.01. Numéros : ① numéro de l’exercice, ② procédé et cahier des charges, ③ Préparer l’exercice, ④ Noter, ⑤ Afficher un exemple.

Chaque exercice est présenté ci-dessous : ce qu’il demande, comment l’aborder et son exemple de conception.

#### Spécifications de la réponse indicielle

- **Tâche** : un premier ordre avec retard pur, ou un second ou troisième ordre, avec des limites sur le dépassement maximal, le temps de réponse et l’erreur statique (au plus 0.01).
- **Méthode** : l’erreur statique demande une action intégrale. Le dépassement et le temps de réponse s’équilibrent par la grandeur des gains ; plus le retard pur est long, moins on peut augmenter le gain. Le réglage automatique du chapitre [7](#7-aides-à-la-conception) (règle IMC et autres) est un bon point de départ (figure [8.17](#fig-task-time)).
- **Exemple de conception** : PID par la règle IMC.

<!-- BEGIN:ext_time -->
**Exemple** (exercice numéro 2)

**Énoncé**

$$P(s)=\dfrac{2}{5s+1}e^{-2.5s}$$

**Juste après Préparer l’exercice** : PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Évaluation :

- ✓ Dépassement maximal ≤ 23 % : 0 %
- ✗ Temps de réponse (±2 %) ≤ 14 s : Non établi
- ✗ Erreur statique \|e\| ≤ 0.01 : 0.3333

**L’exemple de conception** : PID ($K_P$ = 0.96, $K_I$ = 0.15, $K_D$ = 0.96, $N$ = 10). Évaluation :

- ✓ Dépassement maximal ≤ 23 % : 15.59 %
- ✓ Temps de réponse (±2 %) ≤ 14 s : 10.53 s
- ✓ Erreur statique \|e\| ≤ 0.01 : 2.979e-10
<!-- END:ext_time -->

![L’exemple de conception pour les spécifications de la réponse indicielle](img/task-time.fr.webp)

<a id="fig-task-time"></a>**Figure 8.17** La réponse temporelle de l’exemple de conception de l’exercice « Spécifications de la réponse indicielle » (exercice numéro 2 ; les tirets rouges sont les spécifications). Numéros : ① le pic 1.16, ② le dépassement maximal 15.6 % (au plus 23 % demandé), ③ le temps de réponse 10.5 s (au plus 14 s demandé).

#### Marges de stabilité et temps de réponse

- **Tâche** : les mêmes sortes de procédés, avec des limites sur la marge de phase, la marge de gain et le temps de réponse.
- **Méthode** : un gain plus élevé rend la réponse plus rapide et le temps de réponse plus court, mais consomme les marges de stabilité. Réglez en observant le diagramme de Bode et son onglet **Marges de stabilité** (figure [8.18](#fig-task-margins)).
- **Exemple de conception** : PI par la règle IMC.

<!-- BEGIN:ext_margins -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$P(s)=\dfrac{3}{2s+1}e^{-0.3s}$$

**Juste après Préparer l’exercice** : PI ($K_P$ = 1, $K_I$ = 0). Évaluation :

- ✓ Marge de phase ≥ 45° : 85.16°
- ✓ Marge de gain ≥ 5 dB : 11.38 dB
- ✗ Temps de réponse (±2 %) ≤ 4 s : Non établi

**L’exemple de conception** : PI ($K_P$ = 1.4, $K_I$ = 0.65). Évaluation :

- ✓ Marge de phase ≥ 45° : 54.97°
- ✓ Marge de gain ≥ 5 dB : 7.978 dB
- ✓ Temps de réponse (±2 %) ≤ 4 s : 2.334 s
<!-- END:ext_margins -->

![L’exemple de conception pour les marges de stabilité](img/task-margins.fr.webp)

<a id="fig-task-margins"></a>**Figure 8.18** Le diagramme de Bode de l’exemple de conception de l’exercice « Marges de stabilité et temps de réponse » (exercice numéro 1). Numéros : ① la coupure ω = 2.09 rad/s, ② la phase en ce point, −125° (marge de phase 55.0°), ③ la pulsation de phase −180° ω = 5.26 rad/s, ④ le gain en ce point, −7.98 dB (marge de gain 7.98 dB).

#### Correcteur à avance et retard de phase

- **Tâche** : un procédé de classe 1 (un pôle à l’origine), avec des limites sur la marge de phase et la constante d’erreur de vitesse *K*<sub>v</sub> (l’erreur pour une rampe unitaire vaut 1/*K*<sub>v</sub>). **Préparer l’exercice** règle le correcteur à avance de phase avec *K*<sub>c</sub> = 1, *T*<sub>1</sub> = 1, α = 1 (sans correction).
- **Méthode** : choisissez d’abord le gain *K*<sub>c</sub> pour *K*<sub>v</sub>. Avec ce gain, la marge de phase est insuffisante : ajoutez de la phase près de la coupure avec une avance de phase, ou baissez le gain aux hautes fréquences avec un retard de phase. La carte **Conception de correcteurs à avance et retard de phase** (section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)) aide. Les exercices sont construits pour que le gain seul ne suffise pas (figure [8.19](#fig-task-comp)).
- **Exemple de conception** : un correcteur à avance de phase conçu comme à la section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase).

<!-- BEGIN:ext_comp -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$P(s)=\dfrac{5}{s(0.5s+1)}$$

**Juste après Préparer l’exercice** : Correcteur à avance et retard de phase ($K_c$ = 1, $T_1$ = 1, α = 1). Évaluation :

- ✗ Marge de phase ≥ 45° : 34.93°
- ✗ Kv ≥ 50 : 5

**L’exemple de conception** : Correcteur à avance et retard de phase ($K_c$ = 10, $T_1$ = 0.15, α = 0.18). Évaluation :

- ✓ Marge de phase ≥ 45° : 51.56°
- ✓ Kv ≥ 50 : 50
<!-- END:ext_comp -->

![L’exemple de correcteur à avance de phase](img/task-comp.fr.webp)

<a id="fig-task-comp"></a>**Figure 8.19** Le diagramme de Bode de l’exemple de conception de l’exercice « Correcteur à avance et retard de phase » (exercice numéro 1 ; *P*(*s*) = 5/(*s*(0.5*s*+1)), *K*<sub>v</sub> ≥ 50). Le gain *K*<sub>c</sub> = 10 seul ne laisse qu’une marge de phase de 11.4° à la coupure 9.90 rad/s. Numéros : ① la coupure avec l’avance de phase, ω = 15.1 rad/s, ② la phase en ce point, −128.4° (marge de phase 51.6° ; au moins 45° demandé), ③ l’onglet des marges de stabilité.

#### Rejet de perturbation

- **Tâche** : une perturbation en échelon *d* = 0.5 entre à l’entrée du procédé à *t*<sub>d</sub>, une fois la réponse à la consigne établie. Limites sur l’écart maximal de *y*, le temps de rétablissement (retour à moins de 2 % de *r*) et la marge de phase.
- **Méthode** : la perturbation atteint la sortie à travers *P*/(1 + *CP*). Un gain plus élevé réduit l’écart mais consomme de la marge de phase ; l’action intégrale ramène l’écart à 0, et une action intégrale plus forte rétablit plus vite. L’écart et le temps de rétablissement sont affichés dans l’onglet **Indicateurs de réponse** sous la réponse temporelle (figure [8.20](#fig-task-dist)).
- **Exemple de conception** : PID par la règle CHR pour les perturbations.

<!-- BEGIN:ext_dist -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$P(s)=\dfrac{3}{(2s+1)(0.42s+1)}$$

une perturbation échelon *d* = 0.5 à l’entrée du procédé à 20 s

**Juste après Préparer l’exercice** : PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Évaluation :

- ✓ Marge de phase ≥ 20° : 84.65°
- ✗ Écart maximal dû à la perturbation ≤ 0.15 : 0.3987
- ✗ Temps de rétablissement après la perturbation ≤ 2.5 s : —

**L’exemple de conception** : PID ($K_P$ = 4.3, $K_I$ = 8.2, $K_D$ = 0.4, $N$ = 10). Évaluation :

- ✓ Marge de phase ≥ 20° : 29.81°
- ✓ Écart maximal dû à la perturbation ≤ 0.15 : 0.09605
- ✓ Temps de rétablissement après la perturbation ≤ 2.5 s : 1.743 s
<!-- END:ext_dist -->

![L’exemple de conception pour le rejet de perturbation](img/task-dist.fr.webp)

<a id="fig-task-dist"></a>**Figure 8.20** La réponse temporelle de l’exercice « Rejet de perturbation » (exercice numéro 1 ; la perturbation *d* = 0.5 à *t* = 20 s) : en gris, le correcteur P (*K*<sub>P</sub> = 1) juste après Préparer l’exercice ; en bleu, l’exemple de PID. Numéros : ① avec *K*<sub>P</sub> = 1, un écart de 0.40 subsiste (pas d’action intégrale pour le ramener), ② avec l’exemple, l’écart vaut 0.096 (au plus 0.15 demandé), ③ l’écart maximal, ④ le temps de rétablissement 1.75 s (au plus 2.5 s demandé).

#### Commande à deux degrés de liberté

- **Tâche** : la perturbation de l’exercice précédent, plus une limite sur le dépassement vis-à-vis de la consigne. **Préparer l’exercice** active le PID à deux degrés de liberté avec *b* = *c* = 1.
- **Méthode** : un PID réglé pour la perturbation dépasse fortement la consigne. Les pondérations de consigne *b* (proportionnelle) et *c* (dérivée) ne changent que le chemin de la consigne *C*<sub>r</sub>(*s*), pas la rétroaction *C*(*s*) ; elles réduisent donc le dépassement et laissent la réponse à la perturbation inchangée (figure [8.21](#fig-task-tdof)). Avec *b* = *c* = 1, l’exercice n’est pas réussi.
- **Exemple de conception** : le PID pour la perturbation avec le *b* qui donne le plus petit dépassement et *c* = 0.

<!-- BEGIN:ext_tdof -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$P(s)=\dfrac{2}{(3s+1)(0.64s+1)(0.2s+1)}$$

une perturbation échelon *d* = 0.5 à l’entrée du procédé à 50 s, le PID à deux degrés de liberté activé avec *b* = *c* = 1

**Juste après Préparer l’exercice** : PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Évaluation :

- ✓ Dépassement maximal ≤ 15 % : 0 %
- ✗ Écart maximal dû à la perturbation ≤ 0.15 : 0.3533
- ✗ Temps de rétablissement après la perturbation ≤ 5 s : —

**L’exemple de conception** : PID ($K_P$ = 4.2, $K_I$ = 3.4, $K_D$ = 0.92, $N$ = 10, $b$ = 0, $c$ = 0). Évaluation :

- ✓ Dépassement maximal ≤ 15 % : 9.51 %
- ✓ Écart maximal dû à la perturbation ≤ 0.15 : 0.1087
- ✓ Temps de rétablissement après la perturbation ≤ 5 s : 3.683 s
<!-- END:ext_tdof -->

![La réponse temporelle de l’exercice à deux degrés de liberté](img/task-tdof.fr.webp)

<a id="fig-task-tdof"></a>**Figure 8.21** La réponse temporelle de l’exercice « Commande à deux degrés de liberté » (exercice numéro 1) : en gris, le PID avec *b* = *c* = 1 ; en bleu, l’exemple de conception (*b* = 0, *c* = 0). Numéros : ① un dépassement d’environ 51 % avec *b* = *c* = 1, ② environ 10 % avec les pondérations (au plus 15 % demandé), ③ la même réponse à la perturbation à *t* = 50 s (la rétroaction est inchangée).

#### Stabilisation d’un procédé instable

- **Tâche** : stabiliser le modèle physique de lévitation magnétique ou de pendule inversé, avec des paramètres donnés, avec des limites sur le dépassement et le temps de réponse de la réponse indicielle et sur la marge de phase. **Préparer l’exercice** règle le modèle avec ces paramètres et le PID à deux degrés de liberté avec *b* = *c* = 1.
- **Méthode** : *P*(*s*) = *b*/(*s*<sup>2</sup> − *a*<sup>2</sup>) a le pôle *a* dans le demi-plan droit, qu’aucun correcteur P ou PI ne peut stabiliser : l’action dérivée doit ajouter de la phase. Les zéros du PID stabilisant font fortement dépasser la réponse indicielle, et les pondérations à deux degrés de liberté réduisent ce dépassement. Vérifiez sur la carte des pôles et zéros que tous les pôles en boucle fermée sont dans le demi-plan gauche pendant le réglage (figure [8.22](#fig-task-unstable)).
- **Exemple de conception** : PID avec trois pôles en boucle fermée en −2*a*, avec les pondérations *b* et *c* = 0.

<!-- BEGIN:ext_unstable -->
**Exemple** (exercice numéro 1)

**Énoncé**

Pendule inversé sur chariot (angle): Masse du chariot $M$ [kg] = 2, Masse du pendule $m$ [kg] = 0.2, Longueur du pendule $l$ [m] = 0.5

$$P(s)=\dfrac{1}{s^{2} - 21.58}$$

le PID à deux degrés de liberté activé avec *b* = *c* = 1

**Juste après Préparer l’exercice** : PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Évaluation :

la boucle fermée est instable (tout échoue)

- ✗ Dépassement maximal ≤ 5 % : 21080 %
- ✗ Temps de réponse (±2 %) ≤ 0.7 s : Non établi
- ✗ Marge de phase ≥ 45° : ∞

**L’exemple de conception** : PID ($K_P$ = 280, $K_I$ = 800, $K_D$ = 28, $N$ = 93, $b$ = 0.4, $c$ = 0). Évaluation :

- ✓ Dépassement maximal ≤ 5 % : 0.4061 %
- ✓ Temps de réponse (±2 %) ≤ 0.7 s : 0.537 s
- ✓ Marge de phase ≥ 45° : 54.39°
<!-- END:ext_unstable -->

![L’exemple de conception pour le procédé instable](img/task-unstable.fr.webp)

<a id="fig-task-unstable"></a>**Figure 8.22** La réponse temporelle de l’exercice « Stabilisation d’un procédé instable » (exercice numéro 1 ; le pendule inversé, *P*(*s*) = 1/(*s*<sup>2</sup> − 21.58)) : en gris, l’exemple de PID avec *b* = *c* = 1 ; en bleu, l’exemple de conception (*b* = 0.4, *c* = 0). Numéros : ① un dépassement de 30.2 % avec *b* = *c* = 1, ② 0.4 % avec les pondérations, ③ le dépassement maximal (au plus 5 % demandé).

#### Saturation et anti-emballement

- **Tâche** : l’entrée est limitée à \|*u*\| ≤ *u*<sub>max</sub> (1.2 fois sa valeur permanente 1/*K*), avec des limites sur le dépassement maximal et le temps de réponse. **Préparer l’exercice** désactive l’anti-emballement.
- **Méthode** : tant que l’entrée est saturée, l’intégrale continue de croître (emballement), et la réponse dépasse et s’établit tard. L’anti-emballement de la carte **Saturation de l’actionneur** arrête l’intégration tant que l’entrée est saturée. Un gain plus faible réduit aussi le dépassement, mais rend la réponse plus lente. Le graphique de la commande *u* montre combien de temps elle reste saturée (figure [8.23](#fig-task-sat)).
- **Exemple de conception** : PI par la règle IMC avec anti-emballement ; le même PI échoue sans lui.

<!-- BEGIN:ext_sat -->
**Exemple** (exercice numéro 1)

**Énoncé**

$$P(s)=\dfrac{1}{(2s+1)(0.45s+1)(0.14s+1)}$$

la commande limitée à \|*u*\| ≤ 1.2, sans anti-emballement

**Juste après Préparer l’exercice** : PI ($K_P$ = 1, $K_I$ = 0). Évaluation :

- ✓ Dépassement maximal ≤ 5 % : 0 %
- ✗ Temps de réponse (±2 %) ≤ 15 s : Non établi

**L’exemple de conception** : PI ($K_P$ = 4.2, $K_I$ = 1.3, Anti-emballement (intégration conditionnelle)). Évaluation :

- ✓ Dépassement maximal ≤ 5 % : 0 %
- ✓ Temps de réponse (±2 %) ≤ 15 s : 10.92 s
<!-- END:ext_sat -->

![L’exemple de conception avec anti-emballement](img/task-sat.fr.webp)

<a id="fig-task-sat"></a>**Figure 8.23** La réponse temporelle de l’exercice « Saturation et anti-emballement » (exercice numéro 1 ; \|*u*\| ≤ 1.2) : en gris, l’exemple de PI sans anti-emballement ; en bleu, avec. Numéros : ① sans anti-emballement, un dépassement de 17.3 % (au plus 5 % demandé), ② l’entrée reste à sa limite 1.2, ③ le temps de réponse 10.9 s (au plus 15 s demandé ; 15.9 s sans).

## 9. Enregistrer et partager

### 9.1 Enregistrer un scénario

La carte **Fichier › Enregistrer et charger** enregistre tous les réglages comme **scénario**, avec un nom et une tâche ou remarque (affichée au chargement). La disposition peut aussi être enregistrée, et vous choisissez de l’appliquer ou non au chargement. Le tableau [9.1](#tab-buttons-saving-loading) liste les boutons.

| Bouton | Rôle |
|---|---|
| Enregistrer dans ce navigateur | enregistre dans ce navigateur ; charger ou supprimer depuis la liste en dessous |
| Enregistrer dans un fichier / Charger depuis un fichier | un fichier .json à garder ou à distribuer (un fichier de plusieurs scénarios peut aussi être chargé) |
| Copier comme texte / Charger depuis un texte | du texte à coller dans un message ou un document, et retour |
| Copier le lien | un lien qui ouvre la page avec le scénario (quand la page est servie directement) |

<a id="tab-buttons-saving-loading"></a>**Tableau 9.1** Les boutons d’enregistrement et de chargement

![La carte d’enregistrement et de chargement](img/scen-card.fr.webp)

<a id="fig-scen-card"></a>**Figure 9.1** La carte « Enregistrer et charger ». Saisissez en haut un nom et une tâche ou remarque pour enregistrer ; chargez un scénario d’entraînement depuis **Exemples** en dessous. Numéros : ① nom, ② Enregistrer dans ce navigateur, ③ Copier le lien, ④ Enregistrer dans un fichier, ⑤ listes des scénarios enregistrés et des exemples.


La liste **Exemples** contient des scénarios d’entraînement (chapitre [10](#10-faire-les-exercices)). En charger un affiche sa tâche au-dessus des graphiques.

### 9.2 Distribuer en cours

- **Lien** : une fois la tâche réglée, appuyez sur **Copier le lien** et partagez-le par la plateforme d’enseignement ou un message. Ouvrir le lien montre les mêmes réglages avec la tâche et la remarque. Les réglages sont dans l’adresse après `#`, qui n’est pas envoyée au serveur.
- **Fichier** : enregistrez plusieurs scénarios dans un même fichier .json à distribuer ; les étudiants le chargent avec **Charger depuis un fichier**.
- **Texte** : collez un réglage court dans un document avec **Copier comme texte** ; les étudiants l’utilisent avec **Charger depuis un texte**.
- **Numéro de l’exercice** : les exercices et exercices de conception sont fixés par leur numéro, de sorte que « Exercices autocorrigés, Tableau de Routh, numéro 12 » donne à tous le même énoncé.

## 10. Faire les exercices

Le simulateur est livré avec quatre scénarios d’entraînement. Appuyez sur **Charger** dans la liste **Exemples** de **Fichier › Enregistrer et charger** ; la tâche apparaît au-dessus des graphiques. Les nombres ci-dessous sont ceux qu’affiche le simulateur pour les réglages décrits (arrondis). Les scénarios des sections [10.5](#105-exercice-5--un-procédé-à-déphasage-non-minimal-et-la-limite-de-rapidité) à [10.9](#109-exercice-9--régulation-de-niveau-de-deux-réservoirs) ne sont pas dans la liste ; saisissez leurs réglages à la main. Les sections [10.6](#106-exercice-6--asservissement-en-angle-dun-moteur-à-courant-continu) à [10.9](#109-exercice-9--régulation-de-niveau-de-deux-réservoirs) utilisent les modèles physiques (section [4.1](#41-procédé-ps)) comme procédé, pour voir comment les paramètres physiques agissent sur la réponse et la conception.

Avant de commencer, choisissez **Afficher le cahier des charges sur les graphiques** dans **Analyse et conception › Cahier des charges** et ajoutez les graphiques nécessaires depuis **Graphiques**. Pour comparer avec la réponse avant une modification, appuyez d’abord sur **Fichier › Comparer et réinitialiser › Garder la réponse actuelle**.

### 10.1 Exercice 1 : correcteur PID d’un procédé du troisième ordre

Procédé 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Cahier des charges : dépassement d’au plus 12 %, temps de réponse d’au plus 10 s, marge de phase d’au moins 45° (et marge de gain d’au moins 6 dB).

**Correcteur et structure du système** : un correcteur PID, avec un filtre du premier ordre de coefficient *N* sur la dérivée (*N* = 20, valeur par défaut) :

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s^2+(K_PN+K_I)s+K_IN}{s(s+N)}
$$

Avec les premiers réglages, *C*(*s*) = 1 + 0.3/*s* + 10*s*/(*s* + 20) = (11*s*<sup>2</sup> + 20.3*s* + 6)/(*s*(*s* + 20)). Le système est une boucle de rétroaction à un degré de liberté (figure [10.1](#fig-diag-ex1)).

![Le schéma-bloc de l’exercice 1](img/diag-ex1.fr.webp)

<a id="fig-diag-ex1"></a>**Figure 10.1** Le schéma-bloc de l’exercice 1 (panneau **Schéma-bloc**). L’écart *e* = *r* − *y* entre dans *C*(*s*), dont la sortie *u* attaque *P*(*s*).

1. Ajoutez le **Diagramme de Bode**. Au départ, le dépassement est de 0 % et la marge de phase d’environ 88°, mais le temps de réponse est d’environ 15 s (✗) : stable mais lent. La figure [10.2](#fig-ex1-bode) montre le diagramme de Bode et les marges.

![Une figure de l’exercice 1](img/ex1-bode.fr.webp)

<a id="fig-ex1-bode"></a>**Figure 10.2** Le diagramme de Bode de *L*(*j*ω) avec le premier réglage (*K*<sub>I</sub> = 0.3) et l’onglet **Marges de stabilité**. Numéros : ① pulsation de coupure ω<sub>gc</sub> ≈ 0.36 rad/s (gain 0 dB), ② la phase en ce point, environ −92° (marge de phase environ 88° = 180° − 92°), ③ pulsation de phase −180° ω<sub>pc</sub> ≈ 4.9 rad/s, ④ le gain en ce point, environ −33 dB (marge de gain environ 33 dB), ⑤ liste des marges.

2. Augmentez *K*<sub>I</sub> de 0.3 à 0.4. Le temps de réponse devient environ 8.4 s et toutes les spécifications sont ✓ (marge de phase environ 76°, figure [10.3](#fig-ex1-time)).

![Réponse temporelle de l’exercice 1](../../src/help-img/ex1-time.fr.webp)

<a id="fig-ex1-time"></a>**Figure 10.3** *K*<sub>I</sub> = 0.4 (bleu) face au premier réglage *K*<sub>I</sub> = 0.3 (gris, gardé). La ligne rouge en tirets est la limite de dépassement, les lignes vertes en pointillés la bande de réponse. Les indicateurs sous le graphique reçoivent ✓.

3. Comparez avec les règles de réglage (**Analyse et conception › Réglage automatique (règles de réglage)**, type de correcteur PID, **Appliquer au correcteur**). Le tableau [10.1](#tab-exercise-1-tuning-rules) donne les résultats.

| Règle | Dépassement | Temps de réponse | Marge de phase |
|---|---|---|---|
| Ziegler–Nichols (réponse indicielle) | environ 55 % | environ 13 s | environ 21° |
| CHR (consigne, 0 % de dépassement) | environ 11 % | environ 7.3 s | environ 52° |
| IMC | environ 15 % | environ 11 s | environ 48° |

<a id="tab-exercise-1-tuning-rules"></a>**Tableau 10.1** Exercice 1 : comparaison des règles de réglage du PID

Seul CHR (consigne, 0 % de dépassement) satisfait toutes les spécifications (son dépassement d’environ 11 % reste sous la limite de 12 %). Ziegler–Nichols vise une réponse rapide avec un rapport d’amortissement d’un quart, d’où un grand dépassement et une faible marge de phase.

### 10.2 Exercice 2 : correcteur PI d’un procédé à retard pur

Procédé *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Cahier des charges : marge de phase d’au moins 60°, marge de gain d’au moins 6 dB, pic de sensibilité Ms d’au plus 1.6.

**Correcteur et structure du système** : un correcteur PI :

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_Ps+K_I}{s}
$$

Avec les premiers réglages, *C*(*s*) = (0.5*s* + 0.2)/*s*, et avec le réglage choisi à l’étape 2, (0.7*s* + 0.4)/*s*. Le procédé a un retard pur : *P*(*s*) = e<sup>−*s*</sup>/(2*s* + 1) (figure [10.4](#fig-diag-ex2)).

![Le schéma-bloc de l’exercice 2](img/diag-ex2.fr.webp)

<a id="fig-diag-ex2"></a>**Figure 10.4** Le schéma-bloc de l’exercice 2 : la même structure que l’exercice 1, avec un retard pur dans *P*(*s*).

1. Ajoutez le **Diagramme de Bode** et le **Diagramme de Nyquist** (avec le cercle 1/Ms). Les marges sont grandes (marge de phase environ 83°, Ms environ 1.22) mais la réponse est lente (temps de réponse environ 19 s).
2. Réglez *K*<sub>P</sub> = 0.7, puis cochez **Analyse et conception › Balayage de paramètre**, choisissez *K*<sub>I</sub> et entrez les valeurs `0.2, 0.3, 0.4, 0.5, 0.6`. Une courbe de couleur propre est superposée pour chaque valeur, et le tableau du balayage les compare (figure [10.6](#fig-ex2-table)). La figure [10.5](#fig-ex2-time) compare la réponse temporelle avec *K*<sub>I</sub> = 0.4 et le premier réglage.

![Une figure de l’exercice 2](img/ex2-time.fr.webp)

<a id="fig-ex2-time"></a>**Figure 10.5** *K*<sub>P</sub> = 0.7, *K*<sub>I</sub> = 0.4 (bleu) face au premier réglage *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2 (gris, gardé). Numéros : ① la réponse lente du premier réglage (temps de réponse environ 19 s), ② la réponse plus rapide (dépassement environ 2.5 %), ③ temps de réponse (environ 8.8 s).


![Le tableau du balayage](../../src/help-img/ex2-table.fr.webp)

<a id="fig-ex2-table"></a>**Figure 10.6** Le tableau du balayage (*K*<sub>P</sub> = 0.7). PM est la marge de phase, GM la marge de gain ; la dernière colonne indique si toutes les spécifications sont satisfaites.

Avec *K*<sub>I</sub> = 0.4, le temps de réponse est d’environ 8.8 s, la marge de phase d’environ 64° et Ms de 1.41. À partir de 0.5, la marge de phase passe sous 60° (environ 55°), et à 0.6 Ms dépasse aussi 1.6 (1.70). 0.2 satisfait toutes les spécifications mais est lent (environ 22 s). Plus *K*<sub>I</sub> est grand, plus la courbe de Nyquist s’approche de −1 (figure [10.7](#fig-ex2-nyq)). Cliquez sur la ligne de 0.4 pour l’utiliser : c’est le réglage le plus rapide qui satisfait toutes les spécifications.

![Le diagramme de Nyquist balayé](../../src/help-img/ex2-nyq.fr.webp)

<a id="fig-ex2-nyq"></a>**Figure 10.7** Le diagramme de Nyquist près de −1 (agrandi avec la molette). Le cercle violet a le rayon 1/Ms du réglage actuel, le cercle vert en pointillés celui de la spécification Ms = 1.6.

3. Pour comparaison, parmi les règles de réglage du PI, Ziegler–Nichols (réponse indicielle) donne Ms environ 2.3 et une marge de gain d’environ 5.7 dB (✗), CHR (consigne, 0 % de dépassement) satisfait tout mais est plus lent (environ 12 s), et IMC donne Ms environ 2.0 (✗).

### 10.3 Exercice 3 : pondération de consigne (PID à deux degrés de liberté)

Procédé *e*<sup>−0.5*s*</sup>/(*s*+1), un PID à deux degrés de liberté réglé pour le rejet de perturbation (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), pondérations *b* = *c* = 1, et une perturbation *d* = 0.5 à partir de *t* = 15 s. Spécification : dépassement d’au plus 10 %.

**Correcteur et structure du système** : un PID à deux degrés de liberté, avec les pondérations *b* et *c* sur la consigne dans les termes proportionnel et dérivé :

$$
u=K_P(br-y)+\frac{K_I}{s}(r-y)+\frac{K_DNs}{s+N}(cr-y)
$$

Il se décompose en un chemin de la consigne *C*<sub>r</sub>(*s*) et un chemin de rétroaction *C*(*s*) : *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*), avec

$$
C_r(s)=bK_P+\frac{K_I}{s}+c\,\frac{K_DNs}{s+N},\qquad C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}
$$

Avec *b* = *c* = 1, *C*<sub>r</sub> = *C* : le PID habituel. Avec *b* = 0.7 et *c* = 0 (étape 2), *C*<sub>r</sub>(*s*) = 1.33 + 1.583/*s*, tandis que *C*(*s*) = 1.9 + 1.583/*s* + 7.98*s*/(*s* + 20) ne change pas. La perturbation *d* entre à l’entrée du procédé (figure [10.8](#fig-diag-ex3)). Les marges de stabilité et la réponse à la perturbation ne dépendent que du chemin de rétroaction *C*(*s*), donc les pondérations ne les changent pas (étapes 3 et 4).

![Le schéma-bloc de l’exercice 3](img/diag-ex3.fr.webp)

<a id="fig-diag-ex3"></a>**Figure 10.8** Le schéma-bloc de l’exercice 3 : la consigne passe par *C*<sub>r</sub>(*s*) et la sortie par *C*(*s*) avant d’être additionnées, et la perturbation *d* entre à l’entrée de *P*(*s*).

1. La réponse indicielle dépasse d’environ 19 % (✗, ligne grise de la figure [10.9](#fig-ex3-time)). Après *t* = 15 s, la perturbation provoque un écart maximal d’environ 0.21 avec un temps de rétablissement d’environ 3.2 s.
2. Dans **Système › Correcteur C(s)**, réglez *b* = 0.7 et *c* = 0. Le dépassement tombe à environ 0.3 % (✓, ligne bleue de la figure [10.9](#fig-ex3-time)). Avec *b* = 0.5, il est presque nul, mais la réponse est plus lente (temps de réponse environ 2.4 s → environ 3.6 s).
3. Observez la réponse à la perturbation après *t* = 15 s : l’écart maximal, le temps de rétablissement et les marges de stabilité ne changent pas. Les pondérations n’agissent que sur le chemin de la consigne (*C*<sub>r</sub>), pas sur la rétroaction. Sur le diagramme de Bode aussi, *G*<sub>yr</sub> change et *G*<sub>yd</sub> non.

![Réponse temporelle de l’exercice 3](../../src/help-img/ex3-time.fr.webp)

<a id="fig-ex3-time"></a>**Figure 10.9** *b* = 0.7, *c* = 0 (bleu) face à *b* = *c* = 1 (gris, gardé). Le dépassement vis-à-vis de la consigne a disparu, et les deux réponses à la perturbation après *t* = 15 s coïncident.

4. Aucun choix de *b* et *c* ne porte la marge de gain (environ 4.9 dB) à 6 dB : elle est fixée par les gains de la rétroaction.

### 10.4 Exercice 4 : stabiliser un procédé instable

Procédé 1/(*s*−1), correcteur P (*K*<sub>P</sub> = 0.5). Spécification : coefficient d’amortissement ζ d’au moins 0.5.

**Correcteur et structure du système** : correcteur P *C*(*s*) = *K*<sub>P</sub> = 0.5 au départ, correcteur PI à l’étape 3 :

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

Avec *K*<sub>P</sub> = 3 et *K*<sub>I</sub> = 2, *C*(*s*) = (3*s* + 2)/*s*. Le correcteur PI a un pôle à l’origine et le zéro −*K*<sub>I</sub>/*K*<sub>P</sub> (la cause du dépassement à l’étape 4). La structure est celle de l’exercice 1 (figure [10.10](#fig-diag-ex4)).

![Le schéma-bloc de l’exercice 4](img/diag-ex4.fr.webp)

<a id="fig-diag-ex4"></a>**Figure 10.10** Le schéma-bloc de l’exercice 4, avec le procédé instable *P*(*s*) = 1/(*s* − 1).

1. La sortie croît sans limite : la boucle fermée est instable. Ajoutez la **Carte des pôles et zéros** : le pôle en boucle fermée est dans le demi-plan droit (figure [10.11](#fig-ex4-pz)), et la remarque donne la plage stable du facteur de gain, *k* > 2, soit *K*<sub>P</sub> > 1.

![Carte des pôles et zéros de l’exercice 4](../../src/help-img/ex4-pz.fr.webp)

<a id="fig-ex4-pz"></a>**Figure 10.11** Correcteur P (*K*<sub>P</sub> = 0.5) : le pôle en boucle fermée (●) en +0.5 se trouve dans le demi-plan droit (ombré). L’onglet **Plages de gain** montre la plage stable *k* > 2.

2. Cliquez sur un point du lieu des racines à gauche de l’origine, ou réglez *K*<sub>P</sub> = 2 : la boucle est stable, mais la sortie se stabilise à 2, pas à 1 ; avec *K*<sub>P</sub> = 5, à 1.25. Avec un correcteur P, la valeur finale vaut *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), jamais 1. La figure [10.12](#fig-ex4-time-p) montre les réponses avec *K*<sub>P</sub> = 2 et 5.

![Une figure de l’exercice 4](img/ex4-time-p.fr.webp)

<a id="fig-ex4-time-p"></a>**Figure 10.12** Correcteur P avec *K*<sub>P</sub> = 2 (bleu) et *K*<sub>P</sub> = 5 (gris, gardé). Numéros : ① valeur finale 2 avec *K*<sub>P</sub> = 2, ② valeur finale 1.25 avec *K*<sub>P</sub> = 5, ③ la consigne 1. La valeur finale *K*<sub>P</sub>/(*K*<sub>P</sub> − 1) n’atteint jamais 1.

3. Passez au **Correcteur PI** avec *K*<sub>P</sub> = 3 et *K*<sub>I</sub> = 2. Les pôles en boucle fermée sont −1 ± *j* (ζ ≈ 0.71, ✓), l’erreur statique est nulle et le temps de réponse d’environ 3.3 s (figure [10.13](#fig-ex4-time)).

![Réponse temporelle de l’exercice 4 avec correcteur PI](../../src/help-img/ex4-time.fr.webp)

<a id="fig-ex4-time"></a>**Figure 10.13** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2) : la sortie se stabilise à 1. Le grand dépassement vient du zéro du correcteur (étape suivante).

4. Essayez aussi *K*<sub>I</sub> = 1 : les pôles se rejoignent en −1 (ζ = 1), pourtant le dépassement reste d’environ 45 %. Il ne vient pas des pôles mais du zéro du correcteur −*K*<sub>I</sub>/*K*<sub>P</sub>. La figure [10.14](#fig-ex4-time-ki) le superpose à la réponse avec *K*<sub>I</sub> = 2.

![Une figure de l’exercice 4](img/ex4-time-ki.fr.webp)

<a id="fig-ex4-time-ki"></a>**Figure 10.14** Correcteur PI (*K*<sub>P</sub> = 3) avec *K*<sub>I</sub> = 1 (bleu) et *K*<sub>I</sub> = 2 (gris, gardé). Numéros : ① dépassement avec *K*<sub>I</sub> = 2, ② dépassement avec *K*<sub>I</sub> = 1 (à peu près aussi haut, bien que les pôles coïncident en −1 avec ζ = 1), ③ dépassement (environ 45 %).


### 10.5 Exercice 5 : un procédé à déphasage non minimal et la limite de rapidité

Procédé **Modèles physiques › Déphasage non minimal (réponse inverse)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (valeurs par défaut *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), correcteur PI. On voit comment le zéro du demi-plan droit *s* = 1/τ limite la rapidité de la boucle.

![La figure du modèle physique](img/model-nmp.fr.webp)

<a id="fig-model-nmp"></a>**Figure 10.15** La figure du modèle physique « Déphasage non minimal (réponse inverse) » : après un échelon de l’entrée *u*, la sortie *y* part d’abord dans le mauvais sens, puis se dirige vers sa valeur finale.

**Établissement de la fonction de transfert** : dans ce modèle, l’entrée agit sur la sortie par deux chemins de signes opposés. Un petit effet négatif rapide (gain *K*<sub>b</sub>, constante de temps *T*<sub>2</sub>) est soustrait d’un grand effet positif lent (gain *K*<sub>a</sub>, constante de temps *T*<sub>1</sub>) :

$$
P(s)=\frac{K_a}{T_1s+1}-\frac{K_b}{T_2s+1}=\frac{(K_aT_2-K_bT_1)s+(K_a-K_b)}{(T_1s+1)(T_2s+1)}
$$

Choisir *K*<sub>a</sub> − *K*<sub>b</sub> = *K* (la valeur finale) et *K*<sub>a</sub>*T*<sub>2</sub> − *K*<sub>b</sub>*T*<sub>1</sub> = −*K*τ donne *K*<sub>a</sub> = *K*(*T*<sub>1</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) et *K*<sub>b</sub> = *K*(*T*<sub>2</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>), et la forme

$$
P(s)=\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

Son zéro *s* = 1/τ est dans le demi-plan droit. Par le théorème de la valeur initiale, la réponse indicielle commence avec la pente lim<sub>*s*→∞</sub> *sP*(*s*) = −*K*τ/(*T*<sub>1</sub>*T*<sub>2</sub>) < 0 : la sortie part d’abord dans le mauvais sens.

**Correcteur et structure du système** : un correcteur PI, écrit de façon à faire apparaître le zéro −*K*<sub>I</sub>/*K*<sub>P</sub> :

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

$$
L(s)=C(s)P(s)=\frac{K_P(s+K_I/K_P)}{s}\cdot\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

À l’étape 1, *C*(*s*) = (0.5*s* + 0.3)/*s*. L’étape 3 garde le rapport *K*<sub>I</sub>/*K*<sub>P</sub> = 0.5, de sorte que le zéro reste en −0.5 et que seul le gain *K*<sub>P</sub> change. La structure est celle de l’exercice 1 (figure [10.16](#fig-diag-ex5)).

![Le schéma-bloc de l’exercice 5](img/diag-ex5.fr.webp)

<a id="fig-diag-ex5"></a>**Figure 10.16** Le schéma-bloc de l’exercice 5, avec un zéro du demi-plan droit dans *P*(*s*).

1. Choisissez le procédé, puis **Correcteur PI** avec *K*<sub>P</sub> = 0.5 et *K*<sub>I</sub> = 0.3. La réponse indicielle part d’abord dans le mauvais sens (jusqu’à environ −0.13) avant d’aller vers 1. La marge de phase est d’environ 61° et le temps de réponse d’environ 11.7 s.
2. Ajoutez le **Diagramme de Bode** et choisissez **Boucle ouverte L(s)** dans l’onglet **Gain et phase** en dessous. À la coupure ω<sub>gc</sub> ≈ 0.30 rad/s, le retard de phase supplémentaire du zéro du demi-plan droit est d’environ 33° (2·arctan(0.30·τ) ≈ 33°). La figure [10.17](#fig-ex5-gainphase) montre l’onglet.

![Une figure de l’exercice 5](img/ex5-gainphase.fr.webp)

<a id="fig-ex5-gainphase"></a>**Figure 10.17** L’onglet **Gain et phase** (boucle ouverte *L*(*s*)) pour le correcteur PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3) du procédé à déphasage non minimal. Numéros : ① choix du système, ② phase de *L* en ω<sub>gc</sub> ≈ 0.30 rad/s (environ −119°, marge de phase environ 61°), ③ phase du système à minimum de phase de même gain (environ −86°), ④ explication du retard supplémentaire (environ 33°).

3. Pour rendre la boucle plus rapide, augmentez les gains en gardant le rapport *K*<sub>I</sub>/*K*<sub>P</sub> (tableau [10.2](#tab-exercise-5-extra-lag)). Plus ω<sub>gc</sub> est élevé, plus le retard supplémentaire est grand, et la marge de phase chute vite. Avec *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1, la boucle est à la limite de stabilité (retard supplémentaire 109.5° en ω<sub>gc</sub> = 1.414 rad/s). La figure [10.18](#fig-ex5-time) compare la réponse avec *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 et le premier réglage.

![Une figure de l’exercice 5](img/ex5-time.fr.webp)

<a id="fig-ex5-time"></a>**Figure 10.18** *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 (bleu) face au premier réglage *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3 (gris, gardé). Numéros : ① réponse inverse du premier réglage (point le plus bas environ −0.13), ② réponse inverse avec les gains plus élevés (environ −0.48), ③ dépassement (environ 77 %). Plus on pousse la boucle, plus le départ dans le mauvais sens et le dépassement sont grands.


| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Retard supplémentaire | Marge de phase | Dépassement | Point le plus bas de la réponse inverse |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | environ 33° | environ 61° | environ 3.6 % | environ −0.13 |
| 1, 0.5 | 0.55 | environ 58° | environ 46° | environ 21 % | environ −0.28 |
| 1.5, 0.75 | 0.93 | environ 86° | environ 22° | environ 77 % | environ −0.48 |
| 2, 1 | 1.41 | environ 110° | 0° | (oscillation entretenue) | environ −0.81 |

<a id="tab-exercise-5-extra-lag"></a>**Tableau 10.2** Exercice 5 : retard supplémentaire et marge de phase quand on augmente les gains (τ = 1 s)

4. Pour comparer, mettez τ à 0 (pas de zéro dans le demi-plan droit). Avec *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, la marge de phase est d’environ 76°, et même avec *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 elle est d’environ 66°, avec un temps de réponse réduit à environ 4.2 s. L’onglet **Gain et phase** indique alors que la boucle est à minimum de phase.
5. En résumé : à gain égal, un zéro du demi-plan droit ne fait que retarder la phase. En règle empirique, ω<sub>gc</sub> doit rester bien en dessous de 1/τ (section [11.8](#118-systèmes-à-minimum-de-phase-et-relation-gain-phase-de-bode)).

### 10.6 Exercice 6 : asservissement en angle d’un moteur à courant continu

Procédé **Modèles physiques › Moteur à courant continu (angle)** (valeurs par défaut *J* = 0.1 kg·m², *b* = 0.05 N·m·s/rad, *K*<sub>m</sub> = 0.5 N·m/A, *R*<sub>a</sub> = 2 Ω, *L*<sub>a</sub> = 0.1 H). L’entrée est la tension d’induit *u* [V] et la sortie l’angle θ [rad]. La fonction de transfert est $P(s)=K_m/(s\{(Js+b)(L_as+R_a)+K_m^2\})=0.5/(s(0.01s^2+0.205s+0.35))$, de pôles 0, −1.88 et −18.6 : avec son pôle à l’origine, le procédé est de classe 1. Cahier des charges : dépassement d’au plus 10 %, temps de réponse d’au plus 2 s (réglez le temps de réponse à 2 s dans **Analyse et conception › Cahier des charges**). La durée de simulation est de 10 s.

![La figure du modèle physique](img/model-motorA.fr.webp)

<a id="fig-model-motorA"></a>**Figure 10.19** La figure du modèle physique « Moteur à courant continu (angle) » : le circuit d’induit (tension *u*, résistance *R*<sub>a</sub>, inductance *L*<sub>a</sub>, courant *i*) entraîne le moteur (constante *K*<sub>m</sub>), et l’angle θ du rotor de moment d’inertie *J* et de frottement visqueux *b* est la sortie *y*.

**Établissement de la fonction de transfert** : dans le circuit d’induit, la tension *u* est égale aux chutes de tension dans la résistance et l’inductance plus la force contre-électromotrice *K*<sub>m</sub>ω (loi des mailles). Sur le rotor, le couple moteur *K*<sub>m</sub>*i* équilibre l’inertie et le frottement visqueux (en unités SI, la constante de f.c.é.m. est égale à la constante de couple). L’angle θ est l’intégrale de la vitesse ω :

$$
L_a\frac{di}{dt}+R_ai=u-K_m\omega,\qquad J\frac{d\omega}{dt}+b\omega=K_mi,\qquad \frac{d\theta}{dt}=\omega
$$

La transformée de Laplace avec conditions initiales nulles donne (*L*<sub>a</sub>*s* + *R*<sub>a</sub>)*I*(*s*) = *U*(*s*) − *K*<sub>m</sub>Ω(*s*) et (*Js* + *b*)Ω(*s*) = *K*<sub>m</sub>*I*(*s*). En reportant *I*(*s*) = (*Js* + *b*)Ω(*s*)/*K*<sub>m</sub> de la seconde dans la première, on élimine *I*, et avec Θ(*s*) = Ω(*s*)/*s* :

$$
P(s)=\frac{\Theta(s)}{U(s)}=\frac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}
$$

Avec les valeurs par défaut, (0.1*s* + 0.05)(0.1*s* + 2) + 0.25 = 0.01*s*<sup>2</sup> + 0.205*s* + 0.35, et les pôles sont 0, −1.88 et −18.6. Le pôle −18.6 relève surtout de la constante de temps électrique *L*<sub>a</sub>/*R*<sub>a</sub> = 0.05 s, et −1.88 de la constante mécanique (y compris le freinage par la f.c.é.m.). Le terme *K*<sub>m</sub><sup>2</sup> du dénominateur est ce freinage électrique : la f.c.é.m. s’oppose à la rotation.

**Correcteur et structure du système** : correcteur P *C*(*s*) = *K*<sub>P</sub> aux étapes 1 et 2, correcteur PD à l’étape 3 :

$$
C(s)=K_P+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s+K_PN}{s+N}
$$

Avec *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2 et *N* = 20, *C*(*s*) = (45*s* + 100)/(*s* + 20). Le PI-D de l’étape 4 n’applique le terme dérivé qu’à la sortie *y* : le chemin de la consigne est *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> et le chemin de rétroaction est le *C*(*s*) ci-dessus, *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*) (figure [10.20](#fig-diag-ex6)). Avec le même *C*(*s*), la boucle *L* = *CP* et les marges de stabilité sont celles du PD, et seule la fonction de transfert de la consigne à *y*, *C*<sub>r</sub>*P*/(1 + *CP*), change. L’échelon de consigne n’est pas dérivé, il n’y a donc pas de « coup de dérivée ».

![Le schéma-bloc de l’exercice 6](img/diag-ex6.fr.webp)

<a id="fig-diag-ex6"></a>**Figure 10.20** Le schéma-bloc de l’exercice 6 (PI-D) : la consigne passe par *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> et la sortie par le PD *C*(*s*).

1. Choisissez le procédé, puis **Correcteur P** avec *K*<sub>P</sub> = 1. Le dépassement est d’environ 14 % et le temps de réponse d’environ 4.7 s, tous deux ✗. L’erreur statique est cependant nulle : le procédé intègre (l’angle est l’intégrale de la vitesse), donc même un correcteur P suit une consigne en échelon sans erreur. La marge de phase est d’environ 54° et la marge de gain d’environ 23 dB.
2. Augmentez *K*<sub>P</sub> à 5. Le temps de montée passe d’environ 1.0 s à environ 0.33 s, mais le dépassement devient environ 60 % et la marge de phase environ 19°. D’après la marge de gain d’environ 23 dB (environ 14 fois), la limite de stabilité est *K*<sub>P</sub> ≈ 14.3 (le critère de Routh–Hurwitz donne 0.205 × 0.35/(0.01 × 0.5) = 14.35). La figure [10.21](#fig-ex6-time-p) le compare avec *K*<sub>P</sub> = 1.

![Une figure de l’exercice 6](img/ex6-time-p.fr.webp)

<a id="fig-ex6-time-p"></a>**Figure 10.21** Correcteur P du moteur à courant continu (angle), *K*<sub>P</sub> = 5 (bleu) et *K*<sub>P</sub> = 1 (gris, gardé). Numéros : ① dépassement avec *K*<sub>P</sub> = 5 (environ 60 %), ② dépassement avec *K*<sub>P</sub> = 1 (environ 14 %), ③ dépassement. Les deux finissent à 1, sans erreur statique.

3. Choisissez **Correcteur PD** avec *K*<sub>P</sub> = 5 et *K*<sub>D</sub> = 2 (coefficient du filtre de dérivée *N* = 20). La marge de phase revient à environ 54° et le temps de réponse est d’environ 0.77 s, mais le dépassement est d’environ 15 % (✗) et l’entrée culmine à environ 45 V : la dérivée de l’échelon de consigne fait sauter la tension à *t* = 0 (« coup de dérivée »). Appuyez alors sur **Fichier › Comparer et réinitialiser › Garder la réponse actuelle**.
4. Dans **Système › Correcteur C(s)**, choisissez **PI-D (dérivée sur la sortie y seulement)**. Le dépassement est de 0 % et le temps de réponse d’environ 1.75 s, donc tout le cahier des charges est respecté, et l’entrée maximale tombe à 5 V (*K*<sub>P</sub> × la consigne) (figure [10.22](#fig-ex6-motor) ; une durée de simulation de 5 s rend la lecture plus facile). Le chemin de rétroaction est inchangé, donc la marge de phase et les pôles en boucle fermée sont ceux de l’étape 3.

![La réponse temporelle de l’exercice 6](img/ex6-motor.fr.webp)

<a id="fig-ex6-motor"></a>**Figure 10.22** Correcteur PD (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) de l’angle du moteur à courant continu : le PD de l’étape 3 en gris (gardé) et le PI-D en bleu. Numéros : ① dépassement du PD (environ 15 %), ② réponse du PI-D (dépassement 0 %), ③ entrée du PI-D (5 V à *t* = 0), ④ entrée maximale (environ 45 V avec le PD).

5. Vérifiez ce qui se passe quand la charge change. Avec le correcteur de l’étape 4, modifier le **Moment d'inertie *J*** donne le tableau [10.3](#tab-exercise-6-response-other). Plus *J* est grand, plus la boucle est lente (ω<sub>gc</sub> plus faible) ; avec *J* = 0.5, la marge de phase tombe à environ 40° et le dépassement dépasse la spécification. La figure [10.23](#fig-ex6-time-j) compare la réponse avec *J* = 0.5 et la valeur par défaut.

![Une figure de l’exercice 6](img/ex6-time-j.fr.webp)

<a id="fig-ex6-time-j"></a>**Figure 10.23** PI-D (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) avec *J* = 0.5 (bleu) et *J* = 0.1 (gris, gardé). Numéros : ① dépassement avec *J* = 0.5 (environ 25 %), ② réponse avec *J* = 0.1 (sans dépassement), ③ dépassement.


| *J* [kg·m²] | ω<sub>gc</sub> [rad/s] | Marge de phase | Dépassement | Temps de réponse |
|---|---|---|---|---|
| 0.05 | 9.8 | environ 44° | 0 % | environ 2.0 s |
| 0.1 (défaut) | 5.7 | environ 54° | 0 % | environ 1.75 s |
| 0.2 | 3.3 | environ 52° | environ 4.2 % | environ 2.0 s |
| 0.5 | 1.8 | environ 40° | environ 25 % | environ 5.1 s |

<a id="tab-exercise-6-response-other"></a>**Tableau 10.3** Exercice 6 : la réponse pour d’autres moments d’inertie *J* (PI-D, *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2)

6. Remettez *J* à 0.1 et choisissez la consigne **Rampe (vitesse constante)** dans **Système › Consigne r(t)**. L’erreur de traînage est de 0.54. Dans une boucle de classe 1, l’erreur de vitesse vaut 1/*K*<sub>v</sub> (*K*<sub>v</sub> = 5 × 0.5/0.35 ≈ 7.14, d’où 0.14), mais le PI-D ne dérive pas la consigne, ce qui ajoute *K*<sub>D</sub>/*K*<sub>P</sub> = 0.4. Sans le PI-D, elle redevient 0.14 : un compromis entre le dépassement sur un échelon et la poursuite d’une rampe. Garder la réponse du PD avant de choisir le PI-D montre la différence (figure [10.24](#fig-ex6-ramp)).

![Une figure de l’exercice 6](img/ex6-ramp.fr.webp)

<a id="fig-ex6-ramp"></a>**Figure 10.24** La fin de la réponse à la consigne en rampe (agrandie de *t* = 8.5 à 10 s) : PI-D en bleu, PD en gris (gardé). Numéros : ① sortie du PI-D (0.54 en retard sur la consigne), ② sortie du PD (0.14 en retard), ③ la consigne *r* = *t*, ④ erreur de traînage.


### 10.7 Exercice 7 : stabiliser une lévitation magnétique

Procédé **Modèles physiques › Lévitation magnétique (hauteur de la bille)** (valeurs par défaut *y*<sub>0</sub> = 0.02 m, *i*<sub>0</sub> = 1 A). L’entrée est la variation du courant *u* [A] et la sortie la hauteur *y* de la bille au-dessus du point de fonctionnement [m]. La fonction de transfert est $P(s)=(2g/i_0)/(s^2-2g/y_0)=19.62/(s^2-981)$, de pôles ±31.3 rad/s. Le pôle du demi-plan droit +31.3 traduit l’instabilité d’une bille d’autant plus attirée qu’elle s’approche de l’aimant. Dans **Système › Consigne r(t)**, réglez l’amplitude de la consigne à 0.001 (soulever la bille de 1 mm), et réglez la durée de simulation à 0.5 s.

![La figure du modèle physique](img/model-maglev.fr.webp)

<a id="fig-model-maglev"></a>**Figure 10.25** La figure du modèle physique « Lévitation magnétique (hauteur de la bille) » : la variation *u* du courant de l’électroaimant déplace la hauteur *y* de la bille (masse *m*) par rapport au point de fonctionnement (entrefer *y*<sub>0</sub>).

**Établissement de la fonction de transfert** : la bille d’acier de masse *m*, à la distance *z* sous l’électroaimant (positive vers le bas), subit son poids *mg* et l’attraction *k i*<sup>2</sup>/*z*<sup>2</sup>, proportionnelle au carré du courant *i* et inversement proportionnelle au carré de l’entrefer :

$$
m\frac{d^2z}{dt^2}=mg-k\frac{i^2}{z^2}
$$

Au point de fonctionnement (*z* = *y*<sub>0</sub>, *i* = *i*<sub>0</sub>), les forces s’équilibrent : *mg* = *k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>2</sup>. En développant le second membre au premier ordre autour de ce point (linéarisation), les dérivées partielles valent 2*k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>3</sup> = 2*mg*/*y*<sub>0</sub> en *z* et −2*k i*<sub>0</sub>/*y*<sub>0</sub><sup>2</sup> = −2*mg*/*i*<sub>0</sub> en *i*. Écrit avec la hauteur de la bille *y* = *y*<sub>0</sub> − *z* (positive vers le haut) et la variation du courant *u* = *i* − *i*<sub>0</sub>, *m* et *k* disparaissent :

$$
\frac{d^2y}{dt^2}=\frac{2g}{y_0}\,y+\frac{2g}{i_0}\,u,\qquad P(s)=\frac{Y(s)}{U(s)}=\frac{2g/i_0}{s^2-2g/y_0}
$$

Le coefficient positif 2*g*/*y*<sub>0</sub> de *y* (plus la bille est haute, plus l’attraction est forte) produit le pôle du demi-plan droit +√(2*g*/*y*<sub>0</sub>). Avec les valeurs par défaut, 2*g*/*i*<sub>0</sub> = 19.62 et 2*g*/*y*<sub>0</sub> = 981, et les pôles sont ±31.3 rad/s.

**Correcteur et structure du système** : correcteur P à l’étape 1, correcteur PD *C*(*s*) = *K*<sub>P</sub> + *K*<sub>D</sub>*Ns*/(*s* + *N*) à l’étape 2, correcteur PID à l’étape 3 :

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=180+\frac{1000}{s}+\frac{1800s}{s+500}
$$

Ici *K*<sub>P</sub> = 180, *K*<sub>I</sub> = 1000, *K*<sub>D</sub> = 3.6 et *N* = 500. Le terme dérivé *K*<sub>D</sub>*Ns*/(*s* + *N*) agit comme la dérivée *K*<sub>D</sub>*s*, et avance la phase, seulement en dessous de sa cassure *s* = *N*. Cette cassure doit se trouver bien au-dessus du pôle instable à 31.3 rad/s, d’où l’allure du tableau [10.4](#tab-exercise-7-derivative-filter) de l’étape 2. Avec le PI-D de l’étape 4, le chemin de la consigne devient *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> + *K*<sub>I</sub>/*s*. La structure est montrée à la figure [10.26](#fig-diag-ex7).

![Le schéma-bloc de l’exercice 7](img/diag-ex7.fr.webp)

<a id="fig-diag-ex7"></a>**Figure 10.26** Le schéma-bloc de l’exercice 7 (PID), avec le procédé instable *P*(*s*) = 19.62/(*s*<sup>2</sup> − 981).

1. Choisissez **Correcteur P** avec *K*<sub>P</sub> = 40. Les pôles en boucle fermée sont en ±14.0, et la bille s’éloigne (la réponse diverge). Avec *K*<sub>P</sub> = 60, les pôles passent sur l’axe imaginaire en ±14.0*j*, et l’oscillation ne s’amortit pas (figure [10.27](#fig-ex7-maglev)). L’équation caractéristique *s*<sup>2</sup> − 981 + 19.62*K*<sub>P</sub> = 0 n’a pas de terme en *s*, donc aucun *K*<sub>P</sub> ne rend la boucle asymptotiquement stable ; l’onglet **Plages de gain** indique « aucune ». Amortir l’oscillation demande un retour de la vitesse (une dérivée).

![La carte des pôles et zéros de l’exercice 7](img/ex7-maglev.fr.webp)

<a id="fig-ex7-maglev"></a>**Figure 10.27** Correcteur P (*K*<sub>P</sub> = 60) de la lévitation magnétique. Le lieu des racines ne se trouve que sur les axes réel et imaginaire et n’entre jamais dans le demi-plan gauche. Numéros : ① pôle instable du procédé (+31.3), ② pôles en boucle fermée (±14.0*j*, sur l’axe imaginaire), ③ plage du facteur de gain pour la stabilité (aucune).

2. Choisissez **Correcteur PD** avec *K*<sub>P</sub> = 180 et *K*<sub>D</sub> = 3.6. Avec le coefficient du filtre de dérivée par défaut *N* = 20, la marge de phase n’est que d’environ 4.9°, et les pôles en boucle fermée −3.4 ± 62.1*j* donnent une oscillation violente : la cassure *N* = 20 rad/s du filtre de dérivée est en dessous du pôle instable à 31.3 rad/s, donc la dérivée apporte trop peu d’avance de phase. Saisir une valeur plus grande dans **Coefficient du filtre de dérivée *N*** de **Système › Correcteur C(s)** améliore la boucle comme au tableau [10.4](#tab-exercise-7-derivative-filter). La figure [10.28](#fig-ex7-time-n) montre les réponses avec *N* = 20 et 500.

![Une figure de l’exercice 7](img/ex7-time-n.fr.webp)

<a id="fig-ex7-time-n"></a>**Figure 10.28** Correcteur PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6) de la lévitation magnétique, *N* = 500 (bleu) et *N* = 20 (gris, gardé). Numéros : ① l’oscillation lentement amortie avec *N* = 20, ② réponse avec *N* = 500 (stabilisée à 1.38 mm), ③ la consigne 1 mm.


| *N* | Marge de phase | Pôles dominants en boucle fermée | Courant maximal |
|---|---|---|---|
| 20 (défaut) | environ 4.9° | −3.4 ± 62.1*j* | environ 0.33 A |
| 100 | environ 29° | −32.6 ± 79.3*j* | environ 0.54 A |
| 200 | environ 42° | −68.0 ± 57.9*j* | environ 0.90 A |
| 500 | environ 51° | −41.8 ± 36.3*j* | environ 1.97 A |

<a id="tab-exercise-7-derivative-filter"></a>**Tableau 10.4** Exercice 7 : le coefficient du filtre de dérivée *N* et la marge de stabilité du correcteur PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6, consigne 1 mm)

3. Avec le PD et *N* = 500, la bille se stabilise à 1.38 mm : l’erreur statique est d’environ −0.38 mm (affichée −0.0004). Avec le procédé instable, le gain statique de la boucle est négatif, *L*(0) = 180 × 19.62/(−981) = −3.6, et la valeur finale *L*(0)/(1 + *L*(0)) ≈ 1.38 fois la consigne la dépasse. Choisissez **Correcteur PID** et ajoutez *K*<sub>I</sub> = 1000 : l’erreur statique devient nulle, avec un temps de réponse d’environ 0.34 s et une marge de phase d’environ 49°. La figure [10.29](#fig-ex7-time-pid) le compare avec le PD.

![Une figure de l’exercice 7](img/ex7-time-pid.fr.webp)

<a id="fig-ex7-time-pid"></a>**Figure 10.29** PID (*K*<sub>I</sub> = 1000, bleu) et PD (gris, gardé), *N* = 500. Numéros : ① valeur finale 1.38 mm du PD, ② valeur finale 1 mm du PID (pas d’erreur statique), ③ le dépassement qui subsiste avec le PID (environ 58 %).

4. Le dépassement est grand, environ 58 %, et le **PI-D** ne le réduit qu’à environ 54 % (tandis que le courant maximal tombe d’environ 1.97 A à environ 0.18 A). Avec un pôle réel *p* dans le demi-plan droit, aucun correcteur ne peut éviter un dépassement de la réponse indicielle : l’écart *e*(*t*) doit satisfaire ∫*e*(*t*)e<sup>−*pt*</sup>d*t* = 0, il change donc de signe en chemin.

### 10.8 Exercice 8 : stabiliser un pendule inversé

Procédé **Modèles physiques › Pendule inversé sur chariot (angle)** (valeurs par défaut *M* = 1 kg, *m* = 0.1 kg, *l* = 0.5 m). L’entrée est la force *u* [N] qui pousse le chariot et la sortie l’angle *y* [rad] du pendule par rapport à la verticale (la position du chariot n’est pas commandée). La fonction de transfert est $P(s)=1/(Mls^2-(M+m)g)=1/(0.5s^2-10.79)$, de pôles $\pm\sqrt{(M+m)g/(Ml)}=\pm 4.65$ rad/s. Le but est de garder le pendule vertical : dans **Système › Consigne r(t)**, réglez l’amplitude de la consigne à 0, et dans **Système › Perturbation d**, choisissez **Ajouter une perturbation en échelon (à l’entrée du procédé)** avec l’amplitude de la perturbation *d* = 0.5 et l’instant de la perturbation 1 s (une poussée de 0.5 N à partir de *t* = 1 s). La durée de simulation est de 5 s.

![La figure du modèle physique](img/model-pendulum.fr.webp)

<a id="fig-model-pendulum"></a>**Figure 10.30** La figure du modèle physique « Pendule inversé sur chariot (angle) » : la force *u* pousse le chariot (masse *M*), et la sortie *y* est l’angle par rapport à la verticale du pendule de masse *m* à la longueur *l* (positif dans le sens opposé à *u*).

**Établissement de la fonction de transfert** : soit *x* la position du chariot et θ l’angle du pendule par rapport à la verticale (positif dans le sens de *u*), la masse *m* du pendule étant à son extrémité. Le mouvement horizontal de l’ensemble chariot et pendule, et la rotation du pendule autour de son pivot, donnent :

$$
(M+m)\ddot x+ml(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=u,\qquad \ddot x\cos\theta+l\ddot\theta=g\sin\theta
$$

Pour un petit θ autour de la verticale, on linéarise avec sin θ ≈ θ, cos θ ≈ 1 et $\dot\theta^2$ ≈ 0 :

$$
(M+m)\ddot x+ml\ddot\theta=u,\qquad \ddot x+l\ddot\theta=g\theta
$$

En reportant $\ddot x=g\theta-l\ddot\theta$ de la seconde dans la première, on élimine l’accélération du chariot : (*M* + *m*)*g*θ − *Ml*$\ddot\theta$ = *u*. Avec la sortie *y* = −θ (positive dans le sens opposé à *u*), *Ml*$\ddot y$ − (*M* + *m*)*g y* = *u*, et la transformée de Laplace donne :

$$
P(s)=\frac{Y(s)}{U(s)}=\frac{1}{Mls^2-(M+m)g},\qquad s=\pm\sqrt{\frac{(M+m)g}{Ml}}
$$

Avec les valeurs par défaut, *Ml* = 0.5 et (*M* + *m*)*g* = 10.79, et les pôles sont ±4.65 rad/s. Plus *l* est petit, plus les pôles sont grands et plus le pendule tombe vite (tableau [10.5](#tab-exercise-8-pendulum-length)).

**Correcteur et structure du système** : correcteur P à l’étape 1, correcteur PD *C*(*s*) = 30 + 80*s*/(*s* + 20) (*K*<sub>D</sub> = 4, *N* = 20) à l’étape 2, correcteur PID à l’étape 3 :

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=30+\frac{30}{s}+\frac{80s}{s+20}
$$

La consigne est nulle, et la poussée sur le chariot entre à l’entrée du procédé comme perturbation *d* (figure [10.31](#fig-diag-ex8)). La fonction de transfert de la perturbation à la sortie est

$$
G_{yd}(s)=\frac{P(s)}{1+C(s)P(s)}
$$

et l’inclinaison finale sous la poussée constante *d* = 0.5 vaut *G*<sub>yd</sub>(0)·0.5. Avec le PD, *C*(0) = 30, donc *G*<sub>yd</sub>(0) = *P*(0)/(1 + 30*P*(0)) ≠ 0 et l’inclinaison demeure. Avec le PID, *C*(*s*) a un pôle à l’origine, *G*<sub>yd</sub>(0) = 0, et le pendule revient à la verticale.

![Le schéma-bloc de l’exercice 8](img/diag-ex8.fr.webp)

<a id="fig-diag-ex8"></a>**Figure 10.31** Le schéma-bloc de l’exercice 8 (PID) : la poussée *d* sur le chariot entre à l’entrée de *P*(*s*).

1. Avec un **Correcteur P** et *K*<sub>P</sub> = 5, les pôles en boucle fermée sont en ±3.40 et le pendule tombe. Avec *K*<sub>P</sub> = 15, ils passent en ±2.90*j*, et le pendule continue d’osciller. Comme pour la lévitation magnétique (section [10.7](#107-exercice-7--stabiliser-une-lévitation-magnétique)), l’amortissement demande un terme dérivé. La figure [10.32](#fig-ex8-time-p) montre la réponse avec *K*<sub>P</sub> = 15.

![Une figure de l’exercice 8](img/ex8-time-p.fr.webp)

<a id="fig-ex8-time-p"></a>**Figure 10.32** Correcteur P (*K*<sub>P</sub> = 15) du pendule inversé, poussé de 0.5 N à partir de *t* = 1 s. Numéros : ① plus grande oscillation (environ 0.24 rad), ② plus petite (environ 0). Avec les pôles sur l’axe imaginaire (±2.90*j*), l’oscillation de période environ 2.2 s ne s’amortit pas.

2. Choisissez **Correcteur PD** avec *K*<sub>P</sub> = 30 et *K*<sub>D</sub> = 4. Les pôles en boucle fermée sont −6.38 ± 8.08*j* et −7.25, et la marge de phase d’environ 35°. La poussée ne fait pas tomber le pendule : il s’incline d’au plus environ 0.026 rad (environ 1.5°), mais reste incliné tant qu’il est poussé (en gris sur la figure [10.33](#fig-ex8-pendulum)). Avec *K*<sub>D</sub> = 2, la marge de phase tombe à environ 20° et l’oscillation dure plus longtemps. Appuyez alors sur **Garder la réponse actuelle**.
3. Choisissez **Correcteur PID** et ajoutez *K*<sub>I</sub> = 30. Le pendule est de nouveau vertical après environ 1.4 s (écart maximal environ 0.023 rad, en bleu sur la figure [10.33](#fig-ex8-pendulum)). L’entrée se stabilise à −0.5 N, ce qui compense exactement la poussée.

![La réponse temporelle de l’exercice 8](img/ex8-pendulum.fr.webp)

<a id="fig-ex8-pendulum"></a>**Figure 10.33** Le pendule inversé poussé de 0.5 N à partir de *t* = 1 s : PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4, gardé) en gris et PID (avec *K*<sub>I</sub> = 30 en plus) en bleu. Numéros : ① instant de la perturbation, ② le PD laisse le pendule incliné (environ 0.026 rad), ③ le PID le ramène à la verticale, ④ l’entrée se stabilise à −0.5 N et compense la poussée, ⑤ temps de rétablissement après la perturbation (environ 1.42 s).

4. Revenez au PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4) et raccourcissez la **Longueur du pendule *l*** (tableau [10.5](#tab-exercise-8-pendulum-length)). Plus le pendule est court, plus son pôle instable est à droite (il tombe plus vite), et plus la marge de phase est faible avec le même correcteur : tenir un crayon court en équilibre sur la main est plus difficile qu’un long bâton.

| *l* [m] | Pôle instable [rad/s] | ω<sub>gc</sub> [rad/s] | Marge de phase |
|---|---|---|---|
| 0.5 (défaut) | 4.65 | 9.3 | environ 35° |
| 0.25 | 6.57 | 15.6 | environ 33° |
| 0.1 | 10.4 | 28.4 | environ 24° |
| 0.05 | 14.7 | 42.3 | environ 18° |
| 0.02 | 23.2 | 69.0 | environ 12° |

<a id="tab-exercise-8-pendulum-length"></a>**Tableau 10.5** Exercice 8 : la longueur du pendule *l* et la marge de phase du correcteur PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4)

### 10.9 Exercice 9 : régulation de niveau de deux réservoirs

Procédé **Modèles physiques › Deux réservoirs d'eau en série** (valeurs par défaut *A*<sub>1</sub> = 1 m², *A*<sub>2</sub> = 2 m², *R*<sub>1</sub> = *R*<sub>2</sub> = 1 s/m²). L’entrée est le débit entrant *u* dans le réservoir 1 [m³/s] et la sortie le niveau *y* du réservoir 2 [m]. La fonction de transfert est $P(s)=R_2/((A_1R_1s+1)(A_2R_2s+1))=1/((s+1)(2s+1))$ : chaque constante de temps est la section d’un réservoir multipliée par sa résistance d’écoulement (1 s et 2 s). Le cahier des charges est celui par défaut (dépassement d’au plus 10 %, temps de réponse d’au plus 10 s), et la durée de simulation est de 30 s.

![La figure du modèle physique](img/model-tanks.fr.webp)

<a id="fig-model-tanks"></a>**Figure 10.34** La figure du modèle physique « Deux réservoirs d'eau en série » : le débit *u* entre dans le réservoir 1 (section *A*<sub>1</sub>), s’écoule par la résistance *R*<sub>1</sub> dans le réservoir 2 (section *A*<sub>2</sub>), et sort par *R*<sub>2</sub>. La sortie est le niveau *y* = *h*<sub>2</sub> du réservoir 2.

**Établissement de la fonction de transfert** : le volume d’eau d’un réservoir varie du débit entrant moins le débit sortant. Le débit sortant est pris proportionnel au niveau (linéarisé), la résistance d’écoulement *R* étant l’inverse du coefficient : *h*<sub>1</sub>/*R*<sub>1</sub> s’écoule du réservoir 1 vers le réservoir 2, et *h*<sub>2</sub>/*R*<sub>2</sub> sort du réservoir 2 :

$$
A_1\frac{dh_1}{dt}=u-\frac{h_1}{R_1},\qquad A_2\frac{dh_2}{dt}=\frac{h_1}{R_1}-\frac{h_2}{R_2}
$$

La transformée de Laplace donne (*A*<sub>1</sub>*R*<sub>1</sub>*s* + 1)*H*<sub>1</sub>(*s*) = *R*<sub>1</sub>*U*(*s*) et (*A*<sub>2</sub>*R*<sub>2</sub>*s* + 1)*H*<sub>2</sub>(*s*) = (*R*<sub>2</sub>/*R*<sub>1</sub>)*H*<sub>1</sub>(*s*). En éliminant *H*<sub>1</sub> :

$$
P(s)=\frac{H_2(s)}{U(s)}=\frac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}
$$

L’eau du réservoir 1 tombe dans le réservoir 2 par le haut, donc le débit sortant du réservoir 1 ne dépend pas de *h*<sub>2</sub>. Le procédé est donc le produit de deux premiers ordres (en série), de constantes de temps *T*<sub>1</sub> = *A*<sub>1</sub>*R*<sub>1</sub> et *T*<sub>2</sub> = *A*<sub>2</sub>*R*<sub>2</sub> et de gain statique *R*<sub>2</sub>. Avec les valeurs par défaut, c’est 1/((*s* + 1)(2*s* + 1)).

**Correcteur et structure du système** : correcteur P *C*(*s*) = *K*<sub>P</sub> = 2 à l’étape 1, correcteur PI à partir de l’étape 2. Écrit de façon à faire apparaître le zéro −*K*<sub>I</sub>/*K*<sub>P</sub> :

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

À l’étape 2, *C*(*s*) = (*s* + 0.5)/*s*, et à l’étape 4, *C*(*s*) = 2(*s* + 0.25)/*s*. La structure est celle de l’exercice 1 (figure [10.35](#fig-diag-ex9)).

![Le schéma-bloc de l’exercice 9](img/diag-ex9.fr.webp)

<a id="fig-diag-ex9"></a>**Figure 10.35** Le schéma-bloc de l’exercice 9 : *u* est le débit entrant dans le réservoir 1 et *y* le niveau du réservoir 2.

1. Choisissez **Correcteur P** avec *K*<sub>P</sub> = 2. Le niveau s’arrête à 2/3 : l’erreur statique vaut 1/3 = 1/(1 + *K*<sub>P</sub>*R*<sub>2</sub>). Maintenir un niveau demande un débit entrant permanent, et avec un correcteur P ce débit demande un écart.
2. Choisissez **Correcteur PI** et placez le zéro −*K*<sub>I</sub>/*K*<sub>P</sub> de l’action intégrale sur le pôle lent −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.5 (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Le zéro compense le pôle, et la boucle devient *L*(*s*) = 1/(2*s*(*s* + 1)). Les pôles en boucle fermée sont −0.5 ± 0.5*j* (ζ ≈ 0.71), le dépassement est d’environ 4.4 %, le temps de réponse d’environ 8.4 s et la marge de phase d’environ 66°, sans erreur statique. Pour comparer, *K*<sub>I</sub> = 0.3 est lent (temps de réponse environ 15 s) et *K*<sub>I</sub> = 1 oscille (dépassement environ 31 %). Garder la réponse du correcteur P avant de choisir le PI donne la figure [10.36](#fig-ex9-time-p). Afficher **Pôles (×) et zéros (○) du correcteur** sur la **Carte des pôles et zéros** montre la compensation (figure [10.37](#fig-ex9-pz)).

![Une figure de l’exercice 9](img/ex9-time-p.fr.webp)

<a id="fig-ex9-time-p"></a>**Figure 10.36** Correcteur PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, bleu) et correcteur P (*K*<sub>P</sub> = 2, gris, gardé) des réservoirs. Numéros : ① niveau 2/3 avec le correcteur P (erreur statique 1/3), ② niveau 1 avec le correcteur PI (pas d’erreur statique), ③ erreur statique.


![Une figure de l’exercice 9](img/ex9-pz.fr.webp)

<a id="fig-ex9-pz"></a>**Figure 10.37** La carte des pôles et zéros (agrandie) et l’onglet **Liste des pôles** pour le correcteur PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Numéros : ① le zéro −0.5 du correcteur tombe sur le pôle −0.5 du procédé et le compense (ce pôle reste parmi les pôles en boucle fermée), ② pôles en boucle fermée −0.5 ± 0.5*j* (ζ ≈ 0.71), ③ l’autre pôle du procédé, −1, ④ le pôle du correcteur en 0 (l’intégrateur).

3. Portez la **Section du réservoir 2 *A*<sub>2</sub>** à 4 m². La constante de temps passe à 4 s, la compensation ne tient plus, et le dépassement devient environ 17 % et le temps de réponse environ 19.5 s, tous deux ✗. Appuyez alors sur **Garder la réponse actuelle**.
4. Placez de nouveau le zéro sur le nouveau pôle lent −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.25, en gardant le gain de la boucle : *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5. Alors *L*(*s*) = 2(*s* + 0.25)/*s* · 1/((*s* + 1)(4*s* + 1)) = 1/(2*s*(*s* + 1)), et la réponse redevient celle de l’étape 2 (dépassement environ 4.4 %, temps de réponse environ 8.4 s ; figure [10.38](#fig-ex9-tanks)). L’entrée maximale (le débit), en revanche, passe d’environ 1.32 m³/s à environ 2.15 m³/s : remplir aussi vite un réservoir plus grand demande plus d’eau.

![La réponse temporelle de l’exercice 9](img/ex9-tanks.fr.webp)

<a id="fig-ex9-tanks"></a>**Figure 10.38** Correcteur PI des réservoirs avec *A*<sub>2</sub> = 4 m² : le premier PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, gardé) en gris et le PI reconçu (*K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5) en bleu. Numéros : ① dépassement du premier PI (environ 17 %), ② réponse du PI reconçu, ③ dépassement (environ 4.4 %).

5. En résumé : les paramètres physiques fixent les constantes de temps, et compenser un pôle par le zéro n’est possible que si cette constante de temps est connue. Quand les paramètres changent, la compensation ne tient plus : reconcevez, ou choisissez une conception qui tolère le changement (avec de plus grandes marges).

## 11. L’essentiel de l’automatique et le simulateur

Ce chapitre résume, avec des figures et des formules, l’automatique classique qui se trouve derrière les tracés et les indicateurs du simulateur. Chaque section se termine par l’endroit où la vérifier dans le simulateur, et la section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) propose des exemples résolus à la main puis vérifiés dans le simulateur.

### 11.1 Fonctions de transfert, pôles et stabilité

La boucle fermée est stable quand toutes les racines de l’équation caractéristique $1+L(s)=0$ (les pôles en boucle fermée) sont dans le demi-plan gauche. Un pôle $p=\sigma+j\omega$ ajoute à la réponse des termes $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$ : plus σ est négatif, plus la décroissance est rapide ; plus ω est grand, plus l’oscillation est rapide (figure [11.1](#fig-poles)).

![La place des pôles et les réponses](fig/poles.fr.svg)

<a id="fig-poles"></a>**Figure 11.1** Places des pôles (à gauche) et allure de la réponse impulsionnelle de chacun (à droite). Les pôles du demi-plan gauche s’amortissent, ceux de l’axe imaginaire oscillent sans fin, et ceux du demi-plan droit croissent.

| Place du pôle | Terme de la réponse | Comportement |
|---|---|---|
| sur l’axe réel négatif, *s* = −*a* | $e^{-at}$ | décroît sans osciller ; constante de temps 1/*a* |
| complexe dans le demi-plan gauche, $-\sigma\pm j\omega$ | $e^{-\sigma t}\sin\omega t$ | oscillation amortie |
| sur l’axe imaginaire, $\pm j\omega$ | $\sin\omega t$ | oscillation entretenue (limite de stabilité) |
| à l’origine, *s* = 0 | 1 (un échelon) | une constante subsiste (intégration) |
| dans le demi-plan droit | $e^{at}$ etc. (*a* > 0) | croît (instable) |

<a id="tab-places-poles-responses"></a>**Tableau 11.1** Places des pôles et réponses

La réponse indicielle d’un système du premier ordre $K/(Ts+1)$ est $y(t)=K(1-e^{-t/T})$ : elle atteint 63.2 % de sa valeur finale à *t* = *T* et 98.2 % à *t* = 4*T*. La constante de temps *T* est l’inverse de la grandeur du pôle −1/*T*.

- **Dans le simulateur** : la carte des pôles et zéros (section [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines)), le tableau des pôles et zéros (5.4), l’onglet **Modes** de la réponse temporelle (un terme par pôle), le critère de Routh–Hurwitz (5.5), et l’exercice autocorrigé **Pôles et réponses indicielles**. Faites glisser un pôle du procédé sur la carte des pôles et zéros pour voir la réponse changer aussitôt (section [4.6](#46-déplacer-les-pôles-et-les-zéros)).

### 11.2 Indicateurs du régime transitoire et systèmes du second ordre

Pour la réponse indicielle de la boucle fermée $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ avec 0 < ζ < 1,

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub> : dépassement, *t*<sub>p</sub> : temps du premier maximum, *t*<sub>s</sub> : temps de réponse). Les pôles sont $-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ : ζ fixe leur direction (θ étant l’angle entre l’axe réel négatif et la droite de l’origine au pôle, ζ = cos θ) et ω<sub>n</sub> leur distance à l’origine. Plus ζ est petit, plus la réponse oscille (figure [11.2](#fig-zeta)).

![Coefficient d’amortissement et réponse indicielle](fig/zeta.fr.svg)

<a id="fig-zeta"></a>**Figure 11.2** Réponses indicielles de systèmes du second ordre (ω<sub>n</sub> = 1). Plus ζ est petit, plus le dépassement est grand et l’oscillation longue ; pour ζ ≥ 1, il n’y a pas de dépassement.

En réponse fréquentielle, une résonance apparaît pour ζ < 1/√2, avec le pic de résonance $M_r=1/(2\zeta\sqrt{1-\zeta^2})$ en $\omega_r=\omega_n\sqrt{1-2\zeta^2}$. Pour la boucle du second ordre $\omega_n^2/(s(s+2\zeta\omega_n))$, ζ est lié au dépassement, à la marge de phase et au pic de résonance comme au tableau [11.2](#tab-damping-ratio-second-order). En règle approchée, la marge de phase en degrés vaut environ 100ζ.

| ζ | Dépassement *M*<sub>p</sub> | Marge de phase PM | Pic de résonance *M*<sub>r</sub> |
|---|---|---|---|
| 0.2 | 52.7 % | 22.6° | 8.14 dB |
| 0.3 | 37.2 % | 33.3° | 4.85 dB |
| 0.4 | 25.4 % | 43.1° | 2.70 dB |
| 0.5 | 16.3 % | 51.8° | 1.25 dB |
| 0.6 | 9.5 % | 59.2° | 0.35 dB |
| 0.7 | 4.6 % | 65.2° | — |
| 1.0 | 0 % | 76.3° | — |

<a id="tab-damping-ratio-second-order"></a>**Tableau 11.2** Coefficient d’amortissement de la boucle du second ordre, avec le dépassement, la marge de phase et le pic de résonance (pas de pic de résonance pour ζ ≥ 1/√2)

Un système d’ordre plus élevé est approché par ces formules quand une paire complexe la plus proche de l’axe imaginaire (les pôles dominants) domine.

- **Dans le simulateur** : l’onglet **Approximation du second ordre** de la réponse temporelle (avec la validité de l’approximation), l’onglet **Fréquentiel et temporel** du diagramme de Bode (figure [5.10](#fig-bode-freqtime)), et l’exercice autocorrigé **Réponse transitoire d’un système du second ordre**. Faire varier ζ du procédé **Second ordre** reproduit la figure [11.2](#fig-zeta).

### 11.3 Erreur statique

Quand la boucle ouverte *L*(*s*) a *q* pôles à l’origine, le système est de classe *q*. En appliquant le théorème de la valeur finale $e(\infty)=\lim_{s\to0}sE(s)$ à l’écart $E(s)=R(s)/(1+L(s))$, les constantes d’erreur

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

donnent les erreurs statiques pour des entrées unitaires du tableau [11.3](#tab-system-type-steady-state) (quand la boucle fermée est stable).

| Classe | Échelon | Rampe | Parabole |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

<a id="tab-system-type-steady-state"></a>**Tableau 11.3** Classe du système et erreur statique

![Erreur statique sur une rampe](fig/ramp.fr.svg)

<a id="fig-ramp"></a>**Figure 11.3** Réponse à une rampe de la boucle de classe 1 *L*(*s*) = 2/(*s*(*s*+1)). La sortie suit avec la même pente que la consigne, mais un retard constant 1/*K*<sub>v</sub> = 0.5 subsiste.

- **Dans le simulateur** : le panneau **Erreur statique** (section [5.6](#56-erreur-statique), figure [5.7](#fig-sse)) et l’exercice autocorrigé **Erreur statique**. Mettre *K*<sub>I</sub> à 0 montre comment l’intégrateur du correcteur PI augmente la classe d’une unité. Une consigne **Rampe (vitesse constante)** reproduit la figure [11.3](#fig-ramp).

### 11.4 Réponse fréquentielle et diagramme de Bode

Une sinusoïde $\sin\omega t$ appliquée à un système stable donne en régime permanent la sortie $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. Le diagramme de Bode trace le gain $20\log_{10}\lvert G(j\omega)\rvert$ [dB] et la phase ∠*G*(*j*ω) en fonction de la pulsation en échelle logarithmique.

Pour un produit de fonctions de transfert, les gains [dB] et les phases s’additionnent : on trace donc le diagramme en additionnant les droites des facteurs. Un pôle du premier ordre $1/(Ts+1)$ change la pente du gain de −20 dB/déc au-delà de sa pulsation de cassure 1/*T*, et la phase de 0° à −90° entre 0.1/*T* et 10/*T* (figure [11.4](#fig-first-order)). Un zéro du premier ordre fait l’inverse ; un intégrateur 1/*s* donne −20 dB/déc et −90° ; un retard pur $e^{-Ls}$ donne 0 dB et la phase −ω*L*.

![Diagramme de Bode d’un premier ordre avec ses asymptotes](fig/first-order.fr.svg)

<a id="fig-first-order"></a>**Figure 11.4** Diagramme de Bode du premier ordre 1/(*Ts*+1) avec ses asymptotes. À la cassure ω = 1/*T*, le gain vrai vaut −3 dB (le plus grand écart à l’asymptote) et la phase −45°.

| Facteur | Asymptote du gain | Phase |
|---|---|---|
| *K* | 20 log<sub>10</sub>\|*K*\| dB (horizontale) | 0° (−180° pour *K* < 0) |
| 1/*s* | −20 dB/déc, 0 dB en ω = 1 | −90° |
| 1/(*Ts*+1) | 0 dB sous 1/*T*, puis −20 dB/déc | 0° → −90° |
| *Ts*+1 | 0 dB sous 1/*T*, puis +20 dB/déc | 0° → +90° |
| second ordre (ω<sub>n</sub>, ζ) | 0 dB sous ω<sub>n</sub>, puis −40 dB/déc | 0° → −180° |
| $e^{-Ls}$ | 0 dB | −ω*L* (retard sans limite) |

<a id="tab-bode-plots-factors"></a>**Tableau 11.4** Diagrammes de Bode des facteurs

- **Dans le simulateur** : **Asymptotes de L**, **Facteurs des asymptotes** et l’onglet **Pulsations de cassure** du diagramme de Bode (section [5.7](#57-diagramme-de-bode), figure [5.8](#fig-bode-asym)). L’onglet **Entrée sinusoïdale** montre que le rapport d’amplitude et le déphasage en régime permanent sont égaux à *G*(*j*ω) (figure [5.9](#fig-bode-sine)).

### 11.5 Marges de stabilité et sensibilité

À la pulsation de croisement de phase ω<sub>pc</sub> (∠*L* = −180°) et à la pulsation de coupure ω<sub>gc</sub> (\|*L*\| = 1) [1],

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

La marge de gain indique de combien de fois le gain peut croître avant que la boucle devienne instable, la marge de phase de combien de degrés la phase peut retarder (figures [11.5](#fig-bode-margins) et [11.6](#fig-nyquist-margins)).

![Marges de stabilité sur le diagramme de Bode](fig/bode-margins.fr.svg)

<a id="fig-bode-margins"></a>**Figure 11.5** Marges de gain et de phase sur le diagramme de Bode (*L*(*s*) = 1/(*s*(*s*+1)(0.5*s*+1))). En ω<sub>pc</sub> = √2, où la phase vaut −180°, le gain vaut −9.5 dB, donc GM = 9.5 dB (un gain trois fois plus grand atteint la limite de stabilité) ; en ω<sub>gc</sub> = 0.75, où le gain vaut 0 dB, la phase vaut −147.4°, donc PM = 32.6°.

![Marges de stabilité sur le diagramme de Nyquist](fig/nyquist-margins.fr.svg)

<a id="fig-nyquist-margins"></a>**Figure 11.6** Le diagramme de Nyquist du même *L* que la figure [11.5](#fig-bode-margins). La traversée de l’axe réel négatif en −1/3 donne GM = 3 (9.5 dB), et l’angle où la courbe rencontre le cercle unité donne PM = 32.6°. Le cercle violet autour de −1 a pour rayon 1/*M*<sub>s</sub> ; la courbe le touche.

Le pic de sensibilité $M_s=\max_\omega\lvert S(j\omega)\rvert$ est l’inverse de la plus courte distance 1/*M*<sub>s</sub> du diagramme de Nyquist à −1, et $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 donne GM ≥ 6 dB et PM ≥ 29°. La sensibilité et la sensibilité complémentaire vérifient $S+T=1$ ; la base de la conception est un \|*S*\| petit aux basses fréquences (rejet des perturbations, suivi de la consigne) et un \|*T*\| petit aux hautes fréquences (réduction de l’effet du bruit).

- **Dans le simulateur** : l’onglet **Marges de stabilité** du diagramme de Bode, le cercle 1/Ms du diagramme de Nyquist, et le cahier des charges (section [7.1](#71-cahier-des-charges)). L’onglet **Fréquentiel et temporel** montre le lien entre marge de phase et dépassement (figure [5.10](#fig-bode-freqtime)).

### 11.6 Le critère de stabilité de Nyquist

Avec *P* le nombre de pôles de *L*(*s*) dans le demi-plan droit et *N* le nombre de tours de *L*(*j*ω) autour de −1 dans le sens horaire quand ω va de −∞ à ∞, le nombre de pôles en boucle fermée dans le demi-plan droit est

$$
Z=N+P
$$

La boucle fermée est stable quand *Z* = 0, c’est-à-dire quand *L*(*j*ω) entoure −1 dans le sens trigonométrique autant de fois qu’il y a de pôles instables en boucle ouverte. Quand la boucle ouverte est stable (*P* = 0), la condition est que *L*(*j*ω) n’entoure pas −1 (critère de Nyquist simplifié).

Exemple : *L*(*s*) = *K*/(*s* − 1) (*P* = 1). *L*(*j*ω) décrit un cercle de −*K* en ω = 0 jusqu’à 0 quand ω → ±∞. Pour *K* > 1, il entoure −1 une fois dans le sens trigonométrique (*N* = −1), donc *Z* = 0 et la boucle est stable ; pour *K* < 1, il ne l’entoure pas (*N* = 0), donc *Z* = 1 et la boucle est instable. C’est en accord avec la section [10.4](#104-exercice-4--stabiliser-un-procédé-instable) (stable pour *K*<sub>P</sub> > 1).

- **Dans le simulateur** : les onglets **Critère de stabilité de Nyquist** et **Image du contour** du diagramme de Nyquist (section [5.8](#58-diagramme-de-nyquist), figures [5.12](#fig-nyq-crit) et [5.13](#fig-nyq-map)), et l’exercice autocorrigé **Critère de stabilité de Nyquist**.

### 11.7 Le lieu des racines

Le chemin des racines de $1+kL(s)=0$ quand *k* va de 0 à ∞ a les propriétés suivantes :

- la condition d’angle $\angle L(s)=(2q+1)\cdot180^\circ$ et la condition de module $k=1/\lvert L(s)\rvert$ ;
- *n* branches partent des pôles en boucle ouverte, *m* aboutissent aux zéros, et *n* − *m* partent à l’infini le long d’asymptotes d’angles $(2q+1)\cdot180^\circ/(n-m)$ issues du centre $(\sum p_i-\sum z_i)/(n-m)$ ;
- sur l’axe réel, le lieu se trouve là où le nombre de pôles et zéros réels à droite est impair ; les points de séparation et de jonction sont les racines de $dk/ds=0$ qui sont sur le lieu ;
- les traversées de l’axe imaginaire ont lieu pour le *k* qui annule une ligne du tableau de Routh, aux racines de l’équation auxiliaire correspondante (exemple 1 de la section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur)).

Exemple : *L*(*s*) = 1/(*s*+1)<sup>3</sup> (*n* = 3, *m* = 0). Les asymptotes sont à 60°, 180° et −60° depuis le centre (−3)/3 = −1, et le lieu traverse l’axe imaginaire en *k* = 8, *s* = ±*j*√3 (la figure [5.15](#fig-pz-rules) montre *k* = 4 car *K*<sub>P</sub> = 2).

- **Dans le simulateur** : **Règles de construction du lieu des racines** et l’onglet **Règles du lieu** de la carte des pôles et zéros (section [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines)), l’exercice autocorrigé **Règles de construction du lieu des racines**, et **Correcteur à avance de phase (lieu des racines)** (section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)).

### 11.8 Systèmes à minimum de phase et relation gain-phase de Bode

Un système dont les zéros et les pôles sont tous dans le demi-plan gauche fermé, sans retard pur et de gain statique positif, est **à minimum de phase**. Parmi les systèmes de même gain, il a le moindre retard de phase, et sa phase est fixée par son gain (relation gain-phase de Bode) : [11]

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Là où le gain décroît avec une pente de *n*·20 dB/déc sur une large bande, la phase vaut environ *n*·90° (figure [11.7](#fig-gain-phase)). Ainsi, une boucle dont le gain décroît à −20 dB/déc près de ω<sub>gc</sub> a une grande marge de phase, et une boucle qui décroît à −40 dB/déc en a peu.

![La pente du gain et la phase](fig/gain-phase.fr.svg)

<a id="fig-gain-phase"></a>**Figure 11.7** Gain et phase du système à minimum de phase (*s*+1)/(*s*(10*s*+1)(0.1*s*+1)). Quand la pente du gain passe par −20 → −40 → −20 → −40 dB/déc, la phase varie entre −90° et −180°. La ligne en tirets vaut 90° × pente/(20 dB/déc) ; plus une bande de pente constante est large, plus elle s’approche de la phase.

Un zéro du demi-plan droit en *s* = *a* ajoute un retard de 2·arctan(ω/*a*) (jusqu’à 180°) sans changer le gain, et un retard pur *L* un retard de ω*L*. Tous deux réduisent la marge de phase d’autant plus que la boucle est rapide (ω<sub>gc</sub> élevé), ce qui limite la rapidité atteignable (section [10.5](#105-exercice-5--un-procédé-à-déphasage-non-minimal-et-la-limite-de-rapidité)).

- **Dans le simulateur** : l’onglet **Gain et phase** du diagramme de Bode (section [5.7](#57-diagramme-de-bode), figure [5.11](#fig-bode-gainphase)) et le modèle physique **Déphasage non minimal (réponse inverse)**.

### 11.9 Exemples résolus à la main et vérifiés dans le simulateur

Des problèmes de manuel résolus à la main, avec les étapes du calcul et la façon de vérifier la réponse dans le simulateur.

#### Exemple 1 : le critère de Routh–Hurwitz

*P*(*s*) = 1/(*s*+1)<sup>3</sup>, *C*(*s*) = *K* (correcteur P). L’équation caractéristique est $(s+1)^3+K=s^3+3s^2+3s+(1+K)=0$, avec le tableau de Routh du tableau [11.5](#tab-routh-table-example-1).

| Ligne | Première colonne | Deuxième colonne |
|---|---|---|
| *s*<sup>3</sup> | 1 | 3 |
| *s*<sup>2</sup> | 3 | 1 + *K* |
| *s*<sup>1</sup> | (3·3 − 1·(1+*K*))/3 = (8 − *K*)/3 | 0 |
| *s*<sup>0</sup> | 1 + *K* | |

<a id="tab-routh-table-example-1"></a>**Tableau 11.5** Le tableau de Routh de l’exemple 1

La première colonne est entièrement positive pour −1 < *K* < 8, le domaine de stabilité. En *K* = 8, la ligne *s*<sup>1</sup> s’annule, et l’équation auxiliaire $3s^2+9=0$ donne les pôles sur l’axe imaginaire, $s=\pm j\sqrt3$.

Vérification : choisissez le procédé **Troisième ordre (constantes de temps égales)** (*K* = 1, *T* = 1) et **Correcteur P**, et affichez le panneau **Critère de Routh–Hurwitz**. Avec *K*<sub>P</sub> = 2, la première colonne est 1, 3, 2, 3 (figure [5.6](#fig-routh)), et la plage du facteur de gain 0 < *k* < 4, soit *K*<sub>P</sub> < 8, est affichée. Avec *K*<sub>P</sub> = 8, la réponse temporelle oscille sans fin avec la période 2π/√3 ≈ 3.63 s.

#### Exemple 2 : erreur statique

*L*(*s*) = 2/(*s*(*s*+1)) a un pôle à l’origine, il est donc de classe 1, avec $K_v=\lim_{s\to0}s\cdot2/(s(s+1))=2$. Les racines de l’équation caractéristique en boucle fermée *s*<sup>2</sup> + *s* + 2 = 0 sont dans le demi-plan gauche, donc la boucle est stable : l’erreur statique vaut 0 pour un échelon unité et 1/*K*<sub>v</sub> = 0.5 pour une rampe unité.

Vérification : choisissez le procédé **Intégrateur + premier ordre** (*K* = 1, *T* = 1) et **Correcteur P** (*K*<sub>P</sub> = 2), et affichez le panneau **Erreur statique** (figure [5.7](#fig-sse)). Avec une consigne **Rampe (vitesse constante)**, l’écart de la réponse temporelle tend aussi vers 0.5 (figure [11.3](#fig-ramp)).

#### Exemple 3 : marge de phase et réponse du second ordre

*L*(*s*) = 1/(*s*(*s*+1)). La pulsation de coupure vérifie \|*L*(*j*ω)\| = 1, soit $\omega^2(\omega^2+1)=1$, donc $\omega^2=(\sqrt5-1)/2$ et ω<sub>gc</sub> = 0.786 rad/s. La phase est $\angle L=-90^\circ-\arctan\omega$, donc

$$
\mathrm{PM}=180^\circ-90^\circ-\arctan0.786=51.8^\circ
$$

La boucle fermée $1/(s^2+s+1)$ a ω<sub>n</sub> = 1 et ζ = 0.5, donc *M*<sub>p</sub> = 16.3 %, *t*<sub>p</sub> = π/√0.75 = 3.63 s et *t*<sub>s</sub> ≈ 4/(0.5·1) = 8 s (la ligne ζ = 0.5 du tableau [11.2](#tab-damping-ratio-second-order)).

Vérification : choisissez le procédé **Intégrateur + premier ordre** (*K* = 1, *T* = 1) et **Correcteur P** (*K*<sub>P</sub> = 1) ; l’onglet **Marges de stabilité** du diagramme de Bode montre la marge de phase de 51.8° en ω<sub>gc</sub> = 0.786 rad/s, et l’onglet **Fréquentiel et temporel** le dépassement et le temps de réponse (figure [5.10](#fig-bode-freqtime)).

#### Exemple 4 : asymptotes du diagramme de Bode et marge de phase

*L*(*s*) = 10/((*s*+1)(0.1*s*+1)). Le gain aux basses fréquences est 20 log<sub>10</sub>10 = 20 dB, décroissant à −20 dB/déc depuis la cassure à 1 rad/s et à −40 dB/déc depuis la cassure à 10 rad/s. L’asymptote donne 20 − 20 = 0 dB en ω = 10, mais le gain vrai est

$$
\lvert L(j10)\rvert=\frac{10}{\sqrt{1+100}\sqrt{1+1}}=0.704\ (-3.05\ \mathrm{dB})
$$

ce qui montre l’écart à une cassure. La pulsation de coupure exacte, tirée de $(1+\omega^2)(1+0.01\omega^2)=100$, est ω<sub>gc</sub> = 7.82 rad/s, où la phase vaut $-\arctan7.82-\arctan0.782=-120.7^\circ$, donc PM = 59.3°. Le système est du second ordre : la phase n’atteint jamais −180° et la marge de gain est infinie.

Vérification : choisissez le procédé **Saisir une fonction de transfert** avec le numérateur `10`, le dénominateur `(s+1)(0.1s+1)` et un retard nul, et **Correcteur P** (*K*<sub>P</sub> = 1) ; choisissez **Asymptotes de L** et **Facteurs des asymptotes** dans le diagramme de Bode (figure [5.8](#fig-bode-asym)). L’onglet **Marges de stabilité** montre la marge de phase de 59.3°.

#### Erreurs fréquentes

| Erreur | En réalité |
|---|---|
| Juger la stabilité d’après les pôles de la boucle ouverte *L* | La stabilité dépend des pôles en boucle fermée (racines de 1 + *L* = 0) ; la rétroaction peut stabiliser un procédé instable (section [10.4](#104-exercice-4--stabiliser-un-procédé-instable)) |
| S’attendre à ce qu’un gain plus élevé rende toujours la boucle plus rapide et plus précise | La marge de phase baisse, la réponse oscille, et finalement la boucle devient instable (sections [10.1](#101-exercice-1--correcteur-pid-dun-procédé-du-troisième-ordre), [11.5](#115-marges-de-stabilité-et-sensibilité)) |
| Utiliser les formules d’erreur statique pour une boucle instable | Le théorème de la valeur finale ne vaut que si la boucle fermée est stable |
| Appliquer les formules du second ordre à n’importe quel système d’ordre plus élevé | Elles ne l’approchent que si les pôles dominants dominent et qu’aucun zéro n’est proche (figure [5.3](#fig-time-so2)) |
| Lire la marge de phase ailleurs qu’à la pulsation de coupure | PM est la phase à la pulsation où \|*L*\| = 1 (0 dB) |
| Chercher un retard pur dans le gain du diagramme de Bode | Un retard pur ne change pas le gain ; il ne fait que retarder la phase (tableau [11.4](#tab-bode-plots-factors)) |

<a id="tab-common-mistakes"></a>**Tableau 11.6** Erreurs fréquentes

## 12. Utiliser le simulateur en cours

### 12.1 En cours magistral

- Les graphiques changent à mesure qu’un curseur bouge : on peut montrer devant les étudiants le lien entre un paramètre et la réponse. Sur un vidéoprojecteur, n’affichez que les graphiques utiles, en grand, avec **Affichage › Disposition**.
- **Garder la réponse actuelle** conserve la réponse précédente, pour expliquer l’effet d’un changement.
- Le simulateur affiche les mêmes grandeurs que la théorie (chapitre [11](#11-lessentiel-de-lautomatique-et-le-simulateur)) — marge de phase, constantes d’erreur, tableau de Routh, *Z* = *N* + *P* — si bien que les calculs au tableau peuvent être vérifiés sur-le-champ.

### 12.2 Donner des exercices et des travaux

- Enregistrez les réglages avec un énoncé et une note comme **scénario** et distribuez-le sous forme de lien ou de fichier (section [9.2](#92-distribuer-en-cours)).
- Les **Exercices autocorrigés** et l’**Exercice d’estimation** donnent à tous le même énoncé par sorte et numéro ; les étudiants travaillent avec **Vérifier** et **Afficher les étapes**.
- Les **Exercices de conception** diffèrent par leur numéro, en procédé comme en cahier des charges : attribuer un numéro à chaque étudiant donne à chacun un sujet propre. Le simulateur le note, et les étudiants peuvent enregistrer leur résultat comme scénario pour le rendre.

### 12.3 Un plan de cours

Le tableau [12.1](#tab-course-plan) propose des fonctions pour chaque semaine d’un cours d’automatique classique.

| Semaine | Sujet | Fonctions |
|---|---|---|
| 1 | L’idée de la rétroaction | Schéma-bloc, réponse temporelle, comparaison avec le procédé seul |
| 2 | Fonctions de transfert et schémas-blocs | Saisie de fonctions de transfert, fonctions de transfert de la boucle, modèles physiques, exercices sur la fonction de transfert d’un modèle physique et la réduction de schémas-blocs |
| 3 | Réponses du premier et du second ordre | Premier et second ordre, approximation du second ordre, modèles physiques, exercice d’estimation (réponse indicielle) |
| 4 | Pôles et réponse | Carte des pôles et zéros, modes, déplacement des pôles, exercices sur les pôles et réponses indicielles et sur les fractions partielles |
| 5 | Critères de stabilité | Routh–Hurwitz, exercice sur le tableau de Routh, procédés instables (exercice 4 ; lévitation magnétique et pendule inversé, exercices 7 et 8) |
| 6 | Erreur statique | Panneau d’erreur statique, sortes de consigne, exercice sur l’erreur statique, un procédé de classe 1 (moteur à courant continu, exercice 6) |
| 7 | Réponse fréquentielle | Diagramme de Bode, entrée sinusoïdale, asymptotes, exercices sur la réponse sinusoïdale et les asymptotes, exercice d’estimation (diagramme de Bode) |
| 8 | Critère de Nyquist | Lieu de Nyquist, image du contour, exercice sur Nyquist |
| 9 | Marges de stabilité | Marges de stabilité, diagramme de Nichols, fréquentiel et temporel, exercice sur les marges |
| 10 | Lieu des racines | Lieu des racines, règles de construction, lieu des racines en fonction d’un paramètre, exercices sur les règles de construction et le gain sur le lieu |
| 11 | Correcteur PID | PID, réglage automatique, balayage (exercices 1 et 2), compensation pôle-zéro (réservoirs, exercice 9), exercices de conception « Rejet de perturbation » et « Stabilisation d’un procédé instable » |
| 12 | Conception de correcteurs | Conception de correcteurs à avance et à retard de phase (réponse fréquentielle et lieu des racines), exercice de conception « Correcteur à avance et retard de phase » |
| 13 | Commande à deux degrés de liberté et anticipation | PID à deux degrés de liberté (exercice 3), anticipation et cascade, exercice de conception « Commande à deux degrés de liberté » |
| 14 | Limites de la commande | Retard pur, déphasage non minimal, gain et phase (exercice 5), saturation et anti-emballement, exercice de conception « Saturation et anti-emballement » |
| 15 | Exercice final de conception | Exercices de conception, cahier des charges |

<a id="tab-course-plan"></a>**Tableau 12.1** Un plan de cours

## 13. Langue, téléphones, clavier et données

- **Langue** : choisissez le japonais, l’anglais, le chinois, le coréen, le thaï, le français, l’allemand, l’espagnol, le portugais ou le russe en haut à droite ; le choix est mémorisé.
- **Écrans étroits** : les panneaux se placent sur une colonne et les menus perdent leurs icônes. Sur téléphone, la barre du bas bascule entre **Réglages** et **Graphiques**.
- **Clavier** : tous les menus, poignées et boutons fonctionnent au clavier. Dans un menu, <span class="kbd">↑</span> <span class="kbd">↓</span> déplacent et <span class="kbd">Entrée</span> choisit ; <span class="kbd">Échap</span> ferme un menu ou le manuel.
- **Données** : le calcul se fait dans le navigateur, et le simulateur n’envoie ni réglages ni résultats nulle part. Les scénarios enregistrés, la disposition et la langue ne sont conservés que dans ce navigateur. À l’ouverture de la page, le navigateur charge des polices depuis Google Fonts et MathJax (pour les formules) depuis jsDelivr ; comme pour toute page web, ces services et le serveur de la page voient l’adresse IP et le type de navigateur, mais pas les réglages. Un lien créé avec **Copier le lien** place les réglages après `#` dans l’adresse, une partie que le navigateur n’envoie pas au serveur.

## 14. Précision numérique

Les résultats viennent d’un calcul numérique et comportent de petites erreurs. Comparées à des solutions exactes ou à des valeurs calculées bien plus précisément par d’autres moyens, les erreurs restent dans les limites suivantes.

- **Réponse temporelle** (représentation d’état, discrétisée exactement avec l’exponentielle de matrice [15]) : une boucle linéaire (sans retard pur, saturation ni bruit ; consigne en échelon, rampe, parabole ou sinus) est résolue exactement, aux erreurs d’arrondi près, et son dépassement, son temps de montée et son temps de réponse sont trouvés exactement entre les points enregistrés. Autres boucles : environ 0.3 % de l’amplitude de la réponse (dépassement à 0.1 point près, temps de montée et de réponse à 0.5 % près), avec un pas de temps plus petit en proportion de ζ pour les boucles peu amorties.
- **Diagrammes de Bode et de Nyquist** : calculés directement à partir de la fonction de transfert (retard pur exact). Les marges de phase et de gain et la bande passante sont trouvées exactement entre les points de fréquence (erreurs d’arrondi seulement), Ms à une erreur relative de 10<sup>−6</sup> près. Les résultats concordent avec python-control.
- **Pôles et zéros** (la méthode de Durand–Kerner [16]) : à 10<sup>−9</sup> près quand ils sont distincts. Un pôle de multiplicité *k* ne peut être trouvé qu’à quelques fois 10<sup>−16/*k*</sup> près (2×10<sup>−5</sup> pour un pôle triple), une limite du problème lui-même, non de la méthode.
- **Retard pur** : les réponses temporelle et fréquentielle utilisent le retard exact. Les pôles et le lieu des racines utilisent l’approximation de Padé d’ordre 3 [34] ; pour *L*/*T* ≤ 3, les pôles principaux sont à environ 10<sup>−3</sup> près.
- **Analyses de la boucle** : le domaine stable de *k* (Routh–Hurwitz et lieu des racines), les erreurs statiques, les tours de Nyquist, les asymptotes et les règles de construction du lieu des racines concordent avec les valeurs exactes à 10<sup>−9</sup> près (avec un retard pur, le domaine stable de *k* utilise l’approximation de Padé). Les pics de Mt et de \|*G*<sub>yd</sub>\| sont à 10<sup>−5</sup> près et la bande passante à 2×10<sup>−4</sup> près (en relatif).

Remarque : la réponse est enregistrée en 4000 points sur la durée de simulation, si bien que des variations beaucoup plus rapides que (durée de simulation)/4000 échappent ; raccourcissez alors la durée de simulation. Le *u* tracé est aussi pris en ces points, si bien qu’un pic très bref (comme le coup de dérivée qui s’éteint en environ 1/*N*) peut paraître plus bas qu’il n’est.

La méthode et tous les résultats sont dans [ACCURACY.md](https://github.com/m-koga/sigmaomega/blob/main/ACCURACY.md) sur GitHub.

## 15. Rapidité

Tout le calcul se fait dans le navigateur à chaque changement. Mesuré dans Chrome sur un ordinateur ordinaire, et avec le processeur ralenti 4 fois (à peu près un smartphone) :

- **Ouverture de la page** : après le téléchargement (environ 1.4 Mo, plus 0.7 Mo pour les formules la première fois), les graphiques apparaissent en environ 0.33 s (1.3 s ralenti), et les formules un peu plus tard.
- **Modifier une valeur** : refaire tout le calcul et le tracé prend 4–23 ms avec les graphiques affichés au départ, 31–60 ms avec tous les graphiques affichés (0.16–0.28 s ralenti) : cela paraît immédiat.
- **Faire glisser un curseur** : les graphiques suivent environ 20–30 fois par seconde (5–7 ralenti), chaque fois avec des résultats complets.
- **Balayage d’un paramètre** : un changement calcule les 8 valeurs, en 0.06–0.22 s (jusqu’à environ 1 s ralenti).
- **Changer de langue** : réécrit tous les textes de la page, en environ 0.15 s (0.7 s ralenti).

Le travail d’un changement a des limites supérieures (au plus 400 000 pas de temps, 2400 fréquences et 8 valeurs de balayage), si bien que la page ne s’arrête jamais longtemps. Sur un appareil lent, masquez les graphiques inutilisés (la carte des pôles et zéros avec le lieu des racines est la plus lourde) et désactivez le balayage pendant que vous déplacez des curseurs.

La méthode et tous les résultats sont dans [PERFORMANCE.md](https://github.com/m-koga/sigmaomega/blob/main/PERFORMANCE.md) sur GitHub.

## 16. Dépannage

**Pas d’indicateurs, et les courbes sortent du graphique**  
La boucle fermée est instable et la réponse diverge. Baissez le gain, ou regardez la carte des pôles et zéros et le domaine stable de *k*.

**Seule une partie d’une courbe est visible**  
Le graphique est peut-être agrandi : appuyez sur **Ajuster** ou double-cliquez dessus. Pour le diagramme de Bode, vérifiez aussi si la plage de fréquences a été réglée à la main (**auto** la rétablit).

**Une fonction de transfert n’est pas acceptée**  
Lisez le message sous le champ. Un procédé doit être strictement propre et un correcteur propre. Écrivez une dérivée idéale *K*<sub>D</sub>*s* avec un filtre, comme *K*<sub>D</sub>*s*/(τ*s*+1).

**Aucun temps de réponse n’est affiché**  
La réponse n’est pas entrée dans la bande ±2 % pendant la durée de simulation. Allongez-la dans l’onglet **Durée de simulation** sous la réponse temporelle.

**Le panneau d’erreur statique et la simulation ne concordent pas**  
La simulation est peut-être trop courte pour atteindre le régime permanent. Le panneau ne tient pas compte non plus de la perturbation, du bruit ni de la saturation.

**Avec un retard pur, les pôles et le lieu des racines diffèrent un peu**  
Ils utilisent l’approximation de Padé d’ordre 3 du retard ; les réponses temporelle et fréquentielle sont exactes (chapitre [14](#14-précision-numérique)).

**Les formules ne s’affichent pas**  
MathJax, qui affiche les formules, n’a pas pu être chargé depuis Internet. Vérifiez la connexion et rouvrez la page ; le calcul et les graphiques fonctionnent sans lui.

**Les fichiers ou les images ne sont pas enregistrés**  
Certains environnements ne peuvent pas télécharger. Le simulateur copie alors dans le presse-papiers (ou, à défaut, affiche le texte sélectionné pour une copie à la main).

**La disposition est cassée**  
Utilisez **Affichage › Réinitialiser la disposition** ; les réglages sont conservés.

**Revenir aux réglages initiaux**  
Utilisez **Fichier › Comparer et réinitialiser › Valeurs par défaut** ; les scénarios enregistrés sont conservés.

## 17. Référence des fonctions

Ce chapitre décrit toutes les fonctions du simulateur, par menu et par endroit de l’écran, dans des tableaux de même forme. Les colonnes sont :

- **Fonction** : le nom à l’écran (en gras) et son emplacement ; ①②… sont les numéros de la figure en tête de chaque section.
- **Ce qu’elle fait** : à quoi sert la fonction.
- **Comment l’utiliser** : les étapes.
- **À regarder** : ce qu’il faut vérifier en l’utilisant, et le point à apprendre, avec la section qui l’explique en détail.

Pour trouver une fonction d’après ce que vous voulez faire, utilisez le tableau de la section [17.9](#179-trouver-une-fonction-daprès-ce-que-lon-veut-faire).

### 17.1 L’écran et l’en-tête

![L’écran et l’en-tête](img/ref-header.fr.webp)

<a id="fig-ref-header"></a>**Figure 17.1** L’écran avec le scénario « Exercice : correcteur PID d’un procédé du troisième ordre » chargé. Numéros : ① Langue, ② Version, ③ Aide, ④ panneau des réglages, ⑤ bandeau de la tâche.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Langue** (en haut à droite) | Choisit la langue de l’écran parmi 10 | Choisissez dans le menu en haut à droite ; le choix est mémorisé | Pratique aussi pour vérifier un terme en japonais (annexe [D](#annexe-d-glossaire)) |
| ② **Version** (en haut à droite) | Ouvre l’historique des modifications | Appuyez sur le numéro de version | Nouvelles fonctions et corrections |
| ③ **Aide** (à droite de la barre de menus) | Ouvre le manuel d’utilisation dans l’application | Appuyez : une boîte avec sommaire s’ouvre ; <span class="kbd">Échap</span> la ferme | Une forme courte de ce manuel, avec les étapes des quatre exercices |
| ④ Panneau des **Réglages** (à gauche) | Affiche la carte choisie | **≪** le replie, **≫** l’ouvre, **⇔** l’élargit à la moitié de la fenêtre ; faites glisser son bord droit pour le redimensionner | Le menu de la carte est souligné en rouge |
| ⑤ **Bandeau de la tâche** (au-dessus des graphiques) | Affiche le nom et la tâche ou la note d’un scénario chargé | Apparaît au chargement d’un scénario ; **×** le ferme | Les conditions d’un travail donné en cours |
| **Écrans étroits** (téléphones) | Place les panneaux sur une colonne | Basculez avec **Configuration** et **Graphiques** dans la barre du bas | Réglages et graphiques tour à tour sur un écran haut |
| **Installer comme application** | Ouvre le simulateur depuis l’écran d’accueil ou le bureau | Sur le site GitHub Pages, « Ajouter à l’écran d’accueil » ou « Installer » du navigateur | Même installée, la page s’ouvre depuis Internet ; hors ligne, ouvrez un `index.html` téléchargé (section [1.3](#13-configuration-requise-et-ouverture-du-simulateur)) |
| **Clavier** | Fonctionne sans souris | Menus avec <span class="kbd">↑</span> <span class="kbd">↓</span> et <span class="kbd">Entrée</span>, poignées avec les flèches, <span class="kbd">Échap</span> ferme | Tous les menus, poignées et boutons |

<a id="tab-features-screen-header"></a>**Tableau 17.1** Fonctions de l’écran et de l’en-tête

### 17.2 Menu « Fichier »

![Menu « Fichier »](img/ref-file.fr.webp)

<a id="fig-ref-file"></a>**Figure 17.2** La carte « Enregistrer et charger » (menu **Fichier**). Numéros : ① nom et tâche ou note, ② Enregistrer dans ce navigateur, ③ Copier comme texte, ④ Copier le lien, ⑤ Enregistrer dans un fichier, ⑥ Enregistrer aussi la disposition, ⑦ listes des scénarios enregistrés et des exemples.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Enregistrer et charger › Nom, Tâche ou remarque** | Donne à un scénario un nom et un texte affiché à son chargement | Saisissez-les, puis appuyez sur un bouton d’enregistrement | La tâche ou la note apparaît au-dessus des graphiques (17.1) |
| ② **Enregistrer dans ce navigateur** | Enregistre les réglages actuels dans ce navigateur comme scénario | Appuyez : le scénario rejoint la liste en dessous ; **Charger** ou supprimez-le là | Pas transmis à un autre navigateur ou appareil |
| ③ **Copier comme texte** / **Charger depuis un texte** | Transmet les réglages sous forme de texte | Collez le texte copié dans un message ; le destinataire le colle dans la zone et appuie sur **Charger depuis un texte** | Pratique pour des réglages courts (section [9.2](#92-distribuer-en-cours)) |
| ④ **Copier le lien** | Crée un lien qui ouvre la page avec les réglages | Appuyez et partagez le lien | Les réglages sont après `#` dans l’adresse et ne sont pas envoyés au serveur |
| ⑤ **Enregistrer dans un fichier** / **Charger depuis un fichier** | Conserve ou distribue des scénarios dans un fichier .json | Distribuez le fichier enregistré ; chargez-le avec **Charger depuis un fichier** | Plusieurs scénarios peuvent tenir dans un fichier |
| ⑥ **Enregistrer aussi la disposition** / **Appliquer la disposition enregistrée dans un scénario** | Met les graphiques affichés et leur disposition dans le scénario | Cochez avant d’enregistrer ; choisissez au chargement s’il faut l’appliquer | Pour distribuer le même écran en cours |
| ⑦ Liste **Exemples** | Charge les quatre scénarios d’exercice | Appuyez sur **Charger** | Utilisés dans les étapes du chapitre [10](#10-faire-les-exercices) |
| **Comparer et réinitialiser › Garder la réponse actuelle** | Garde la réponse actuelle en ligne grise (jusqu’à 4) | Appuyez, puis changez un réglage | L’avant et l’après sur le même graphique (section [7.6](#76-comparer-des-réponses)) |
| **Effacer les réponses gardées** | Retire les lignes gardées | Appuyez | |
| **Valeurs par défaut** | Ramène tous les réglages aux premiers | Appuyez | Les scénarios enregistrés sont conservés |

<a id="tab-features-menu-file"></a>**Tableau 17.2** Fonctions du menu « Fichier »

### 17.3 Menu « Graphiques »

![Menu « Graphiques »](img/ref-panels.fr.webp)

<a id="fig-ref-panels"></a>**Figure 17.3** Le menu **Graphiques** ouvert ; ✓ marque les panneaux affichés. Numéros : ① Schéma-bloc, ② Réponse temporelle, ③ Fonctions de transfert, ④ Fonctions de transfert de la boucle, ⑤ Pôles et zéros, ⑥ Diagramme de Bode, ⑦ Diagramme de Nyquist, ⑧ Diagramme de Nichols, ⑨ Carte des pôles et zéros, ⑩ Tous.

Affiche ou masque les panneaux ; on peut en choisir plusieurs à la suite, et ⑩ **Tous** affiche tous les panneaux de la liste.

| Panneau | Ce qu’il fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Schéma-bloc** | Montre la structure de la boucle actuelle | Basculez entre **Système bouclé** et **Procédé seul** en haut à droite | La saturation, la perturbation et le bruit ne sont dessinés que s’ils sont utilisés (section [5.1](#51-schéma-bloc)) |
| ② **Réponse temporelle** (sortie et consigne, commande) | Montre *y*, *r*, *u* en fonction du temps avec les indicateurs de la réponse | Les onglets en dessous basculent entre indicateurs, approximation du second ordre, modes, durée de simulation et affichage | Dépassement et temps de réponse (section [5.2](#52-réponse-temporelle)) |
| ③ **Fonctions de transfert P(s), C(s)** | Montre les formules du procédé et du correcteur | **MATLAB** et **Python** les copient sous forme de code | En paramètres et avec leurs valeurs |
| ④ **Fonctions de transfert de la boucle** | Montre les formules de *L*, *S*, *T*, *G*<sub>yr</sub>, *G*<sub>yd</sub> | Choisissez avec les boutons du panneau | Le dénominateur est le polynôme caractéristique (section [5.3](#53-fonctions-de-transfert-et-fonctions-de-transfert-de-la-boucle)) |
| ⑤ **Pôles et zéros** | Montre un tableau des pôles et zéros de la fonction de transfert choisie | Choisissez avec les boutons du panneau | Pôles du demi-plan droit en rouge |
| **Critère de Routh–Hurwitz** | Montre le tableau de Routh et le domaine stable de *k* | Affiché depuis le bas du menu **Analyse et conception** | Les changements de signe de la première colonne (section [5.5](#55-critère-de-routhhurwitz)) |
| **Erreur statique** | Montre la classe du système, les constantes d’erreur et les erreurs statiques | Affiché depuis le bas du menu **Analyse et conception** | Valable seulement pour une boucle fermée stable (section [5.6](#56-erreur-statique)) |
| ⑥ **Diagramme de Bode** | Montre le gain, la phase et les marges de stabilité | Les onglets en dessous basculent entre courbes, marges, entrée sinusoïdale et plus | Marges de phase et de gain (section [5.7](#57-diagramme-de-bode)) |
| ⑦ **Diagramme de Nyquist** | Montre *L*(*j*ω) par rapport à −1 | Les onglets en dessous basculent entre le critère et l’image du contour | *Z* = *N* + *P* (section [5.8](#58-diagramme-de-nyquist)) |
| ⑧ **Diagramme de Nichols** | Montre le gain en fonction de la phase avec les contours M | Agrandissez près de −180° et 0 dB | Le pic de résonance *M*<sub>t</sub> (section [5.9](#59-diagramme-de-nichols)) |
| ⑨ **Carte des pôles et zéros** | Montre les pôles en boucle fermée et le lieu des racines | Les onglets en dessous basculent entre éléments affichés, stabilité, règles du lieu et plus | Si les pôles sont dans le demi-plan gauche (section [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines)) |

<a id="tab-panels"></a>**Tableau 17.3** Les panneaux

### 17.4 Menu « Système »

![Menu « Système »](img/ref-system.fr.webp)

<a id="fig-ref-system"></a>**Figure 17.4** Le menu **Système** ouvert ; choisir un élément affiche sa carte dans le panneau des réglages. Numéros : ① procédé, ② correcteur, ③ consigne, ④ perturbation, ⑤ bruit de mesure, ⑥ saturation de l’actionneur.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Procédé P(s)** › systèmes de base | Choisit un premier ordre, un second ordre, un troisième ordre, un premier ordre + retard, un intégrateur + premier ordre ou un premier ordre instable | Choisissez dans le menu ; changez les paramètres avec les curseurs | Formules et plages à l’annexe [A](#annexe-a-procédés) |
| ① **Procédé P(s)** › **Modèles physiques** | Choisit le système masse–ressort–amortisseur, le circuit RLC, les moteurs à courant continu, les réservoirs, le pendule inversé, la lévitation magnétique ou le déphasage non minimal | Choisissez dans le groupe en bas du menu ; changez les grandeurs physiques | La figure, les équations et la fonction de transfert dans la carte (figure [4.2](#fig-plant-card)) |
| ① **Saisir une fonction de transfert** | Saisit un numérateur et un dénominateur quelconques | Écrivez-les comme `(s+1)^2` ou `[1 3 2]` ; un retard pur peut être ajouté | Pôles, zéros et stabilité s’affichent pendant la saisie (section [4.2](#42-écrire-une-fonction-de-transfert)) |
| ② **Correcteur C(s)** › P, PI, PD, PID | Choisit un correcteur de type PID et ses gains | Curseurs ou champs (<span class="kbd">Entrée</span> accepte aussi des valeurs hors plage) | La dérivée a un coefficient de filtre *N* (tableau [4.2](#tab-transfer-functions-controllers)) |
| ② **Correcteur C(s)** › correcteurs à avance, à retard, avance-retard | Choisit un correcteur et ses *K*<sub>c</sub>, *T*, α, β | La carte de la section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase) peut aussi les régler avec **Appliquer au correcteur** | Comment un correcteur ajoute de la phase (section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)) |
| ② **Correcteur C(s)** › Saisir une fonction de transfert | Fait du correcteur une fonction de transfert quelconque | Saisissez le numérateur et le dénominateur ; elle peut être convertie depuis les réglages PID actuels | Il suffit qu’elle soit propre |
| ② **PI-D** | Fait agir le terme D sur la sortie *y* seulement | Cochez-le (pour les correcteurs de type PID) | Un échelon de consigne ne donne plus de coup sur la commande |
| ② **PID à deux degrés de liberté** | Ne change que la réponse à la consigne avec les poids *b*, *c* | Cochez-le et changez *b*, *c* | Marges de stabilité et réponse aux perturbations inchangées (section [10.3](#103-exercice-3--pondération-de-consigne-pid-à-deux-degrés-de-liberté)) |
| ③ **Consigne r(t)** | Choisit un échelon, une rampe, une parabole, un trapèze, une impulsion rectangulaire, un signal carré, une sinusoïde ou une impulsion de Dirac | Choisissez la sorte et réglez son amplitude, son instant de départ, sa période, etc. | Formules à l’annexe [B](#annexe-b-signaux-de-consigne) |
| ④ **Perturbation d** › **Ajouter une perturbation en échelon (à l’entrée du procédé)** | Ajoute une perturbation en échelon *d* à l’entrée du procédé à partir d’un instant donné | Cochez-la et réglez son amplitude et son instant | Écart maximal et temps de rétablissement (tableau [5.1](#tab-response-metrics)) |
| ⑤ **Bruit de mesure n** | Ajoute un bruit blanc d’écart type σ<sub>n</sub> à la sortie mesurée | Cochez **Ajouter un bruit de mesure (sur la sortie mesurée)** et réglez σ<sub>n</sub> | Les mêmes réglages donnent le même bruit à chaque fois |
| ⑥ **Saturation de l’actionneur** | Limite la commande à \|*u*\| ≤ *u*<sub>max</sub> | Cochez **Activer la saturation** et changez *u*<sub>max</sub> | *u* plafonne même avec un grand gain |
| ⑥ **Anti-emballement** | Arrête l’intégrateur pendant la saturation | Comparez la réponse avec et sans | Avec la saturation, un intégrateur qui s’emballe dépasse beaucoup |

<a id="tab-features-menu-system-setup"></a>**Tableau 17.4** Fonctions du menu « Système »

### 17.5 Menu « Analyse et conception »

![Menu « Analyse et conception »](img/ref-ana.fr.webp)

<a id="fig-ref-ana"></a>**Figure 17.5** Le menu **Analyse et conception** ouvert ; les cinq premiers éléments sont des cartes, les deux derniers affichent ou masquent des panneaux. Numéros : ① Cahier des charges, ② Réglage automatique, ③ Conception de correcteurs à avance et retard de phase, ④ Anticipation et commande en cascade, ⑤ Balayage de paramètre, ⑥ Critère de Routh–Hurwitz, ⑦ Erreur statique.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Cahier des charges** | Vérifie des spécifications sur le dépassement, le temps de réponse, le temps de montée, l’erreur statique, la marge de phase, la marge de gain, le pic de sensibilité et le coefficient d’amortissement | Cochez celles à utiliser et saisissez leurs valeurs ; **Afficher le cahier des charges sur les graphiques** dessine leurs lignes et régions | Les spécifications temporelles ne sont vérifiées que pour les consignes échelon et trapèze ; la région sur la carte des pôles et zéros utilise des approximations du second ordre (annexe [C](#annexe-c-cahier-des-charges)) |
| ② **Réglage automatique (règles de réglage)** | Trouve des gains PID avec une règle de réglage | Choisissez la règle et le type de correcteur, puis **Appliquer au correcteur** | Des règles différentes donnent des réponses très différentes (tableau [7.1](#tab-tuning-rules), section [10.1](#101-exercice-1--correcteur-pid-dun-procédé-du-troisième-ordre)) |
| ③ **Conception de correcteurs à avance et retard de phase** | Conçoit un correcteur par la réponse fréquentielle ou le lieu des racines | Saisissez la marge de phase visée, le gain et la marge supplémentaire (ou ζ et ω<sub>n</sub>), lisez les étapes, puis **Appliquer au correcteur** | Si la marge de phase finale atteint la cible (section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase)) |
| ④ **Anticipation et commande en cascade** | Compare une structure modifiée avec la rétroaction seule | Choisissez la **Structure** et changez ses paramètres | Écart maximal, temps de rétablissement et IAE dans le tableau (section [7.4](#74-anticipation-et-commande-en-cascade)) |
| ⑤ **Balayage de paramètre** | Superpose les résultats pour jusqu’à 8 valeurs d’un paramètre | Cochez-le et choisissez le paramètre et les valeurs ; **Valeurs autour du réglage actuel** les remplit ; appuyez sur une ligne du tableau pour utiliser cette valeur | Superposé sur la réponse temporelle, les diagrammes de Bode et de Nyquist de *L* et les pôles en boucle fermée (section [7.5](#75-balayage-de-paramètre)) |
| ⑥ **Critère de Routh–Hurwitz** (panneau) | Trouve la stabilité et le domaine stable de *k* avec le tableau de Routh | Affiché avec l’élément en bas du menu | Exemple 1 de la section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) |
| ⑦ **Erreur statique** (panneau) | Trouve la classe du système et les erreurs statiques | Affiché avec l’élément en bas du menu | Exemple 2 de la section [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) |

<a id="tab-features-menu-analysis-design"></a>**Tableau 17.5** Fonctions du menu « Analyse et conception »

### 17.6 Menu « Exercices »

![Menu « Exercices »](img/ref-exer.fr.webp)

<a id="fig-ref-exer"></a>**Figure 17.6** Le menu **Exercices** ouvert : les sortes d’exercices regroupées par thème dans l’ordre d’apprentissage, les thèmes en colonnes côte à côte (une seule colonne sur un téléphone, où la liste défile). Numéros : ① un thème, numéroté dans l’ordre d’apprentissage, ② une sorte de l’exercice d’estimation, ③ une sorte des exercices autocorrigés, ④ une sorte des exercices de conception.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① Thèmes (de 1. Fonctions de transfert et schémas-blocs à 6. Conception de correcteurs) | Range les exercices dans l’ordre où on les apprend | Avancez à partir du premier thème | Le plan de cours du tableau [12.1](#tab-course-plan) |
| ② **Exercice d’estimation** (estimer le procédé d’après sa réponse indicielle ou son diagramme de Bode) | Estime les paramètres d’un procédé caché lus sur un graphique | Choisissez le **Numéro de l’exercice**, saisissez les estimations et appuyez sur **Vérifier** | ✓ à 10 % près ; comment estimer à la section [8.1](#81-exercice-destimation) |
| ③ **Exercices autocorrigés** (13 sortes) | Problèmes sur les modèles physiques, les schémas-blocs, les systèmes du second ordre, les pôles et réponses, les fractions partielles, les tableaux de Routh, les erreurs statiques, les entrées sinusoïdales, les asymptotes de Bode, Nyquist, les marges, les lieux des racines et le gain sur le lieu | Choisissez la sorte et le numéro, saisissez les réponses et appuyez sur **Vérifier** | **Afficher les étapes** donne la solution pas à pas (tableau [8.2](#tab-kinds-self-check-exercise)) |
| ④ **Exercices de conception** (7 sortes) | Concevoir un correcteur pour le procédé et le cahier des charges d’un numéro | **Préparer l’exercice** → régler le correcteur → **Noter** | **Afficher un exemple** donne une conception de référence (section [8.3](#83-exercices-de-conception)) |
| **Numéro de l’exercice**, **Nouvel exercice** | Fixe le problème par un numéro | Saisissez un numéro, ou tirez-en un au hasard avec **Nouvel exercice** | Le même numéro donne à tous le même problème |
| **Utiliser ce procédé** | Fait du système de l’exercice le procédé du simulateur | Appuyez après la vérification | La réponse peut être vérifiée sur les autres graphiques |

<a id="tab-features-menu-exercises"></a>**Tableau 17.6** Fonctions du menu « Exercices »

### 17.7 Menu « Affichage »

![Menu « Affichage »](img/ref-view.fr.webp)

<a id="fig-ref-view"></a>**Figure 17.7** Le menu **Affichage** ouvert ; ✓ marque le choix actuel. Numéros : ① une colonne (deux colonnes et une rangée de même), ② Libre, ③ Rangées, ④ Indicateurs, ⑤ Réinitialiser la disposition.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① **Disposition** › une colonne, deux colonnes, une rangée | Le schéma-bloc en haut sur toute la largeur, les autres panneaux en dessous | Choisissez-la simplement | Une colonne ou une rangée se lit bien au vidéoprojecteur |
| ② **Disposition** › **Libre (glisser ⠿)** | Place librement les panneaux sur jusqu’à 4 colonnes | Faites glisser le **⠿** d’un panneau ou son titre | Mettez côte à côte les graphiques à comparer |
| ③ **Disposition** › **Rangées (glisser ⠿)** | 1 à 3 panneaux côte à côte dans chaque rangée | Faites glisser **⠿** vers une autre rangée | Les panneaux d’une rangée ont la même hauteur |
| ④ **Indicateurs** › **Cartes**, **Tableau** | Affiche les indicateurs de la réponse en cartes ou en tableau | Choisissez simplement | Un tableau convient pour voir beaucoup d’indicateurs d’un coup d’œil |
| ⑤ **Réinitialiser la disposition** | Ramène la disposition et les tailles des graphiques aux premières | Appuyez | Les réglages restent |

<a id="tab-features-menu-view-settings"></a>**Tableau 17.7** Fonctions du menu « Affichage »

### 17.8 Travailler dans les panneaux de graphiques

![Travailler dans les panneaux de graphiques](img/ref-plot.fr.webp)

<a id="fig-ref-plot"></a>**Figure 17.8** Le panneau de la carte des pôles et zéros, avec le pointeur sur le graphique. Numéros : ① boutons d’agrandissement, Ajuster et PNG, ② Enregistrer les données (CSV), ③ ⠿ (déplace le panneau), ④ onglets en dessous, ⑤ éléments affichés de l’onglet « Affichage ».

Les opérations communes à tous les graphiques, et les éléments affichés et onglets de chaque panneau.

| Fonction | Ce qu’elle fait | Comment l’utiliser | À regarder |
|---|---|---|---|
| ① Agrandir et déplacer | Regarde de près une partie d’un graphique | Molette (<span class="kbd">Maj</span> : horizontal, <span class="kbd">Alt</span> : vertical seulement), glisser pour déplacer, double-clic pour **Ajuster** | Les boutons **＋**, **−**, **Ajuster** et **PNG** apparaissent au survol |
| Lire des valeurs | Lit la valeur d’une courbe | Survolez la courbe | Sert à lire les graphiques dans les exercices |
| ② **Enregistrer les données (CSV)**, **PNG** | Enregistre les données et les images | Appuyez sur les boutons du titre du panneau | Copié dans le presse-papiers là où les fichiers ne peuvent pas être enregistrés |
| **MATLAB**, **Python** | Copie les fonctions de transfert sous forme de code | Appuyez sur les boutons des panneaux de fonctions de transfert | Pour les rapports et d’autres outils (section [6.3](#63-enregistrer-les-données-et-les-images)) |
| ③ **⠿**, **×**, bord inférieur | Déplace, masque ou redimensionne un panneau | Glisser, **×**, glisser le bord inférieur (double-clic : hauteur d’origine) | Le dernier panneau ne peut pas être masqué |
| Onglet **Affichage** de la réponse temporelle | Superpose la réponse du procédé seul à *r*(*t*) | Cochez-le | L’effet de la rétroaction (par rapport à la boucle ouverte) |
| Onglets **Approximation du second ordre**, **Modes** | Trace la réponse approchée ou le terme de chaque pôle | Cochez la case de l’onglet | Figures [5.3](#fig-time-so2) et [5.4](#fig-time-modes) |
| Onglet **Courbes** du diagramme de Bode | Trace *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub>, *G*<sub>yr</sub> ; superpose **Asymptotes de L** et **Facteurs des asymptotes** | Choisissez avec les boutons et les cases | Figure [5.8](#fig-bode-asym) |
| **Plage de fréquences** du diagramme de Bode | Règle à la main la plage de l’axe des fréquences | Saisissez les valeurs ; **auto** rétablit | Les marges utilisent toujours la plage automatique |
| Onglet **Options** du diagramme de Nyquist | Trace le cercle 1/Ms et les traversées de l’axe réel à gauche de −1 | Cochez-les | Les ▲ et ▼ des traversées s’additionnent pour donner *N* |
| ⑤ Onglet **Affichage** de la carte des pôles et zéros | Choisit pôles et zéros du procédé et du correcteur, pôles en boucle fermée, lieu des racines, règles de construction, grille de ζ et ω<sub>n</sub> ; **Paramètre** choisit le paramètre du lieu | Cases et menu | Figures [5.15](#fig-pz-rules) et [5.16](#fig-pz-param) |
| ④ Onglets de la carte des pôles et zéros (Stabilité, Plages de gain, Règles du lieu, Liste des pôles, Remarque, Mode d’emploi) | Montre la stabilité, le domaine stable de *k*, les valeurs des règles et la liste des pôles | Choisissez l’onglet | Cliquer sur le lieu des racines applique ce *k* au correcteur |
| Faire glisser pôles et zéros | Déplace les pôles et zéros du procédé | Faites glisser × ou ○ sur la carte des pôles et zéros | Comment la place d’un pôle change la réponse (section [4.6](#46-déplacer-les-pôles-et-les-zéros)) |

<a id="tab-working-plot-panels"></a>**Tableau 17.8** Travailler dans les panneaux de graphiques

### 17.9 Trouver une fonction d’après ce que l’on veut faire

| Vous voulez | Utiliser | Voir |
|---|---|---|
| Voir comment la réponse change avec un gain | Bougez son curseur ; pour comparer plusieurs valeurs à la fois, **Balayage de paramètre** | Chapitre [2](#2-prise-en-main-rapide), section [7.5](#75-balayage-de-paramètre) |
| Comparer avant et après un changement | **Garder la réponse actuelle** | Section [7.6](#76-comparer-des-réponses) |
| Savoir si la boucle fermée est stable | **Carte des pôles et zéros**, **Critère de Routh–Hurwitz**, **Diagramme de Nyquist** | Sections [5.5](#55-critère-de-routhhurwitz), [5.8](#58-diagramme-de-nyquist), [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines) |
| Savoir jusqu’où le gain peut aller | Onglet **Plages de gain** de la carte des pôles et zéros, le domaine de *k* du tableau de Routh | Sections [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines), [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) |
| Vérifier le cahier des charges | **Cahier des charges** et **Afficher le cahier des charges sur les graphiques** | Section [7.1](#71-cahier-des-charges) |
| Choisir les gains PID | Un point de départ avec le **Réglage automatique (règles de réglage)**, puis un réglage fin avec le **balayage** | Sections [7.2](#72-règles-de-réglage-automatique), [10.1](#101-exercice-1--correcteur-pid-dun-procédé-du-troisième-ordre) |
| Atteindre une marge de phase visée | **Conception de correcteurs à avance et retard de phase** | Section [7.3](#73-conception-de-correcteurs-à-avance-et-retard-de-phase) |
| Vérifier un diagramme de Bode tracé à la main | **Asymptotes de L**, **Facteurs des asymptotes**, onglet **Pulsations de cassure** | Sections [5.7](#57-diagramme-de-bode), [11.9](#119-exemples-résolus-à-la-main-et-vérifiés-dans-le-simulateur) |
| Vérifier un lieu des racines tracé à la main | **Règles de construction du lieu des racines** et l’onglet **Règles du lieu** | Sections [5.10](#510-carte-des-pôles-et-zéros-et-lieu-des-racines), [11.7](#117-le-lieu-des-racines) |
| Sentir la réponse fréquentielle | Onglet **Entrée sinusoïdale** du diagramme de Bode | Section [5.7](#57-diagramme-de-bode) |
| Relier la marge de phase au dépassement | Onglet **Fréquentiel et temporel** | Section [5.7](#57-diagramme-de-bode), tableau [11.2](#tab-damping-ratio-second-order) |
| Voir l’effet d’une perturbation | **Ajouter une perturbation en échelon (à l’entrée du procédé)**, *G*<sub>yd</sub>, **Anticipation et commande en cascade** | Sections [4.4](#44-consigne-perturbation-et-bruit), [7.4](#74-anticipation-et-commande-en-cascade) |
| Réduire seulement le dépassement sur la consigne | Poids *b*, *c* du **PID à deux degrés de liberté** | Section [10.3](#103-exercice-3--pondération-de-consigne-pid-à-deux-degrés-de-liberté) |
| Travailler avec un procédé instable | **Premier ordre instable**, **pendule inversé**, **lévitation magnétique** | Sections [10.4](#104-exercice-4--stabiliser-un-procédé-instable), [10.7](#107-exercice-7--stabiliser-une-lévitation-magnétique), [10.8](#108-exercice-8--stabiliser-un-pendule-inversé) |
| Essayer la commande sur un modèle physique | **Modèles physiques** (moteur à courant continu, lévitation magnétique, pendule inversé, réservoirs) | Sections [4.1](#41-procédé-ps), [10.6](#106-exercice-6--asservissement-en-angle-dun-moteur-à-courant-continu) à [10.9](#109-exercice-9--régulation-de-niveau-de-deux-réservoirs) |
| Comprendre pourquoi une boucle ne peut pas être plus rapide | **Déphasage non minimal (réponse inverse)**, onglet **Gain et phase** | Sections [10.5](#105-exercice-5--un-procédé-à-déphasage-non-minimal-et-la-limite-de-rapidité), [11.8](#118-systèmes-à-minimum-de-phase-et-relation-gain-phase-de-bode) |
| Vérifier sa compréhension | **Exercices autocorrigés**, **Exercice d’estimation** | Chapitre [8](#8-exercices-et-exercices-de-conception) |
| Distribuer ou rendre des réglages | **Copier le lien**, **Enregistrer dans un fichier** | Chapitre [9](#9-enregistrer-et-partager) |
| Utiliser des graphiques dans un rapport | **PNG**, **Enregistrer les données (CSV)**, **MATLAB**, **Python** | Section [6.3](#63-enregistrer-les-données-et-les-images) |

<a id="tab-finding-feature-from-what"></a>**Tableau 17.9** Trouver une fonction d’après ce que l’on veut faire

## Annexe A. Procédés

<!-- BEGIN:plants -->
| Nom | Fonction de transfert | Paramètres (valeur par défaut, plage du curseur) |
|---|---|---|
| Premier ordre | $P(s)=\dfrac{K}{Ts+1}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps $T$ [s] : 1 (0.1–10) |
| Second ordre | $P(s)=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$ | Gain $K$ : 1 (0.1–5)<br>Coefficient d’amortissement $\zeta$ : 0.3 (0–2)<br>Pulsation propre $\omega_n$ [rad/s] : 1 (0.1–10) |
| Troisième ordre (constantes de temps égales) | $P(s)=\dfrac{K}{(Ts+1)^3}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps $T$ [s] : 1 (0.1–10) |
| Premier ordre + retard pur | $P(s)=\dfrac{K}{Ts+1}e^{-Ls}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps $T$ [s] : 1 (0.1–10)<br>Retard pur $L$ [s] : 0.5 (0–5) |
| Intégrateur + premier ordre | $P(s)=\dfrac{K}{s(Ts+1)}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps $T$ [s] : 1 (0.1–10) |
| Premier ordre instable | $P(s)=\dfrac{K}{Ts-1}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps $T$ [s] : 1 (0.1–10) |
| Masse–ressort–amortisseur (modèle physique) | $P(s)=\dfrac{1}{ms^2+cs+k}$ | Masse $m$ [kg] : 1 (0.1–10)<br>Coefficient d'amortissement visqueux $c$ [N·s/m] : 1 (0–10)<br>Raideur du ressort $k$ [N/m] : 2 (0–20) |
| Circuit RLC (modèle physique) | $P(s)=\dfrac{1}{LCs^2+RCs+1}$ | Résistance $R$ [Ω] : 1 (0–10)<br>Inductance $L$ [H] : 0.5 (0.01–5)<br>Capacité $C$ [F] : 0.5 (0.01–5) |
| Moteur à courant continu (vitesse) (modèle physique) | $P(s)=\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}$ | Moment d'inertie $J$ [kg·m²] : 0.1 (0.01–1)<br>Frottement visqueux $b$ [N·m·s/rad] : 0.05 (0–1)<br>Constante du moteur $K_m$ [N·m/A] : 0.5 (0.01–2)<br>Résistance d'induit $R_a$ [Ω] : 2 (0.1–10)<br>Inductance d'induit $L_a$ [H] : 0.1 (0.001–1) |
| Moteur à courant continu (angle) (modèle physique) | $P(s)=\dfrac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}$ | Moment d'inertie $J$ [kg·m²] : 0.1 (0.01–1)<br>Frottement visqueux $b$ [N·m·s/rad] : 0.05 (0–1)<br>Constante du moteur $K_m$ [N·m/A] : 0.5 (0.01–2)<br>Résistance d'induit $R_a$ [Ω] : 2 (0.1–10)<br>Inductance d'induit $L_a$ [H] : 0.1 (0.001–1) |
| Deux réservoirs d'eau en série (modèle physique) | $P(s)=\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}$ | Section du réservoir 1 $A_1$ [m²] : 1 (0.1–10)<br>Section du réservoir 2 $A_2$ [m²] : 2 (0.1–10)<br>Résistance d'écoulement du réservoir 1 $R_1$ [s/m²] : 1 (0.1–10)<br>Résistance d'écoulement du réservoir 2 $R_2$ [s/m²] : 1 (0.1–10) |
| Pendule inversé sur chariot (angle) (modèle physique) | $P(s)=\dfrac{1}{Mls^2-(M+m)g}$ | Masse du chariot $M$ [kg] : 1 (0.1–5)<br>Masse du pendule $m$ [kg] : 0.1 (0–2)<br>Longueur du pendule $l$ [m] : 0.5 (0.05–2) |
| Lévitation magnétique (hauteur de la bille) (modèle physique) | $P(s)=\dfrac{2g/i_0}{s^2-2g/y_0}$ | Entrefer au point de fonctionnement $y_0$ [m] : 0.02 (0.002–0.05)<br>Courant au point de fonctionnement $i_0$ [A] : 1 (0.1–5) |
| Déphasage non minimal (réponse inverse) (modèle physique) | $P(s)=\dfrac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}$ | Gain $K$ : 1 (0.1–5)<br>Constante de temps du zéro à partie réelle positive $\tau$ [s] : 1 (0–5)<br>Constante de temps $T_1$ [s] : 2 (0.1–10)<br>Constante de temps $T_2$ [s] : 0.5 (0.1–10) |
| Saisir une fonction de transfert | numérateur et dénominateur saisis (jusqu’au degré 10, strictement propre), avec un retard pur $L$ | Retard pur $L$ [s] : 0.5 (0–5) |
<!-- END:plants -->

## Annexe B. Signaux de consigne

<!-- BEGIN:refs -->
| Nom | Signal | Paramètres (valeur par défaut, plage du curseur) |
|---|---|---|
| Échelon | $r(t)=r_0\quad(t\ge t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100) |
| Rampe (vitesse constante) | $r(t)=v\,(t-t_0)\quad(t\ge t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100) |
| Parabole (accélération constante) | $r(t)=\tfrac{a}{2}(t-t_0)^2\quad(t\ge t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100) |
| Trapèze (rampe puis palier) | $r(t)=r_0\min\{(t-t_0)/T_w,\,1\}\quad(t\ge t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100)<br> : 2 (0.1–50) |
| Impulsion (unique) | $r(t)=r_0\quad(t_0\le t<t_0+T_w)$ | Instant de départ $t_0$ [s] : 0 (0–100)<br> : 2 (0.1–50) |
| Signal carré | $r(t)=\begin{cases}r_0&(0\le\tau<T_p/2)\\0&(T_p/2\le\tau<T_p)\end{cases},\ \tau=(t-t_0)\bmod T_p$ | Instant de départ $t_0$ [s] : 0 (0–100)<br>Période $T_p$ [s] : 5 (0.2–50) |
| Impulsion | $r(t)=A\,\delta(t-t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100) |
| Sinusoïde | $r(t)=A\sin\dfrac{2\pi(t-t_0)}{T_p}\quad(t\ge t_0)$ | Instant de départ $t_0$ [s] : 0 (0–100)<br>Période $T_p$ [s] : 5 (0.2–50) |
<!-- END:refs -->

## Annexe C. Cahier des charges

<!-- BEGIN:specs -->
| Spécification | Par défaut | Activée au départ |
|---|---|---|
| Dépassement maximal ≤ | 10 % | ✓ |
| Temps de réponse (±2 %) ≤ | 10 s | ✓ |
| Temps de montée (10–90 %) ≤ | 2 s |  |
| Erreur statique \|e\| ≤ | 0.01 |  |
| Marge de phase ≥ | 45 ° | ✓ |
| Marge de gain ≥ | 6 dB | ✓ |
| Pic de sensibilité Ms ≤ | 2 |  |
| Coefficient d’amortissement ζ des pôles en boucle fermée ≥ | 0.5 |  |
<!-- END:specs -->

## Annexe D. Glossaire

| Terme | Japonais | Sens |
|---|---|---|
| procédé | 制御対象 | le système à commander, *P*(*s*) |
| correcteur | 制御器 | l’élément qui calcule la commande, *C*(*s*) |
| consigne | 目標値 | le signal que la sortie doit suivre, *r* |
| commande | 操作量 | la sortie du correcteur, *u* |
| perturbation | 外乱 | un signal ajouté à l’entrée du procédé, *d* |
| fonction de transfert en boucle ouverte (de la boucle) | 開ループ伝達関数（一巡伝達関数） | *L* = *CP* |
| fonction de sensibilité | 感度関数 | *S* = 1/(1+*L*) |
| fonction de sensibilité complémentaire | 相補感度関数 | *T* = *L*/(1+*L*) |
| pôle en boucle fermée | 閉ループ極 | une racine de 1 + *L*(*s*) = 0 |
| pôles dominants | 代表極 | les pôles les plus proches de l’axe imaginaire, qui dominent la réponse |
| coefficient d’amortissement | 減衰係数 | ζ |
| pulsation propre | 固有角周波数 | ω<sub>n</sub> |
| dépassement | オーバーシュート（最大行き過ぎ量） | le plus grand excès au-dessus de la valeur finale |
| temps de réponse | 整定時間 | le temps pour rester à ±2 % de la valeur finale |
| temps de montée | 立ち上がり時間 | le temps de 10 % à 90 % |
| erreur statique | 定常偏差 | *r* − *y* au bout d’un long temps |
| classe du système | 系の型 | le nombre de pôles de *L* à l’origine |
| marge de gain | ゲイン余裕 | GM |
| marge de phase | 位相余裕 | PM |
| pulsation de coupure | ゲイン交差周波数 | ω<sub>gc</sub>, où \|*L*\| = 1 |
| pulsation de croisement de phase | 位相交差周波数 | ω<sub>pc</sub>, où ∠*L* = −180° |
| pic de sensibilité | 最大感度 | *M*<sub>s</sub> = max \|*S*\| |
| bande passante | 帯域幅 | ω<sub>BW</sub> |
| pulsation de cassure | 折れ点周波数 | là où la pente de l’asymptote change |
| lieu des racines | 根軌跡 | le chemin des pôles en boucle fermée quand le gain change |
| système à minimum de phase | 最小位相系 | un système sans zéros ni pôles dans le demi-plan droit et sans retard pur |
| retard pur | むだ時間 | le délai *L* avant qu’une entrée apparaisse à la sortie |
| approximation de Padé | パデ近似 | une approximation rationnelle d’un retard pur |
| anti-emballement | アンチワインドアップ | arrêter l’intégrateur pendant la saturation |
| commande à deux degrés de liberté | 2自由度制御 | une structure qui règle séparément la réponse à la consigne et la rétroaction |

## Annexe E. Comparaison avec d’autres outils

Beaucoup d’autres outils analysent et conçoivent des systèmes asservis. SigmaOmega est un simulateur consacré à l’apprentissage de l’automatique classique (systèmes à une entrée et une sortie en temps continu) : il fonctionne dans le navigateur sans installation, et chaque graphique est retracé dès qu’une valeur change. Le tableau [E.1](#tab-tools-similar-purpose-related) le compare avec des outils de même but et des outils voisins, et le tableau [E.2](#tab-main-points-compared) compare les points principaux (d’après ce que publie chaque outil, en décembre 2026 ; les outils, articles et pages web sont [17]–[33]).

| Outil | Genre | Utilisation | Coût et licence | Points forts |
|---|---|---|---|---|
| **SigmaOmega** | simulateur dans le navigateur | les commandes de la page (on peut saisir des formules) | gratuit (Apache License 2.0) | apprendre l’automatique classique : graphiques liés, exercices notés, 10 langues |
| **MATLAB** avec Control System Toolbox [21] | environnement numérique et sa boîte à outils d’automatique | commandes, scripts et applications graphiques (Control System Designer, PID Tuner, …) | commercial (souvent une licence d’établissement ; MATLAB Online (basic), limité, est gratuit 20 heures par mois [22]) | la référence en recherche et dans l’industrie : multivariable, représentation d’état, temps discret, commande robuste, Simulink |
| **GNU Octave** avec le paquet control [24][25] | environnement numérique de syntaxe presque identique à MATLAB | commandes et scripts | gratuit (GPL) | remplace MATLAB en cours ; fonctions fondées sur SLICOT [26] |
| **Python** avec python-control [18][27] | bibliothèque Python | scripts (carnets Jupyter, …) | gratuit (BSD) | combiné au reste de Python ; réglage sur le lieu des racines par clics dans `sisotool` |
| **Julia** avec ControlSystems.jl [19][28] | bibliothèque Julia | scripts | gratuit (MIT) | calcul rapide, combiné à l’optimisation et à la différentiation automatique |
| **Scilab**/Xcos [29] | environnement numérique et simulateur par schémas-blocs | scripts et schémas-blocs | gratuit (GPL) | modélisation et simulation par schémas-blocs |
| **Wolfram Language** (Mathematica) [30] | environnement symbolique et numérique | carnets | commercial (les démonstrations tournent dans le Wolfram Player gratuit) | calcul symbolique, graphiques interactifs avec `Manipulate` (Wolfram Demonstrations [31]) |
| **Outils pédagogiques interactifs** (les modules Sysquake [32] de Guzmán, Åström et d’autres, …) [17][20] | petits programmes interactifs, un par sujet | commandes à l’écran | exécutables gratuits | un sujet, comme la commande PID, exploré en profondeur en bougeant les graphiques |
| **Control Tutorials for MATLAB and Simulink** (CTMS) [33] | support de cours en ligne | se lit à côté de MATLAB en exécutant son code | le support est gratuit (MATLAB nécessaire pour l’exécuter) | analyse et conception sur des exemples traités (régulateur de vitesse, pendule inversé, …) |

<a id="tab-tools-similar-purpose-related"></a>**Tableau E.1** Outils de même but et outils voisins

| Point | SigmaOmega | MATLAB, Octave, Python, Julia, Scilab | Outils pédagogiques interactifs |
|---|---|---|---|
| Prise en main | l’ouvrir dans un navigateur (sur téléphone aussi) | installation ou environnement en ligne ; une licence (MATLAB) | télécharger un exécutable |
| Utilisation | curseurs et champs ; tous les graphiques changent ensemble | écrire des commandes pour tracer (interactif dans les applications) | curseurs et glissements sur les graphiques |
| Systèmes | systèmes linéaires à une entrée et une sortie en temps continu (retard pur, saturation, perturbation, bruit) | multivariable, représentation d’état, temps discret, non linéaire aussi | un sujet par outil |
| Graphiques | réponse temporelle, Bode, Nyquist, Nichols, carte des pôles et zéros avec lieu des racines, schéma-bloc, tous à la fois | une fonction par graphique ; à combiner soi-même | les graphiques de chaque outil |
| Aides à la conception | cahier des charges vérifié, règles de réglage, conception de correcteurs à avance et retard de phase, balayage | nombreuses (réglage par optimisation, façonnage de boucle, …) | selon le sujet |
| Exercices | exercices d’estimation, exercices autocorrigés et exercices de conception (22 sortes, même problème par numéro, étapes de la solution) | un autre système nécessaire (MATLAB Grader [23], …) | — |
| Langues | 10 langues, dont le japonais et l’anglais | surtout l’anglais | surtout l’anglais |
| Exploitation des résultats | CSV et PNG, copie en code MATLAB et Python (section [6.3](#63-enregistrer-les-données-et-les-images)), scénarios et liens pour les partager (chapitre [9](#9-enregistrer-et-partager)) | conservés en scripts, à refaire et à étendre | captures d’écran |

<a id="tab-main-points-compared"></a>**Tableau E.2** Les points principaux comparés

**Lequel utiliser quand**

- **Pendant l’apprentissage des notions**, un outil comme SigmaOmega, où le changement d’une valeur montre aussitôt son effet sur les graphiques, convient le mieux ; ses exercices vérifient la compréhension.
- **Pour des problèmes plus vastes** (multivariable, conception par représentation d’état, correcteurs en temps discret, identification à partir de données, génération de code), des outils généraux comme MATLAB ou Python sont nécessaires. SigmaOmega ne fait pas cela.
- Les deux se complètent : un système étudié dans SigmaOmega devient du code à coller avec les boutons **MATLAB** et **Python** (section [6.3](#63-enregistrer-les-données-et-les-images)). Le tableau [E.3](#tab-features-sigmaomega-functions-matlab) met en regard les fonctions principales et les fonctions de MATLAB (Control System Toolbox [21] ; Octave presque pareil [25]) et de Python (python-control [27]).

| SigmaOmega | MATLAB | Python (python-control) |
|---|---|---|
| saisie d’une fonction de transfert | `tf(num, den)` | `control.tf(num, den)` |
| fermeture de la boucle | `feedback(C*P, 1)` | `control.feedback(C*P, 1)` |
| réponse temporelle (échelon) | `step` | `control.step_response` |
| diagramme de Bode | `bode` | `control.bode_plot` |
| diagramme de Nyquist | `nyquist` | `control.nyquist_plot` |
| diagramme de Nichols | `nichols` | `control.nichols_plot` |
| lieu des racines | `rlocus` | `control.root_locus` |
| marges de stabilité | `margin` | `control.margin` |
| pôles et zéros | `pole`, `zero` | `control.poles`, `control.zeros` |
| réglage automatique | `pidtune`, PID Tuner | — |
| conception interactive | Control System Designer | `control.sisotool` |

<a id="tab-features-sigmaomega-functions-matlab"></a>**Tableau E.3** Les fonctions de SigmaOmega et les fonctions de MATLAB et de Python

## Annexe F. Références

Les ouvrages cités dans le texte, et des livres pour aller plus loin ; le texte y renvoie par [numéro]. Les manuels [1]–[4] couvrent l’automatique classique dans son ensemble, et [5] la commande PID en profondeur. [21]–[33] sont les produits, articles et pages web des outils comparés à l’annexe [E](#annexe-e-comparaison-avec-dautres-outils), et [34]–[36] les sources de l’approximation de Padé du retard pur, du diagramme de Nichols et du correcteur PID à deux degrés de liberté.

1. K. J. Åström and R. M. Murray, *Feedback Systems: An Introduction for Scientists and Engineers*, 2nd ed., Princeton University Press, 2021.
2. G. F. Franklin, J. D. Powell and A. Emami-Naeini, *Feedback Control of Dynamic Systems*, 8th ed., Pearson, 2019.
3. K. Ogata, *Modern Control Engineering*, 5th ed., Prentice Hall, 2010.
4. 杉江俊治・藤田政之『フィードバック制御入門』コロナ社, 1999.
5. K. J. Åström and T. Hägglund, *Advanced PID Control*, ISA, 2006.
6. J. G. Ziegler and N. B. Nichols, "Optimum settings for automatic controllers," *Transactions of the ASME*, vol. 64, pp. 759–768, 1942.
7. K. L. Chien, J. A. Hrones and J. B. Reswick, "On the automatic control of generalized passive systems," *Transactions of the ASME*, vol. 74, pp. 175–183, 1952.
8. D. E. Rivera, M. Morari and S. Skogestad, "Internal model control: PID controller design," *Industrial & Engineering Chemistry Process Design and Development*, vol. 25, no. 1, pp. 252–265, 1986.
9. S. Skogestad, "Simple analytic rules for model reduction and PID controller tuning," *Journal of Process Control*, vol. 13, pp. 291–309, 2003.
10. H. Nyquist, "Regeneration theory," *Bell System Technical Journal*, vol. 11, no. 1, pp. 126–147, 1932.
11. H. W. Bode, *Network Analysis and Feedback Amplifier Design*, Van Nostrand, 1945.
12. W. R. Evans, "Graphical analysis of control systems," *Transactions of the AIEE*, vol. 67, pp. 547–551, 1948.
13. E. J. Routh, *A Treatise on the Stability of a Given State of Motion*, Macmillan, 1877.
14. A. Hurwitz, "Ueber die Bedingungen, unter welchen eine Gleichung nur Wurzeln mit negativen reellen Theilen besitzt," *Mathematische Annalen*, vol. 46, pp. 273–284, 1895.
15. C. Moler and C. Van Loan, "Nineteen dubious ways to compute the exponential of a matrix, twenty-five years later," *SIAM Review*, vol. 45, no. 1, pp. 3–49, 2003.
16. I. O. Kerner, "Ein Gesamtschrittverfahren zur Berechnung der Nullstellen von Polynomen," *Numerische Mathematik*, vol. 8, pp. 290–294, 1966.
17. J. L. Guzmán et al., *Automatic Control with Interactive Tools*, Springer, 2023.
18. S. Fuller, B. Greiner, J. Moore, R. M. Murray, R. van Paassen and R. Yorke, "The Python Control Systems Library (python-control)," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, pp. 4875–4881, 2021.
19. F. Bagge Carlson, M. Fält, A. Heimerson and O. Troeng, "ControlSystems.jl: A control toolbox in Julia," in *Proc. 60th IEEE Conference on Decision and Control (CDC)*, 2021.
20. M. Johansson, M. Gäfvert and K. J. Åström, "Interactive tools for education in automatic control," *IEEE Control Systems Magazine*, vol. 18, no. 3, pp. 33–40, 1998.
21. MathWorks, *Control System Toolbox*, <https://www.mathworks.com/products/control.html> (consulté le 2 décembre 2026).
22. MathWorks, *MATLAB Online Versions*, <https://www.mathworks.com/products/matlab-online/matlab-online-versions.html> (consulté le 2 décembre 2026).
23. MathWorks, *MATLAB Grader*, <https://www.mathworks.com/products/matlab-grader.html> (consulté le 2 décembre 2026).
24. GNU Octave project, *GNU Octave*, <https://octave.org> (consulté le 2 décembre 2026).
25. GNU Octave project, *Control package for GNU Octave*, <https://gnu-octave.github.io/pkg-control/> (consulté le 2 décembre 2026).
26. P. Benner, V. Mehrmann, V. Sima, S. Van Huffel and A. Varga, "SLICOT — A subroutine library in systems and control theory," in *Applied and Computational Control, Signals, and Circuits*, vol. 1, pp. 505–546, Birkhäuser, 1999.
27. python-control developers, *Python Control Systems Library*, <https://python-control.org> (consulté le 2 décembre 2026).
28. JuliaControl, *ControlSystems.jl Manual*, <https://juliacontrol.github.io/ControlSystems.jl/> (consulté le 2 décembre 2026).
29. Dassault Systèmes, *Scilab and Xcos*, <https://www.scilab.org> (consulté le 2 décembre 2026).
30. Wolfram Research, *Wolfram Control Systems*, <https://www.wolfram.com/language/core-areas/controls/> (consulté le 2 décembre 2026).
31. Wolfram Research, *Wolfram Demonstrations Project*, <https://demonstrations.wolfram.com> (consulté le 2 décembre 2026).
32. Calerga, *Sysquake*, <https://calerga.com> (consulté le 2 décembre 2026).
33. B. Messner, D. Tilbury and R. Hill, *Control Tutorials for MATLAB and Simulink*, <https://ctms.engin.umich.edu/CTMS/> (consulté le 2 décembre 2026).
34. H. Padé, "Sur la représentation approchée d'une fonction par des fractions rationnelles," *Annales scientifiques de l'École Normale Supérieure*, sér. 3, vol. 9, suppl., pp. 3–93, 1892.
35. H. M. James, N. B. Nichols and R. S. Phillips (eds.), *Theory of Servomechanisms*, MIT Radiation Laboratory Series, vol. 25, McGraw-Hill, 1947.
36. M. Araki and H. Taguchi, "Two-degree-of-freedom PID controllers," *International Journal of Control, Automation, and Systems*, vol. 1, no. 4, pp. 401–411, 2003.
