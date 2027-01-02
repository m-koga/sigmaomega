# SigmaOmega – Benutzerhandbuch

Simulator für klassische Regelungstechnik

<!-- BEGIN:version -->
**Version 1.148.0** (2027-01-02)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

<!-- BEGIN:langs -->
[日本語](manual.ja.md) | [English](manual.en.md) | [中文（简体）](manual.zh.md) | [한국어](manual.ko.md) | [ไทย](manual.th.md) | [Français](manual.fr.md) | Deutsch | [Español](manual.es.md) | [Português](manual.pt.md) | [Русский](manual.ru.md) · PDF: [SigmaOmega-manual.de.pdf](https://github.com/m-koga/sigmaomega/releases/latest/download/SigmaOmega-manual.de.pdf)
<!-- END:langs -->

> Dieses Handbuch erweitert das Benutzerhandbuch, das das Menü **Hilfe** des Simulators öffnet: Es ergänzt Schritt-für-Schritt-Anleitungen, das Lesen der Diagramme, die Grundlagen der Regelungstechnik, den Einsatz im Unterricht und Referenztabellen. Die Namen auf dem Bildschirm sind die der deutschen Anzeige. Das PDF wird mit `npm run manual` aus diesem Markdown erzeugt.

## Inhalt

<!-- BEGIN:toc -->
- [1. Einleitung](#1-einleitung)
  - [1.1 Was SigmaOmega ist](#11-was-sigmaomega-ist)
  - [1.2 Wie man dieses Handbuch liest](#12-wie-man-dieses-handbuch-liest)
  - [1.3 Voraussetzungen und Öffnen des Simulators](#13-voraussetzungen-und-öffnen-des-simulators)
  - [1.4 Schreibweise der Namen](#14-schreibweise-der-namen)
- [2. Schnellstart](#2-schnellstart)
- [3. Der Bildschirm](#3-der-bildschirm)
  - [3.1 Überblick](#31-überblick)
  - [3.2 Die Menüleiste](#32-die-menüleiste)
  - [3.3 Der Einstellungsbereich](#33-der-einstellungsbereich)
  - [3.4 Diagrammfelder und Reiter](#34-diagrammfelder-und-reiter)
- [4. Das System einrichten](#4-das-system-einrichten)
  - [4.1 Regelstrecke P(s)](#41-regelstrecke-ps)
  - [4.2 Eine Übertragungsfunktion schreiben](#42-eine-übertragungsfunktion-schreiben)
  - [4.3 Regler C(s)](#43-regler-cs)
  - [4.4 Führungsgröße, Störung und Rauschen](#44-führungsgröße-störung-und-rauschen)
  - [4.5 Begrenzung und Simulationsdauer](#45-begrenzung-und-simulationsdauer)
  - [4.6 Pole und Nullstellen ziehen](#46-pole-und-nullstellen-ziehen)
- [5. Die Diagramme lesen](#5-die-diagramme-lesen)
  - [5.1 Blockschaltbild](#51-blockschaltbild)
  - [5.2 Zeitantwort](#52-zeitantwort)
  - [5.3 Übertragungsfunktionen und Übertragungsfunktionen des Regelkreises](#53-übertragungsfunktionen-und-übertragungsfunktionen-des-regelkreises)
  - [5.4 Pole und Nullstellen](#54-pole-und-nullstellen)
  - [5.5 Routh–Hurwitz-Kriterium](#55-routhhurwitz-kriterium)
  - [5.6 Bleibende Regelabweichung](#56-bleibende-regelabweichung)
  - [5.7 Bode-Diagramm](#57-bode-diagramm)
  - [5.8 Nyquist-Diagramm](#58-nyquist-diagramm)
  - [5.9 Nichols-Diagramm](#59-nichols-diagramm)
  - [5.10 Pol-Nullstellen-Diagramm und Wurzelortskurve](#510-pol-nullstellen-diagramm-und-wurzelortskurve)
- [6. Mit den Diagrammen arbeiten](#6-mit-den-diagrammen-arbeiten)
  - [6.1 Zoomen und Verschieben](#61-zoomen-und-verschieben)
  - [6.2 Anordnung und Größe](#62-anordnung-und-größe)
  - [6.3 Daten und Bilder speichern](#63-daten-und-bilder-speichern)
- [7. Entwurfshilfen](#7-entwurfshilfen)
  - [7.1 Entwurfsvorgaben](#71-entwurfsvorgaben)
  - [7.2 Einstellregeln](#72-einstellregeln)
  - [7.3 Entwurf von Lead- und Lag-Gliedern](#73-entwurf-von-lead--und-lag-gliedern)
  - [7.4 Vorsteuerung und Kaskadenregelung](#74-vorsteuerung-und-kaskadenregelung)
  - [7.5 Parametervariation](#75-parametervariation)
  - [7.6 Antworten vergleichen](#76-antworten-vergleichen)
- [8. Übungen und Entwurfsaufgaben](#8-übungen-und-entwurfsaufgaben)
  - [8.1 Schätzübung](#81-schätzübung)
  - [8.2 Übungen zur Selbstkontrolle](#82-übungen-zur-selbstkontrolle)
  - [8.3 Entwurfsaufgaben](#83-entwurfsaufgaben)
- [9. Speichern und teilen](#9-speichern-und-teilen)
  - [9.1 Ein Szenario speichern](#91-ein-szenario-speichern)
  - [9.2 Im Unterricht verteilen](#92-im-unterricht-verteilen)
- [10. Die Übungen ausprobieren](#10-die-übungen-ausprobieren)
  - [10.1 Übung 1: PID-Regelung einer Strecke dritter Ordnung](#101-übung-1-pid-regelung-einer-strecke-dritter-ordnung)
  - [10.2 Übung 2: PI-Regelung einer Strecke mit Totzeit](#102-übung-2-pi-regelung-einer-strecke-mit-totzeit)
  - [10.3 Übung 3: Sollwertgewichtung (PID mit zwei Freiheitsgraden)](#103-übung-3-sollwertgewichtung-pid-mit-zwei-freiheitsgraden)
  - [10.4 Übung 4: eine instabile Strecke stabilisieren](#104-übung-4-eine-instabile-strecke-stabilisieren)
  - [10.5 Übung 5: eine nichtminimalphasige Strecke und die Grenze der Schnelligkeit](#105-übung-5-eine-nichtminimalphasige-strecke-und-die-grenze-der-schnelligkeit)
  - [10.6 Übung 6: Winkelregelung eines Gleichstrommotors](#106-übung-6-winkelregelung-eines-gleichstrommotors)
  - [10.7 Übung 7: eine Magnetschwebe stabilisieren](#107-übung-7-eine-magnetschwebe-stabilisieren)
  - [10.8 Übung 8: ein inverses Pendel stabilisieren](#108-übung-8-ein-inverses-pendel-stabilisieren)
  - [10.9 Übung 9: Füllstandsregelung zweier Wasserbehälter](#109-übung-9-füllstandsregelung-zweier-wasserbehälter)
- [11. Grundlagen der Regelungstechnik und der Simulator](#11-grundlagen-der-regelungstechnik-und-der-simulator)
  - [11.1 Übertragungsfunktionen, Pole und Stabilität](#111-übertragungsfunktionen-pole-und-stabilität)
  - [11.2 Kennwerte des Einschwingvorgangs und Systeme zweiter Ordnung](#112-kennwerte-des-einschwingvorgangs-und-systeme-zweiter-ordnung)
  - [11.3 Bleibende Regelabweichung](#113-bleibende-regelabweichung)
  - [11.4 Frequenzgang und Bode-Diagramm](#114-frequenzgang-und-bode-diagramm)
  - [11.5 Stabilitätsreserven und Empfindlichkeit](#115-stabilitätsreserven-und-empfindlichkeit)
  - [11.6 Das Nyquist-Stabilitätskriterium](#116-das-nyquist-stabilitätskriterium)
  - [11.7 Die Wurzelortskurve](#117-die-wurzelortskurve)
  - [11.8 Minimalphasige Systeme und die Betrag-Phase-Beziehung von Bode](#118-minimalphasige-systeme-und-die-betrag-phase-beziehung-von-bode)
  - [11.9 Von Hand gelöste und im Simulator geprüfte Beispiele](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele)
- [12. Den Simulator im Unterricht einsetzen](#12-den-simulator-im-unterricht-einsetzen)
  - [12.1 In der Vorlesung](#121-in-der-vorlesung)
  - [12.2 Übungen und Aufgaben stellen](#122-übungen-und-aufgaben-stellen)
  - [12.3 Ein Kursplan](#123-ein-kursplan)
- [13. Sprache, Smartphones, Tastatur und Daten](#13-sprache-smartphones-tastatur-und-daten)
- [14. Numerische Genauigkeit](#14-numerische-genauigkeit)
- [15. Geschwindigkeit](#15-geschwindigkeit)
- [16. Fehlerbehebung](#16-fehlerbehebung)
- [17. Funktionsübersicht](#17-funktionsübersicht)
  - [17.1 Der Bildschirm und die Kopfzeile](#171-der-bildschirm-und-die-kopfzeile)
  - [17.2 Menü „Datei“](#172-menü-datei)
  - [17.3 Menü „Diagramme“](#173-menü-diagramme)
  - [17.4 Menü „Systemaufbau“](#174-menü-systemaufbau)
  - [17.5 Menü „Analyse & Entwurf“](#175-menü-analyse--entwurf)
  - [17.6 Menü „Übungen“](#176-menü-übungen)
  - [17.7 Menü „Ansicht“](#177-menü-ansicht)
  - [17.8 Arbeiten in den Diagrammfeldern](#178-arbeiten-in-den-diagrammfeldern)
  - [17.9 Eine Funktion nach dem finden, was man tun möchte](#179-eine-funktion-nach-dem-finden-was-man-tun-möchte)
- [Anhang A. Regelstrecken](#anhang-a-regelstrecken)
- [Anhang B. Führungssignale](#anhang-b-führungssignale)
- [Anhang C. Entwurfsvorgaben](#anhang-c-entwurfsvorgaben)
- [Anhang D. Glossar](#anhang-d-glossar)
- [Anhang E. Vergleich mit anderen Werkzeugen](#anhang-e-vergleich-mit-anderen-werkzeugen)
- [Anhang F. Literatur](#anhang-f-literatur)
<!-- END:toc -->

## 1. Einleitung

### 1.1 Was SigmaOmega ist

**SigmaOmega** (Simulator für klassische Regelungstechnik) ermöglicht es, Regelkreise im Browser zu analysieren und zu entwerfen. Wählen Sie eine Regelstrecke und einen Regler und ändern Sie deren Werte: Zeitantwort, Bode-Diagramm, Nyquist-Diagramm, Nichols-Diagramm und Pol-Nullstellen-Diagramm werden sofort neu gezeichnet. Alle Berechnungen laufen im Browser; der Simulator sendet weder Einstellungen noch Ergebnisse irgendwohin (was die Seite aus dem Internet lädt, steht in Kapitel [13](#13-sprache-smartphones-tastatur-und-daten)).

Der Name kommt von der komplexen Variablen der Laplace-Transformation, $s=\sigma+j\omega$. Der Realteil σ eines Pols bestimmt, wie schnell die Antwort abklingt (oder anwächst), und der Frequenzgang wird auf der imaginären Achse, $s=j\omega$, betrachtet. Der Simulator zeigt die ganze *s*-Ebene und beide Sichtweisen zusammen.

Er simuliert einen einschleifigen Regelkreis: Die Führungsgröße *r* geht in den Regler *C*(*s*), dessen Ausgang (die Stellgröße) *u* die Regelstrecke *P*(*s*) mit dem Ausgang *y* ansteuert. Eine Störung *d* kann am Streckeneingang und ein Rauschen *n* am gemessenen Ausgang hinzugefügt werden.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* ist die Übertragungsfunktion des offenen Kreises, *S* die Empfindlichkeitsfunktion und *T* die komplementäre Empfindlichkeitsfunktion. Die Übertragungsfunktion von der Führungsgröße zum Ausgang ist *G*<sub>yr</sub> = *T* (mit Sollwertgewichtung $C_r P/(1+L)$), die von der Störung zum Ausgang *G*<sub>yd</sub> = *P*/(1+*L*).

![Der Regelkreis](fig/loop.de.svg)

<a id="fig-loop"></a>**Abbildung 1.1** Der Regelkreis des Simulators. Der Regler berechnet die Stellgröße *u* aus der Regelabweichung *e* = *r* − *y* (gemessen); eine Störung *d* wirkt am Streckeneingang und ein Rauschen *n* auf die Messung.

Die Regelungstechnik selbst lehren Lehrbücher wie [1]–[4] (die Literatur steht in Anhang [F](#anhang-f-literatur)). Wie sich SigmaOmega von anderen Werkzeugen wie MATLAB und Python unterscheidet und wann man welches nimmt, steht in Anhang [E](#anhang-e-vergleich-mit-anderen-werkzeugen).

### 1.2 Wie man dieses Handbuch liest

| Wenn Sie … möchten | Lesen Sie |
|---|---|
| es zuerst ausprobieren | Kapitel [2](#2-schnellstart), Schnellstart |
| wissen, wo was auf dem Bildschirm ist | Kapitel [3](#3-der-bildschirm) und [6](#6-mit-den-diagrammen-arbeiten) |
| Strecke, Regler und Führungsgröße einstellen | Kapitel [4](#4-das-system-einrichten), Anhänge [A](#anhang-a-regelstrecken) und [B](#anhang-b-führungssignale) |
| die Diagramme und Tabellen verstehen | Kapitel [5](#5-die-diagramme-lesen) und [11](#11-grundlagen-der-regelungstechnik-und-der-simulator) |
| einen Regler entwerfen | Kapitel [7](#7-entwurfshilfen) und [10](#10-die-übungen-ausprobieren) |
| Übungen und Aufgaben bearbeiten (Studierende) | Kapitel [8](#8-übungen-und-entwurfsaufgaben) und [10](#10-die-übungen-ausprobieren) |
| ihn im Unterricht einsetzen (Lehrende) | Kapitel [9](#9-speichern-und-teilen) und [12](#12-den-simulator-im-unterricht-einsetzen) |
| wissen, wie genau und schnell er ist | Kapitel [14](#14-numerische-genauigkeit) und [15](#15-geschwindigkeit) |
| etwas beheben, das nicht funktioniert | Kapitel [16](#16-fehlerbehebung) |
| alle Funktionen in einer Liste sehen oder eine Funktion nach dem Ziel finden | Kapitel [17](#17-funktionsübersicht) |

Begriffe: Ein **Feld** ist der Rahmen eines Diagramms oder einer Tabelle, eine **Karte** eine Gruppe von Eingaben im Einstellungsbereich, ein **Reiter** wechselt, was der Bereich unter einem Feld zeigt, und ein **Szenario** sind alle Einstellungen, unter einem Namen gespeichert.

### 1.3 Voraussetzungen und Öffnen des Simulators

- **Browser**: ein aktueller Chrome, Edge, Firefox oder Safari (Computer, Tablet oder Smartphone). Keine Installation nötig.
- **Online**: Öffnen Sie <https://m-koga.github.io/sigmaomega/>. Auf Smartphones und Computern lässt er sich als App installieren (zum Startbildschirm hinzufügen oder „Installieren“ im Menü des Browsers). Im Unterricht können Sie ihn auch über einen Link öffnen, den die Lehrkraft teilt.
- **Herunterladen**: Speichern Sie `index.html` aus einem [GitHub-Release](https://github.com/m-koga/sigmaomega/releases) und öffnen Sie es im Browser. Der ganze Simulator steckt in dieser einen Datei. Um Formeln darzustellen, lädt er beim ersten Mal MathJax aus dem Internet (Berechnung und Diagramme funktionieren ohne).

### 1.4 Schreibweise der Namen

Dieses Handbuch schreibt Menüeinträge als **Menü › Eintrag**: **Systemaufbau › Regelstrecke P(s)** heißt, das Menü **Systemaufbau** in der Menüleiste öffnen und **Regelstrecke P(s)** wählen. Tasten werden als <span class="kbd">Enter</span> gezeigt.

## 2. Schnellstart

Abbildung [2.1](#fig-overview) zeigt den Bildschirm beim Öffnen: links den Einstellungsbereich, rechts die Diagrammfelder.

![Der Bildschirm beim Öffnen](img/overview.de.webp)

<a id="fig-overview"></a>**Abbildung 2.1** Der Bildschirm beim Öffnen: links die Karte der Regelstrecke im Einstellungsbereich; rechts Blockschaltbild, Zeitantwort und Übertragungsfunktionen. Nummern: ① Menüleiste, ② Einstellungsbereich (die gewählte Karte), ③ Blockschaltbild, ④ Zeitantwort, ⑤ Übertragungsfunktionen, ⑥ Version (öffnet den Änderungsverlauf), ⑦ Sprache.

Beginnen Sie mit dem Bildschirm, wie er sich öffnet, mit den Bereichen **Blockschaltbild**, **Zeitantwort** und **Übertragungsfunktionen P(s), C(s)** (Kapitel [3](#3-der-bildschirm)). Sind andere Diagramme angezeigt oder diese ausgeblendet, drücken Sie **Ansicht › Anordnung zurücksetzen** (die Einstellungen bleiben erhalten); um auch mit den ursprünglichen Einstellungen zu beginnen, drücken Sie **Datei › Vergleichen und zurücksetzen › Auf Standardwerte zurücksetzen**.

Mit diesen Schritten sehen Sie, was ein PID-Regler bewirkt.

1. Wählen Sie in **Systemaufbau › Regelstrecke P(s)** das **PT3-Glied (gleiche Zeitkonstanten)**: *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. Wählen Sie in **Systemaufbau › Regler C(s)** den **PID-Regler**.
3. Bewegen Sie den Schieberegler von *K*<sub>P</sub>. Die Sprungantwort und die Kennwerte unter dem Diagramm (Anstiegszeit, Überschwingen, Ausregelzeit, bleibende Regelabweichung) folgen beim Ziehen.
4. Setzen Sie *K*<sub>I</sub> auf 0: Eine bleibende Regelabweichung bleibt; jedes *K*<sub>I</sub> > 0 beseitigt sie (Abschnitt [11.3](#113-bleibende-regelabweichung)).
5. Wählen Sie **Diagramme › Bode-Diagramm**. Der Reiter **Stabilitätsreserven** darunter zeigt Amplituden- und Phasenreserve. Erhöhen Sie *K*<sub>P</sub>: Die Phasenreserve sinkt, das Überschwingen wächst.
6. Wählen Sie **Diagramme › Pol-Nullstellen-Diagramm**. Die Pole des geschlossenen Kreises (●) und die Wurzelortskurve (violett) werden gezeichnet. Ein Klick auf einen Punkt der Kurve überträgt dessen Verstärkung auf den Regler.
7. Geben Sie in **Analyse & Entwurf › Entwurfsvorgaben** Grenzen für Überschwingen und Ausregelzeit ein und wählen Sie **Vorgaben in den Diagrammen anzeigen**. Die Kennwerte erhalten ✓ oder ✗.
8. Drücken Sie **Datei › Vergleichen und zurücksetzen › Aktuelle Antwort festhalten**, bevor Sie einen Wert ändern: Die vorige Antwort bleibt als graue Linie zum Vergleich stehen.
9. Wählen Sie in **Analyse & Entwurf › Automatische Einstellung (Einstellregeln)** eine Regel und drücken Sie **Auf den Regler anwenden**, um die Antwort mit den Parametern der Regel zu sehen.
10. Speichern Sie eine Einstellung, die Ihnen gefällt, mit **Datei › Speichern und laden** als Szenario (Kapitel [9](#9-speichern-und-teilen)).

Ausführliche Beispiele stehen in Kapitel [10](#10-die-übungen-ausprobieren), **Die Übungen ausprobieren**.

## 3. Der Bildschirm

### 3.1 Überblick

Von oben nach unten: die **Kopfzeile** (Titel, Sprache, Versionsnummer), die **Menüleiste** und darunter der **Einstellungsbereich** (links) neben den **Diagrammfeldern** (rechts). Die Versionsnummer oben rechts öffnet den Änderungsverlauf.

### 3.2 Die Menüleiste

Tabelle [3.1](#tab-menus-menu-bar) listet die Menüs der Menüleiste.

| Menü | Funktion |
|---|---|
| Datei | Karten **Speichern und laden** und **Vergleichen und zurücksetzen** |
| Diagramme | Blendet die Felder ein oder aus (mehrere zugleich; **Alle** zeigt jedes Feld der Liste) |
| Systemaufbau | Karten für Regelstrecke, Regler, Führungsgröße, Störung und Rauschen sowie die Stellgrößenbegrenzung |
| Analyse & Entwurf | Karten **Entwurfsvorgaben**, **Automatische Einstellung (Einstellregeln)**, **Entwurf von Lead- und Lag-Gliedern**, **Vorsteuerung und Kaskadenregelung**, **Parametervariation**; darunter werden die Felder **Routh–Hurwitz-Kriterium** und **Bleibende Regelabweichung** ein- oder ausgeblendet |
| Übungen | Alle Arten der **Schätzübung** (zwei Arten), der **Übungen zur Selbstkontrolle** (13 Arten) und der **Entwurfsaufgaben** (sieben Arten), in sechs Themen in der Lernreihenfolge gruppiert (1. Übertragungsfunktionen und Blockschaltbilder bis 6. Reglerentwurf); die Wahl zeigt die zugehörige Karte |
| Ansicht | **Anordnung**: wie die Felder angeordnet sind (Kapitel [6](#6-mit-den-diagrammen-arbeiten)); **Kennwerte**: Kennwerte als Karten oder als Tabelle |
| Hilfe | Das Benutzerhandbuch in der App (das Feld oben links durchsucht es: jede Fundstelle wird markiert und aufgelistet, Enter springt zur nächsten) |

<a id="tab-menus-menu-bar"></a>**Tabelle 3.1** Die Menüs der Menüleiste

### 3.3 Der Einstellungsbereich

- Der Einstellungsbereich zeigt jeweils eine Karte, die in einem Menü gewählte; dieses Menü ist rot unterstrichen.
- Ziehen Sie den rechten Rand des Bereichs, um seine Breite zu ändern (bis zur Fensterbreite abzüglich des Platzes für die Diagramme), verbreitern Sie ihn mit **⇔** auf die halbe Fensterbreite (erneut: Standardbreite) und klappen Sie ihn mit **≪** zu einem schmalen Streifen ein.
- Ändern Sie einen Wert mit seinem Schieberegler oder tippen Sie ihn in das Feld daneben. Im Eingabefeld übernimmt <span class="kbd">Enter</span> auch Werte außerhalb des Bereichs des Schiebereglers.

### 3.4 Diagrammfelder und Reiter

- Wählen Sie die Felder unter **Diagramme**. Das **×** rechts neben einem Titel blendet ein Feld ebenfalls aus (das letzte bleibt).
- Unter Zeitantwort, Bode-Diagramm, Nyquist-Diagramm und Pol-Nullstellen-Diagramm wechseln **Reiter** zwischen Details (Kennwerte der Antwort, Stabilitätsreserven, Sinuseingang, WOK-Regeln usw.). Kapitel [5](#5-die-diagramme-lesen) beschreibt sie.
- Der Griff am unteren Rand eines Feldes ändert dessen Höhe; der Griff eines Reiterbereichs skaliert oder verbirgt ihn.

## 4. Das System einrichten

Am schnellsten öffnet man eine Karte von **Systemaufbau** im Blockschaltbild: Ein Klick auf einen Block oder ein Signal, *P*(*s*), *C*(*s*), *r*, *d*, *n*, Begrenzung, öffnet seine Karte (Abbildung [4.1](#fig-diag-links)). Das ist anschaulicher als die Suche im Menü, weil das Bild zeigt, wo jeder Teil im Regelkreis wirkt. Die Störung *d*, das Messrauschen *n* und die Begrenzung werden nur gezeichnet, wenn sie eingeschaltet sind; solange sie fehlen, öffnen Sie **Systemaufbau › Störung d**, **Systemaufbau › Messrauschen n** oder **Systemaufbau › Stellgrößenbegrenzung** im Menü und schalten sie dort ein. Ein Block lässt sich auch mit <span class="kbd">Tab</span> erreichen und mit <span class="kbd">Enter</span> öffnen.

![Blockschaltbild](img/diag-links.de.webp)

<a id="fig-diag-links"></a>**Abbildung 4.1** Das Blockschaltbild mit eingeschalteter Störung, Messrauschen und Begrenzung. Ein Klick auf einen nummerierten Teil öffnet seine Karte. Nummern: ① *r* → **Systemaufbau › Führungsgröße r(t)**, ② *C*(*s*) → **Systemaufbau › Regler C(s)**, ③ Begrenzung → **Systemaufbau › Stellgrößenbegrenzung**, ④ *d* → **Systemaufbau › Störung d**, ⑤ *P*(*s*) → **Systemaufbau › Regelstrecke P(s)**, ⑥ *n* → **Systemaufbau › Messrauschen n**.

### 4.1 Regelstrecke P(s)

Wählen Sie die Regelstrecke unter **Systemaufbau › Regelstrecke P(s)**. Anhang [A](#anhang-a-regelstrecken) listet die Strecken mit ihren Übertragungsfunktionen und Parametern.

- **Grundlegende Strecken**: PT1-Glied, PT2-Glied, PT3-Glied (gleiche Zeitkonstanten), Totzeit + PT1-Glied, Integrator + PT1-Glied, instabiles PT1-Glied.
- **Physikalische Modelle**: Die Gruppe **Physikalische Modelle** unten im Menü enthält das Feder-Masse-Dämpfer-System, die RLC-Schaltung, den Gleichstrommotor (Drehzahl), den Gleichstrommotor (Winkel), zwei Wasserbehälter in Reihe, das inverse Pendel auf einem Wagen (Winkel), die Magnetschwebe (Kugelhöhe) und das nichtminimalphasige System (inverses Verhalten). Ihre Parameter sind physikalische Größen (Masse, Widerstand, Trägheitsmoment, …); die Karte zeigt eine Abbildung des Modells (Eingang *u* und Ausgang *y* in ihren Farben in den Diagrammen), seine Gleichungen, die durch Laplace-Transformation gewonnene Übertragungsfunktion in den physikalischen Parametern und ihre Bedeutung (Verstärkung, ω<sub>n</sub> und ζ oder Zeitkonstanten) (Abbildung [4.2](#fig-plant-card)).
- **Übertragungsfunktion eingeben**: Zähler und Nenner eintippen (Abschnitt [4.2](#42-eine-übertragungsfunktion-schreiben)), bei Bedarf mit einer Totzeit *L*.

![Die Karte des inversen Pendels](img/plant-card.de.webp)

<a id="fig-plant-card"></a>**Abbildung 4.2** Die Karte des physikalischen Modells „Inverses Pendel auf einem Wagen (Winkel)“: Abbildung, Gleichungen und Übertragungsfunktion sowie die Schieberegler der physikalischen Parameter. Nummern: ① Wahl der Strecke, ② Beschreibung des Modells, ③ Abbildung des Modells (Eingang u, Ausgang y), ④ Übertragungsfunktion aus den Gleichungen, ⑤ Schieberegler der physikalischen Parameter.

Das Feld der Übertragungsfunktionen zeigt *P*(*s*) sowohl in seinen Parametern als auch mit deren Werten.

### 4.2 Eine Übertragungsfunktion schreiben

Schreiben Sie ein Polynom in *s* oder seine Koeffizienten nach fallenden Potenzen (Tabelle [4.1](#tab-how-write-transfer-function)).

| Form | Beispiel | Bedeutung |
|---|---|---|
| Polynom | `2*s + 1`, `2s+1` | 2*s* + 1 (`*` kann entfallen) |
| Produkte und Potenzen | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Koeffizienten (fallend) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Dezimalzahlen und Exponenten | `1e-3 s + 1` | 0.001*s* + 1 |

<a id="tab-how-write-transfer-function"></a>**Tabelle 4.1** Wie man eine Übertragungsfunktion schreibt

- Der Nenner einer Strecke hat höchstens Grad 10, der Zähler einen kleineren Grad (streng proper). Ein Regler muss nur proper sein (Zählergrad nicht größer als Nennergrad).
- Während der Eingabe werden Pole, Nullstellen, statische Verstärkung und Stabilität angezeigt, und ein Fehler wird erklärt.
- Ein idealer D-Anteil *K*<sub>D</sub>*s* kann nicht eingegeben werden: Versehen Sie ihn mit einem Filter und schreiben Sie Zähler und Nenner, z. B. `0.5s/(0.05s+1)`.

### 4.3 Regler C(s)

Wählen Sie den Regler unter **Systemaufbau › Regler C(s)**. Tabelle [4.2](#tab-transfer-functions-controllers) gibt die Übertragungsfunktionen an.

| Regler | Übertragungsfunktion *C*(*s*) | Parameter |
|---|---|---|
| P-Regler | $K_P$ | *K*<sub>P</sub> |
| PI-Regler | $K_P+\dfrac{K_I}{s}$ | *K*<sub>P</sub>, *K*<sub>I</sub> |
| PD-Regler | $K_P+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>D</sub>, Filterkoeffizient *N* |
| PID-Regler | $K_P+\dfrac{K_I}{s}+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>I</sub>, *K*<sub>D</sub>, *N* |
| Lead-Glied (Phasenanhebung) | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\ (\alpha<1)$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α |
| Lag-Glied (Phasenabsenkung) | $K_c\dfrac{T_2 s+1}{\beta T_2 s+1}\ (\beta>1)$ | *K*<sub>c</sub>, *T*<sub>2</sub>, β |
| Lead-Lag-Glied | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\cdot\dfrac{T_2 s+1}{\beta T_2 s+1}$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α, *T*<sub>2</sub>, β |
| Übertragungsfunktion eingeben | Zähler / Nenner (proper) | kann aus den aktuellen PID-Einstellungen umgewandelt werden |

<a id="tab-transfer-functions-controllers"></a>**Tabelle 4.2** Die Übertragungsfunktionen der Regler

Die Regler vom PID-Typ bieten außerdem:

- **PI-D** (D-Anteil auf die Messung): Der D-Anteil wirkt nur auf *y*, sodass ein Sprung der Führungsgröße keinen Stoß auf die Stellgröße gibt.
- **PID mit zwei Freiheitsgraden**: Sollwertgewichte *b* (Proportionalanteil) und *c* (D-Anteil), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. Das Blockschaltbild wechselt in die Form $u=C_r(s)r-C(s)y$. Die Gewichte ändern nur das Führungsverhalten, nicht die Rückführung (Stabilitätsreserven, Störverhalten) (Abschnitt [10.3](#103-übung-3-sollwertgewichtung-pid-mit-zwei-freiheitsgraden)) [5], [36].
- **Anti-Windup**: Der Integrator hält an, solange die Stellgröße begrenzt ist (bedingte Integration).

### 4.4 Führungsgröße, Störung und Rauschen

- **Führungsgröße**: Sprung, Rampe, Parabel, Trapez, Rechteckimpuls (einzeln), Rechteckschwingung, Sinus oder Impuls, mit Startzeit, Höhe, Periode usw. (Formeln in Anhang [B](#anhang-b-führungssignale)).
- **Störung**: eine sprungförmige Störung *d* am Streckeneingang ab einem gegebenen Zeitpunkt. Die Kennwerte enthalten dann die größte dadurch verursachte Abweichung und die Erholzeit.
- **Messrauschen**: weißes Rauschen der Standardabweichung σ<sub>n</sub>, zum gemessenen Ausgang addiert. Gleiche Einstellungen ergeben jedes Mal das gleiche Rauschen, sodass eine ganze Klasse dasselbe Ergebnis sieht.

### 4.5 Begrenzung und Simulationsdauer

- **Begrenzung**: begrenzt die Stellgröße auf \|*u*\| ≤ *u*<sub>max</sub>; das Blockschaltbild erhält einen Begrenzungsblock. Vergleichen Sie die Antwort mit und ohne Anti-Windup [5].
- **Simulationsdauer**: von 0.01 bis 10000 s im Reiter **Simulationsdauer** unter der Zeitantwort einstellbar. Die Antwort wird an 4000 Punkten aufgezeichnet (Kapitel [14](#14-numerische-genauigkeit)).

### 4.6 Pole und Nullstellen ziehen

Ziehen Sie im **Pol-Nullstellen-Diagramm** einen Pol (×) oder eine Nullstelle (○) der Strecke; ein konjugiert komplexes Paar bewegt sich gemeinsam. Die Strecke wird zu **Übertragungsfunktion eingeben** mit den neuen Faktoren (die Verstärkung bei *s* = 0 bleibt erhalten), und alle Diagramme folgen. So sieht man, wie die Lage eines Pols die Antwort verändert.

## 5. Die Diagramme lesen

Es gibt 11 Felder. Dieses Kapitel beschreibt jedes Feld und die Reiter darunter, mit Bildschirmfotos.

> **Tipp**: Beobachten Sie eine Änderung in mehreren Diagrammen zugleich. Wird z. B. *K*<sub>P</sub> erhöht, ändern sich das Überschwingen der Zeitantwort, die Phasenreserve im Bode-Diagramm, der Abstand der Nyquist-Kurve von −1 und die Lage der Pole des geschlossenen Kreises im Pol-Nullstellen-Diagramm gemeinsam. Zeigen Sie mit **Diagramme** 2 bis 4 Felder nebeneinander an und probieren Sie es aus.

### 5.1 Blockschaltbild

Die Struktur des aktuellen Kreises (die Signale sind in Abbildung [1.1](#fig-loop) benannt); Begrenzung, Störung und Rauschen werden nur gezeichnet, wenn sie benutzt werden. Oben rechts wechseln Sie zwischen **Regelkreis** (Standard) und **Strecke allein**. Bei der Strecke allein zeigt die Zeitantwort die Antwort von *P*(*s*) auf das als Führungsgröße eingestellte Signal (*u* → *P*(*s*) → *y*), mit den Kennwerten dieser Antwort. Das Blockschaltbild lässt sich zoomen, verschieben und als PNG speichern.

### 5.2 Zeitantwort

Zeichnet *r*, *y* und *u*, mit den Kennwerten der Antwort unter dem Diagramm. Tabelle [5.1](#tab-response-metrics) und Abbildung [5.1](#fig-step-metrics) definieren sie.

| Kennwert | Definition |
|---|---|
| Anstiegszeit | Zeit, in der *y* von 10 % auf 90 % seines Endwerts steigt |
| Überschwingen | größte Überschreitung des Endwerts (in % des Endwerts) |
| Ausregelzeit | erster Zeitpunkt, ab dem *y* innerhalb ±2 % seines Endwerts bleibt |
| Bleibende Regelabweichung | *r* − *y* am Ende der Simulation |
| Störabweichung und Erholung | größte Abweichung von *y* nach der Störung und die Zeit bis zur Rückkehr |
| Amplitudenverhältnis und Phasenverschiebung | des eingeschwungenen *y* bei sinusförmiger Führungsgröße |

<a id="tab-response-metrics"></a>**Tabelle 5.1** Kennwerte der Antwort

![Definitionen der Kennwerte](fig/step-metrics.de.svg)

<a id="fig-step-metrics"></a>**Abbildung 5.1** Die Kennwerte an der Sprungantwort eines Systems zweiter Ordnung (ζ = 0.4, ω<sub>n</sub> = 1 rad/s): Anstiegszeit *t*<sub>r</sub>, Überschwingen *M*<sub>p</sub> mit der Zeit des Maximums *t*<sub>p</sub>, das ±2-%-Band und die Ausregelzeit *t*<sub>s</sub>.

![Die Zeitantwort und ihre Kennwerte](img/time-metrics.de.webp)

<a id="fig-time-metrics"></a>**Abbildung 5.2** Die Einstellungen von Übung 1 (PT3-Glied, PID: *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4, *K*<sub>D</sub> = 0.5). Oben: Ausgang *y* und Führungsgröße *r*; unten: Stellgröße *u*. Die rote gestrichelte Linie ist die Grenze des Überschwingens von 12 %, die grünen gepunkteten Linien das Toleranzband. Die Ausregelzeit von 8.44 s erhält ✓. Nummern: ① Ausgang y, ② Grenze des Überschwingens (Vorgabe), ③ Stellgröße u, ④ Reiter unter dem Diagramm, ⑤ Wert und Prüfung der Ausregelzeit.

Divergiert die Antwort, werden keine Kennwerte gezeigt, und das Feld weist darauf hin. Die Reiter unter dem Diagramm:

- **Kennwerte der Antwort**: die Werte von Tabelle [5.1](#tab-response-metrics), mit ✓ oder ✗, wenn Entwurfsvorgaben benutzt werden.
- **Näherung 2. Ordnung**: Überschwingen, Zeit des Maximums, Ausregelzeit und Anstiegszeit nach den Lehrbuchformeln für die dominanten Pole des geschlossenen Kreises (ζ, ω<sub>n</sub>), neben den simulierten Werten (bezogen auf den Endwert), und ob die Näherung gilt (nächster Pol weit genug, keine Nullstelle in der Nähe) (Abbildung [5.3](#fig-time-so2)). Die genäherte Antwort kann auch gezeichnet werden.
- **Moden**: für eine sprung-, rampen-, impulsförmige, sinusförmige Führungsgröße oder eine mit konstanter Beschleunigung *y*(*t*) als Summe der Terme von $Y(s)=G_{yr}(s)R(s)$ für jeden Pol (Partialbrüche) mit ihren Zeitkonstanten; jeder Term kann gezeichnet werden (Abbildung [5.4](#fig-time-modes)).
- **Simulationsdauer**: Abschnitt [4.5](#45-begrenzung-und-simulationsdauer).
- **Anzeige**: blendet die Antwort der Strecke allein auf *r*(*t*) ein (offener Kreis: kein Regler und keine Rückführung; die Führungsgröße geht direkt in *P*(*s*)), zum Vergleich mit dem geschlossenen Kreis.

![Reiter „Näherung 2. Ordnung“](img/time-so2.de.webp)

<a id="fig-time-so2"></a>**Abbildung 5.3** Der Reiter „Näherung 2. Ordnung“ für das System von Abbildung [5.2](#fig-time-metrics). Der dominante Pol ist reell (−0.3876), daher wird ein System erster Ordnung angenommen (Zeitkonstante τ = 2.58 s): Ausregelzeit 4τ = 10.3 s und Anstiegszeit 2.2τ = 5.68 s werden mit der Simulation (8.44 s, 3.75 s) verglichen. Der nächste Pol ist nahe und es gibt Nullstellen in der Nähe, daher warnt ein Hinweis, dass die Näherung grob ist.

![Reiter „Moden“](img/time-modes.de.webp)

<a id="fig-time-modes"></a>**Abbildung 5.4** Der Reiter „Moden“ für das System von Abbildung [5.2](#fig-time-metrics): *y*(*t*) zerlegt in einen Term je Pol, als Formel und als Tabelle. Der Term mit der Zeitkonstanten 2.58 s (Pol −0.3876) ist der langsamste und bestimmt im Wesentlichen die Ausregelzeit.

> **Kernpunkt**: Eine Antwort ist eine Summe von Termen, einer je Pol. Der Term eines Pols *p* = σ + *j*ω klingt wie $e^{\sigma t}$ ab, daher hält der Pol, der der imaginären Achse am nächsten liegt (der dominante Pol), am längsten an, und die Ausregelzeit beträgt etwa $4/\lvert\sigma\rvert$. Ein Term mit kleinem Koeffizienten zählt allerdings weniger (siehe die Koeffizienten in der Tabelle von Abbildung [5.4](#fig-time-modes)).

### 5.3 Übertragungsfunktionen und Übertragungsfunktionen des Regelkreises

- **Übertragungsfunktionen P(s), C(s)**: die Formeln von *P*(*s*), *C*(*s*) (und *C*<sub>r</sub>(*s*)).
- **Übertragungsfunktionen des Regelkreises**: die von *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*), mit den Schaltflächen des Feldes gewählt (Abbildung [5.5](#fig-loop-tf)): jeweils die Definition und die gebrochen rationale Funktion mit Zahlen (Totzeit als e<sup>−*Ls*</sup> beibehalten; gemeinsame Faktoren bleiben stehen, und die gekürzte Form steht in der nächsten Zeile, wenn sie sich kürzen).

Mit *P* = *N*<sub>p</sub>/*D*<sub>p</sub> und *C* = *N*<sub>c</sub>/*D*<sub>c</sub> gilt

$$
L=\frac{N_pN_c}{D_pD_c},\qquad G_{yr}=\frac{N_pN_c}{D_pD_c+N_pN_c},\qquad G_{yd}=\frac{N_pD_c}{D_pD_c+N_pN_c}
$$

Der Nenner des geschlossenen Kreises $D_pD_c+N_pN_c$ ist das charakteristische Polynom; seine Wurzeln sind die Pole des geschlossenen Kreises.

![Übertragungsfunktionen des Regelkreises](img/loop-tf.de.webp)

<a id="fig-loop-tf"></a>**Abbildung 5.5** *L*(*s*) und *G*<sub>yr</sub>(*s*) von Übung 1. Der Nenner fünften Grades *s*<sup>5</sup> + 23*s*<sup>4</sup> + … ist das charakteristische Polynom.

> **Kernpunkt**: Gemeinsame Faktoren werden nicht gekürzt, damit Pol-Nullstellen-Kürzungen sichtbar bleiben. Ein instabiler Pol, der durch eine Nullstelle des Reglers gekürzt wird, verschwindet aus *G*<sub>yr</sub>, bleibt aber in *G*<sub>yd</sub>, und der Kreis ist gegenüber Störungen instabil.

### 5.4 Pole und Nullstellen

Eine Tabelle der Pole und Nullstellen der mit den Schaltflächen gewählten Funktionen aus *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) (gemeinsame Faktoren nicht gekürzt). Pole in der rechten Halbebene sind rot. Mit Totzeit sind die Pole des geschlossenen Kreises die der Padé-Näherung dritter Ordnung. Abschnitt [11.1](#111-übertragungsfunktionen-pole-und-stabilität) verbindet die Lage eines Pols mit der Antwort.

### 5.5 Routh–Hurwitz-Kriterium

Die charakteristische Gleichung 1 + *L*(*s*) = 0 und ihr Routh-Schema für die aktuellen Einstellungen (Abbildung [5.6](#fig-routh)): die erste Spalte fett, negative Werte rot; die Zahl der Vorzeichenwechsel ist die Zahl der Pole des geschlossenen Kreises in der rechten Halbebene. Eine Null in der ersten Spalte wird durch ε ersetzt, eine Nullzeile durch die Ableitung des Hilfspolynoms. Darunter wird die erste Spalte mit dem um einen Verstärkungsfaktor *k* skalierten Regler als Ausdrücke in *k* angegeben, und der Bereich von *k*, in dem alle positiv sind (beim P-Regler auch der Bereich von *K*<sub>P</sub>), wird mit dem Bereich aus der Wurzelortskurve verglichen (mit Totzeit über die Padé-Näherung dritter Ordnung) [13], [14].

![Das Routh-Schema](img/routh.de.webp)

<a id="fig-routh"></a>**Abbildung 5.6** P-Regler (*K*<sub>P</sub> = 2) am PT3-Glied 1/(*s*+1)<sup>3</sup>. Die charakteristische Gleichung lautet *s*<sup>3</sup> + 3*s*<sup>2</sup> + 3*s* + 3 = 0; die erste Spalte 1, 3, 2, 3 ist ganz positiv, also ist der Kreis stabil. Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) rechnet dies von Hand nach. Nummern: ① Routh-Schema, ② Urteil, ③ erste Spalte als Ausdrücke in k, ④ stabiler Bereich von k.

### 5.6 Bleibende Regelabweichung

Der Typ von *L*(*s*) (Anzahl der Pole im Ursprung) und die Fehlerkonstanten für Lage, Geschwindigkeit und Beschleunigung *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub> (Abbildung [5.7](#fig-sse)). Die bleibenden Regelabweichungen für eine sprung-, rampen- und parabelförmige Führungsgröße (Einheitsgröße und wie eingestellt) und für eine sprungförmige Störung am Streckeneingang, neben der Abweichung am Ende der Simulation. Mit Sollwertgewichten werden sie aus 1 − *G*<sub>yr</sub>(*s*) berechnet, die Lehrbuchwerte stehen klein daneben. Die Werte gelten nur, wenn der geschlossene Kreis stabil ist (Abschnitt [11.3](#113-bleibende-regelabweichung)).

![Das Feld der bleibenden Regelabweichung](img/sse.de.webp)

<a id="fig-sse"></a>**Abbildung 5.7** P-Regler (*K*<sub>P</sub> = 2) am Integrator + PT1-Glied 1/(*s*(*s*+1)). *L*(*s*) = 2/(*s*(*s*+1)) ist vom Typ 1 mit *K*<sub>v</sub> = 2: Die bleibende Regelabweichung ist 0 für einen Sprung und 1/*K*<sub>v</sub> = 0.5 für eine Einheitsrampe. Nummern: ① Typ des Systems, ② Fehlerkonstanten, ③ bleibende Abweichungen bezüglich der Führungsgröße, ④ bleibende Abweichung bezüglich einer Störung.

### 5.7 Bode-Diagramm

Betrag und Phase von *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> und *G*<sub>yr</sub> [11]. Die Reiter unter dem Diagramm:

- **Kurven**: Schaltflächen für die gezeichneten Übertragungsfunktionen. **Asymptoten von L** fügt die Geradennäherungen von Betrag und Phase von *L* mit den Knickfrequenzen (○) hinzu; **Faktoren der Asymptoten** zeichnet die Gerade jedes Faktors (*K*/*s*<sup>*q*</sup>, jeder Pol und jede Nullstelle, die Totzeit), deren Summe die Asymptote ist (Abbildung [5.8](#fig-bode-asym)).
- **Stabilitätsreserven**: Amplitudenreserve, Phasenreserve, Ms, Mt, Bandbreite und maximale Störverstärkung (Abschnitt [11.5](#115-stabilitätsreserven-und-empfindlichkeit)).
- **Sinuseingang**: gibt einen Sinus mit gewählter ω auf das im Feld des Blockschaltbilds gewählte System (Abbildung [5.9](#fig-bode-sine)). Wählen Sie ω innerhalb des Frequenzbereichs des Diagramms mit dem Schieberegler oder den Schaltflächen − und + (in Schritten von 0.1 unter 1 und 0.01 unter 0.1). **Sinus mit dieser ω eingeben** macht diesen Sinus zur Führungsgröße; Amplitudenverhältnis, Zeitverzögerung und Phasenverschiebung des simulierten eingeschwungenen Zustands werden mit *P*(*j*ω) für die Strecke allein bzw. *G*<sub>yr</sub>(*j*ω) für den Regelkreis verglichen und bei ω im Diagramm markiert (× Simulation, ○ *P* oder *G*<sub>yr</sub>).
- **Frequenz- und Zeitverhalten**: setzt den Kreis auf die Kurve Überschwingen–Phasenreserve des Kreises zweiter Ordnung $\omega_n^2/(s(s+2\zeta\omega_n))$ und vergleicht Überschwingen, Ausregelzeit und Anstiegszeit, die aus Phasenreserve, ω<sub>gc</sub> und ω<sub>BW</sub> vorhergesagt werden, mit der Simulation (Abbildung [5.10](#fig-bode-freqtime)).
- **Verstärkung und Phase**: zeichnet für die Strecke *P* oder den offenen Kreis *L* die Phase neben der des minimalphasigen Systems mit gleichem Betrag (alle Nullstellen und Pole in die linke Halbebene gespiegelt, keine Totzeit) und der Phase 90° × Steigung/(20 dB/Dek) nach Bodes Betrag-Phasen-Beziehung; listet auf, was das System nichtminimalphasig macht (Nullstellen und Pole in der rechten Halbebene, Totzeit, negative statische Verstärkung), und gibt die zusätzliche Phasennacheilung bei ω<sub>gc</sub> an (Abbildung [5.11](#fig-bode-gainphase), Abschnitt [11.8](#118-minimalphasige-systeme-und-die-betrag-phase-beziehung-von-bode)).
- **Knickfrequenzen**: jede Knickfrequenz mit ihren Polen und Nullstellen, die Steigung, der Abstand zum wahren Betrag und die Änderung der Phase.
- **Hinweis**: der Frequenzbereich der Reserven und wie die Geradennäherung gebildet wird (zum Prüfen eines von Hand gezeichneten Bode-Diagramms).

![Asymptoten und ihre Faktoren](img/bode-asym.de.webp)

<a id="fig-bode-asym"></a>**Abbildung 5.8** Die Asymptoten (rot gestrichelt) und ihre Faktoren für *L*(*s*) = 10/((*s*+1)(0.1*s*+1)) (eingegebene Übertragungsfunktion, P-Regler *K*<sub>P</sub> = 1). Der Betrag ist bei tiefen Frequenzen 20 dB, und seine Steigung ändert sich an den Knickstellen 1 rad/s und 10 rad/s um −20 dB/Dek. Die Tabelle unten ist der Reiter „Knickfrequenzen“. Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) rechnet dies von Hand nach. Nummern: ① Asymptote des Betrags, ② Asymptote der Phase, ③ Tabelle der Knickfrequenzen.

![Sinuseingang](img/bode-sine.de.webp)

<a id="fig-bode-sine"></a>**Abbildung 5.9** Ein Sinus mit ω = 1 rad/s auf den PI-Regler (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.5) an einem PT2-Glied (ζ = 0.3). Das simulierte Amplitudenverhältnis 1.389 (2.85 dB) und die Phasenverschiebung −56.3° stimmen mit \|*G*<sub>yr</sub>(*j*1)\| = 2.84 dB und ∠*G*<sub>yr</sub>(*j*1) = −56.3° des Bode-Diagramms überein. Nummern: ① Kreisfrequenz ω, ② „Sinus mit dieser ω eingeben“, ③ Schieberegler von ω, ④ Simulation im Vergleich mit dem Bode-Diagramm.

![Frequenz- und Zeitverhalten](img/bode-freqtime.de.webp)

<a id="fig-bode-freqtime"></a>**Abbildung 5.10** P-Regler (*K*<sub>P</sub> = 1) am Integrator + PT1-Glied 1/(*s*(*s*+1)). Die Phasenreserve von 51.8° entspricht einem System zweiter Ordnung mit ζ = 0.5; das vorhergesagte Überschwingen von 16.3 % und die Ausregelzeit von 8.0 s stimmen fast mit den simulierten 16.4 % und 8.09 s überein.

![Das Bode-Diagramm mit dem Reiter „Verstärkung und Phase“](img/bode-gainphase.de.webp)

<a id="fig-bode-gainphase"></a>**Abbildung 5.11** PI-Regler (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) an der nichtminimalphasigen Strecke *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), mit dem im Reiter „Verstärkung und Phase“ gewählten offenen Kreis *L*. Die Phase (blau) eilt der des minimalphasigen Systems mit gleichem Betrag (orange) um die Nacheilung der Nullstelle in der rechten Halbebene nach. Nummern: ① Wahl des Systems (P(s) oder L(s)), ② Betrag (für beide gleich), ③ Phase von L(s), ④ Phase des minimalphasigen Systems mit gleichem Betrag, ⑤ Ursachen und zusätzliche Nacheilung.

Der Frequenzbereich wird automatisch aus Polen, Nullstellen, Totzeit und Simulationsdauer festgelegt. Geben Sie Werte in **Frequenzbereich** unter dem Diagramm ein, um ihn von Hand festzulegen; **auto** kehrt zum automatischen Bereich zurück, ebenso eine Änderung der Pole, Nullstellen, Totzeit oder Simulationsdauer. Die Stabilitätsreserven verwenden immer den automatischen Bereich.

> **Kernpunkt**: Die Frequenzachse eines Bode-Diagramms ist logarithmisch, daher ist ein Teilstrich (eine Dekade) ein Faktor 10. Eine Betragssteigung von −20 dB/Dek bedeutet „zehnfache Frequenz, ein Zehntel der Verstärkung“.

### 5.8 Nyquist-Diagramm

*L*(*j*ω) um den Punkt −1 (durchgezogen für ω > 0, gestrichelt für ω < 0). Ein Kreis mit dem Radius 1/Ms kann eingeblendet werden [10].

- **Nyquist-Stabilitätskriterium**: die Anzahl *P* der Pole des offenen Kreises in der rechten Halbebene, die Anzahl *N* der Umläufe um −1 im Uhrzeigersinn (die Summe der Schnittpunkte mit der reellen Achse links von −1, einzeln gezählt) und die Anzahl *Z* = *N* + *P* der Pole des geschlossenen Kreises in der rechten Halbebene (Abbildung [5.12](#fig-nyq-crit)). Das Anzeigeelement „Schnittpunkte mit der reellen Achse links von −1“ markiert die Schnittpunkte (▲ +1, ▼ −1).
- **Abbildung der Kontur**: Folgen Sie der Nyquist-Kontur in der *s*-Ebene mit dem Schieberegler oder **▶ Abspielen** (Abbildung [5.13](#fig-nyq-map)). Der Punkt auf der Kontur, sein Bild *L*(*s*) im Diagramm und der Pfeil von −1 bewegen sich gemeinsam; die Umdrehungen des Pfeils im Uhrzeigersinn ergeben zusammen *N*.

![Das Nyquist-Diagramm und das Kriterium](img/nyq-crit.de.webp)

<a id="fig-nyq-crit"></a>**Abbildung 5.12** PI-Regler (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) an der instabilen Strecke *K*/(*Ts* − 1): *P* = 1 und *N* = −1 (einmal gegen den Uhrzeigersinn), also *Z* = 0, und der geschlossene Kreis ist stabil. Nummern: ① der Punkt −1, ② Tabelle des Kriteriums (P, N, Z und wie N gezählt wird).

![Abbildung der Kontur](img/nyq-map.de.webp)

<a id="fig-nyq-map"></a>**Abbildung 5.13** Der Reiter „Abbildung der Kontur“ für das System von Abbildung [5.12](#fig-nyq-crit). Ein Punkt folgt der Nyquist-Kontur in der *s*-Ebene unten links (der Pol im Ursprung wird mit einem kleinen Halbkreis umgangen), und sein Bild *L*(*s*) mit dem Pfeil von −1 bewegt sich im Diagramm darüber.

### 5.9 Nichols-Diagramm

Der Betrag [dB] von *L*(*j*ω) über seiner Phase [Grad], über den M-Kurven, auf denen der Betrag \|*T*(*j*ω)\| des geschlossenen Kreises konstant ist (in dB beschriftet), mit dem kritischen Punkt (−180°, 0 dB) (Abbildung [5.14](#fig-nichols)). Das größte M, das die Kurve berührt, ist die Resonanzüberhöhung *M*<sub>t</sub>; die Stabilitätsreserven liest man dort ab, wo die Kurve −180° und 0 dB schneidet [2], [35].

![Das Nichols-Diagramm](img/nichols.de.webp)

<a id="fig-nichols"></a>**Abbildung 5.14** Das Nichols-Diagramm von *L*(*j*ω) aus Übung 1. Das rote × ist der kritische Punkt (−180°, 0 dB). Wo die Kurve −180° schneidet, liegt ihr Betrag unter 0 dB (sie läuft unter dem kritischen Punkt durch), also gibt es eine Amplitudenreserve.

### 5.10 Pol-Nullstellen-Diagramm und Wurzelortskurve

Die Pole des geschlossenen Kreises (●), die Pole und Nullstellen von Strecke und Regler, die Wurzelortskurve, ein Gitter für ζ und ω<sub>n</sub>, die Stabilität, der stabile Bereich von *k* und eine Liste der Pole [12].

- Die **Wurzelortskurve** ist der Weg der Pole des geschlossenen Kreises, wenn die Kreisverstärkung mit *k* (0 bis ∞) multipliziert wird. Beim Überfahren werden dort *k*, der Pol, ζ und ω<sub>n</sub> angezeigt; ein Klick überträgt dieses *k* auf die Verstärkung des Reglers. Eine Totzeit wird über die Padé-Näherung dritter Ordnung behandelt; die Begrenzung ist nicht enthalten.
- **Konstruktionsregeln der Wurzelortskurve** zeichnet die Kurve auf der reellen Achse, die Asymptoten und ihren Schwerpunkt, Verzweigungs- und Vereinigungspunkte, Schnittpunkte mit der imaginären Achse sowie Austritts- und Eintrittswinkel, und der Reiter **WOK-Regeln** listet, wie sie bestimmt werden, und ihre Werte (Abbildung [5.15](#fig-pz-rules)). Damit prüfen Sie eine von Hand gezeichnete Wurzelortskurve.
- **Parameter** (neben der Wurzelortskurve) zeichnet stattdessen die Kurve, wenn ein Parameter der Strecke oder des Reglers (*K*<sub>I</sub>, *T*, ζ, …) vom 1/1000- bis zum 1000-Fachen seines Werts läuft (Parameter-Wurzelortskurve) (Abbildung [5.16](#fig-pz-param)). Beim Überfahren wird der Wert angezeigt, ein Klick übernimmt ihn; der Bereich des Parameters für einen stabilen geschlossenen Kreis steht unter dem Diagramm.
- Die Pole und Nullstellen der Strecke lassen sich ziehen (Abschnitt [4.6](#46-pole-und-nullstellen-ziehen)).

![Die Konstruktionsregeln der Wurzelortskurve](img/pz-rules.de.webp)

<a id="fig-pz-rules"></a>**Abbildung 5.15** Wurzelortskurve des P-Reglers am PT3-Glied mit ihren Konstruktionsregeln: Asymptoten (60°, 180°, −60°, Schwerpunkt −1), Schnittpunkte mit der imaginären Achse (*s* = ±*j*1.732, *k* = 4) und Austrittswinkel. Nummern: ① Asymptote, ② Schnittpunkt mit der imaginären Achse, ③ Tabelle der Konstruktionsregeln.

![Die Parameter-Wurzelortskurve](img/pz-param.de.webp)

<a id="fig-pz-param"></a>**Abbildung 5.16** Die Parameter-Wurzelortskurve über *K*<sub>I</sub> für den PI-Regler (*K*<sub>P</sub> = 1) am PT3-Glied. Der Reiter „Verstärkungsbereiche“ gibt den stabilen Bereich 0 < *K*<sub>I</sub> < 1.558 an.

> **Kernpunkt**: Je näher die Pole des geschlossenen Kreises auf der Wurzelortskurve der imaginären Achse kommen, desto schwingender die Antwort und desto langsamer klingt sie ab. Das ζ-Gitter (Strahlen vom Ursprung) besteht aus Linien gleicher Dämpfung: Pole links oberhalb eines Strahls haben ein größeres ζ und daher ein kleineres Überschwingen.

## 6. Mit den Diagrammen arbeiten

### 6.1 Zoomen und Verschieben

- Drehen Sie das **Mausrad** über einem Diagramm, um zu zoomen (<span class="kbd">Shift</span>: nur horizontal, <span class="kbd">Alt</span>: nur vertikal), **ziehen** Sie zum Verschieben, **doppelklicken** Sie zum Einpassen. Beim Überfahren erscheinen die Schaltflächen **＋**, **−**, **Einpassen** und **PNG**. Das Blockschaltbild zoomt genauso.
- Beim Überfahren einer Kurve wird ihr Wert an dieser Stelle angezeigt.

### 6.2 Anordnung und Größe

Wählen Sie die Anordnung unter **Ansicht › Anordnung** (Tabelle [6.1](#tab-choices-plot-arrangement)).

| Anordnung | Aufteilung |
|---|---|
| 1 Spalte, 2 Spalten, eine Zeile | Das Blockschaltbild oben über die ganze Breite, die anderen Felder darunter |
| Frei (ziehen ⠿) | Bis zu 4 Spalten; ziehen Sie das **⠿** eines Feldes (oder seinen Titel) an eine andere Stelle, in eine andere oder eine neue Spalte |
| Zeilen (ziehen ⠿) | 1 bis 3 Felder nebeneinander in jeder Zeile; ziehen Sie **⠿** in eine andere oder eine neue Zeile |

<a id="tab-choices-plot-arrangement"></a>**Tabelle 6.1** Die Möglichkeiten der Anordnung

- Ziehen Sie den unteren Rand eines Feldes oder die Grenze zwischen Spalten, um die Größe zu ändern; ein Doppelklick stellt die ursprüngliche Größe wieder her, <span class="kbd">Esc</span> während des Ziehens bricht ab. Die Griffe funktionieren auch mit den Pfeiltasten.
- Die Schaltfläche **⧉** im Titel eines Feldes oder oben rechts an einer Karte des Einstellungsbereichs öffnet es in einem eigenen Browserfenster, wo es wie auf der Seite funktioniert (ein Feld folgt den Einstellungen; eine Karte ändert das System). **↩** oder das Schließen des Fensters holt es zurück. Solange eine Karte in ihrem Fenster ist, zeigt ihre Wahl im Einstellungsbereich einen Hinweis mit Schaltflächen, um ihr Fenster zu zeigen oder sie zurückzuholen. Blockiert der Browser Pop-up-Fenster, erscheint eine Meldung.
- Auch das Benutzerhandbuch hat **⧉**. Die Fenster schließen sich mit der Seite; nach einem Neuladen öffnet **Ansicht › Eigene Fenster wieder öffnen** die offenen an ihren Plätzen wieder (ein von Hand geschlossenes Fenster wird nicht wieder geöffnet). Ein Browser, der pro Klick nur ein Fenster öffnet, zeigt die übrigen in einer Leiste, die mit **Nächstes öffnen** je Klick eines öffnet.
- Die Bereiche unter den Diagrammen (Kennwerte, Anzeigeelemente, Hinweise) wechseln über Reiter; ihre Griffe skalieren oder verbergen sie.
- Die Anordnung merkt sich der Browser. **Ansicht › Anordnung zurücksetzen** kehrt zur ersten zurück.

Die Schaltflächen oben rechts am Einstellungsbereich, an seinen Karten, an den Feldern und an den Bereichen unter den Diagrammen (Abbildung [6.1](#fig-corner)) wirken wie in Tabelle [6.2](#tab-buttons-top-right).

![Die Schaltflächen oben rechts](img/corner.de.webp)

<a id="fig-corner"></a>**Abbildung 6.1** Die Schaltflächen oben rechts. Nummern: ① ⇔ des Einstellungsbereichs, ② ⧉ einer Karte, ③ Daten speichern (CSV), ④ MATLAB (daneben Python), ⑤ Regelkreis und Strecke allein, ⑥ ⇤, ⑦ ⧉, ⑧ ×, ⑨ ▴ des Bereichs unter dem Diagramm.

| Schaltfläche | Ort | Wirkung |
|---|---|---|
| ① ⇔ | Einstellungsbereich | Verbreitert den Einstellungsbereich auf die halbe Fensterbreite; erneut gedrückt, Standardbreite (**≪** oben links klappt ihn zu) |
| ② ⧉ / ↩ | Jede Karte des Einstellungsbereichs | Öffnet die Karte in einem eigenen Browserfenster, wo sie das System wie in der Seite ändert; ↩ (im Fenster) oder das Schließen des Fensters legt sie zurück |
| ③ **Daten speichern (CSV)** | Titel jedes Felds | Speichert die Daten des Diagramms oder der Tabelle als CSV-Datei |
| ④ **MATLAB**, **Python** | Titel der Felder mit Übertragungsfunktionen | Kopieren die Übertragungsfunktionen als Code zum Einfügen in MATLAB oder Python |
| ⑤ **Regelkreis**, **Strecke allein** | Titel des Blockschaltbilds | Zeigt den Regelkreis oder die Strecke allein (die Zeitantwort zeigt dann die der Strecke) |
| ⑥ ⇤ / ⇥ | Titel jedes Felds | Legt das Feld unter den Einstellungsbereich, in dessen Breite; ⇥ (dort angezeigt) legt es in den Diagrammbereich zurück |
| ⑦ ⧉ / ↩ | Titel jedes Felds | Öffnet das Feld in einem eigenen Fenster, das den Einstellungen folgt; ↩ (im Fenster) oder das Schließen des Fensters legt es zurück |
| ⑧ × | Rechtes Ende des Titels jedes Felds | Blendet das Feld aus; über **Diagramme** (oder **Analyse & Entwurf**) wird es wieder eingeblendet. Das letzte gezeigte Feld lässt sich nicht ausblenden |
| ⑨ ▴ / ▾ | Rechts neben den Reitern unter einem Diagramm | Minimiert den Bereich unter dem Diagramm auf seine Reiter; ▾ oder ein Reiter zeigt ihn wieder |

<a id="tab-buttons-top-right"></a>**Tabelle 6.2** Die Schaltflächen oben rechts

### 6.3 Daten und Bilder speichern

- **Daten speichern (CSV)** im Titel eines Feldes speichert dessen Daten, **PNG** sein Bild. Wo keine Dateien gespeichert werden können, werden sie stattdessen in die Zwischenablage kopiert.
- Die Felder **Übertragungsfunktionen P(s), C(s)** und **Übertragungsfunktionen des Regelkreises** speichern die Koeffizienten von Zähler und Nenner (höchste Potenz von *s* zuerst) mit der Totzeit.
- Die Schaltflächen **MATLAB** und **Python** kopieren die Übertragungsfunktionen als Code zum Einfügen in MATLAB (Control System Toolbox, mit Totzeit) oder Python (python-control, Totzeit über eine Padé-Näherung), sodass ein im Simulator untersuchtes System in einen Bericht oder ein anderes Werkzeug übernommen werden kann.

## 7. Entwurfshilfen

### 7.1 Entwurfsvorgaben

Wählen Sie unter **Analyse & Entwurf › Entwurfsvorgaben** die zu verwendenden Vorgaben und ihre Werte (Anhang [C](#anhang-c-entwurfsvorgaben)). Jede wird mit ✓ oder ✗ beurteilt. **Vorgaben in den Diagrammen anzeigen** zeichnet ihre Linien in die Diagramme und im Pol-Nullstellen-Diagramm das Gebiet, in dem die Pole liegen sollen, sowie den Bereich von *k* auf der Wurzelortskurve, der sie dort hält.

### 7.2 Einstellregeln

Wählen Sie unter **Analyse & Entwurf › Automatische Einstellung (Einstellregeln)** eine Regel und den Reglertyp (P, PI, PID): Das aus der Strecke gewonnene Modell und die berechneten Parameter werden angezeigt. **Auf den Regler anwenden** überträgt sie in den Regler. Lässt sich eine Regel nicht anwenden (z. B. bei einer instabilen Strecke), wird der Grund genannt [6]–[9].

Die Regeln nach der Sprungantwort [6], CHR [7], IMC [8] und SIMC [9] verwenden ein Modell PT1-Glied + Totzeit $Ke^{-Ls}/(Ts+1)$ der Sprungantwort (*R* = *K*/*T* ist die Steigung der Wendetangente); die Regel nach der Stabilitätsgrenze [6] verwendet die Verstärkung *K*<sub>u</sub>, bei der der P-Regler die Stabilitätsgrenze erreicht, und die Periode *P*<sub>u</sub> der Schwingung. Die PID-Parameter sind $K_I=K_P/T_i$ und $K_D=K_P T_d$ (Tabelle [7.1](#tab-tuning-rules)).

| Regel | P: *K*<sub>P</sub> | PI: *K*<sub>P</sub>, *T*<sub>i</sub> | PID: *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (Sprungantwort) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (Stabilitätsgrenze) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (Führung, 0 % Überschwingen) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (Führung, 20 % Überschwingen) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (Störung, 0 % Überschwingen) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (Störung, 20 % Überschwingen) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (Modell PT1-Glied + Totzeit) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |
| SIMC (Skogestad) | — | 1/(*R*(τ<sub>c</sub>+*L*)), min(*T*, 4(τ<sub>c</sub>+*L*)) | die Reihenform *K*<sub>c</sub> = τ<sub>1</sub>/(*k*(τ<sub>c</sub>+θ)), τ<sub>I</sub> = min(τ<sub>1</sub>, 4(τ<sub>c</sub>+θ)), τ<sub>D</sub> = τ<sub>2</sub>, in die ideale Form umgerechnet |

<a id="tab-tuning-rules"></a>**Tabelle 7.1** Einstellregeln (die Filterzeitkonstante λ von IMC ist, wenn nicht angegeben, max(1.7*L*, 0.25*T*) für PI und max(0.8*L*, 0.25*T*) für PID; die Zeitkonstante τ<sub>c</sub> des geschlossenen Kreises bei SIMC [9] ist, wenn nicht angegeben, *L*, und mit Integrator gilt *T*<sub>i</sub> = 4(τ<sub>c</sub>+*L*); der PID von SIMC verwendet das Modell zweiter Ordnung + Totzeit *k*, τ<sub>1</sub>, τ<sub>2</sub>, θ, das aus der Übertragungsfunktion mit der Halbierungsregel gebildet wird: Von den Zeitkonstanten der reellen Pole, die größte zuerst, erhält τ<sub>2</sub> die Hälfte der dritten, und θ ist die Totzeit plus die Zeitkonstanten der Nullstellen in der rechten Halbebene, die Hälfte der dritten und alle kleineren; sind die Pole ein einziges komplexes Paar, gilt *K*<sub>P</sub> = 2τ<sub>0</sub>ζ/(*k*(τ<sub>c</sub>+θ)), *T*<sub>i</sub> = 2τ<sub>0</sub>ζ, *T*<sub>d</sub> = τ<sub>0</sub>/(2ζ))

![Die Karte der automatischen Einstellung](img/tune-card.de.webp)

<a id="fig-tune-card"></a>**Abbildung 7.1** Die Karte mit dem PID nach CHR (Führung, 0 % Überschwingen) für die Strecke von Übung 1 (PT3-Glied): das Modell *K* = 1, *T* = 3.695, *L* = 0.8055 aus der Sprungantwort und die Parameter *K*<sub>P</sub> = 2.752, *K*<sub>I</sub> = 0.7449, *K*<sub>D</sub> = 1.108 nach den Formeln von Tabelle [7.1](#tab-tuning-rules). Nummern: ① Einstellregel, ② Reglertyp, ③ Modell und Parameter, ④ Auf den Regler anwenden.

> **Kernpunkt**: Einstellregeln sind Faustregeln für ein Modell, das die Strecke durch ein PT1-Glied + Totzeit nähert. Ist die Näherung grob, ist die Antwort womöglich nicht die, auf die die Regel zielt (deshalb liefern die drei Regeln in Abschnitt [10.1](#101-übung-1-pid-regelung-einer-strecke-dritter-ordnung) so unterschiedliche Ergebnisse). Nehmen Sie das Ergebnis einer Regel als Ausgangspunkt und passen Sie es an die Vorgaben an.


### 7.3 Entwurf von Lead- und Lag-Gliedern

Wählen Sie unter **Analyse & Entwurf › Entwurf von Lead- und Lag-Gliedern** ein Lead- oder Lag-Glied und geben Sie die Ziel-Phasenreserve PM\*, die Verstärkung *K*<sub>c</sub> (durch die bleibende Regelabweichung festgelegt) und einen Zuschlag θ ein. Aus dem Frequenzgang von *K*<sub>c</sub>*P*(*s*) zeigt die Karte jeden Schritt des klassischen Verfahrens: [2], [3]

- **Lead-Glied**: die hinzuzufügende Phase φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, die neue Durchtrittsfrequenz ω<sub>m</sub>, bei der \|*K*<sub>c</sub>*P*\| = √α ist, und $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Lag-Glied**: die neue Durchtrittsfrequenz ω, bei der die Phase −180° + PM\* + θ beträgt, β aus dem Betrag dort und *T*<sub>2</sub> = 10/ω.
- **Lead-Lag-Glied**: die neue Durchtrittsfrequenz ω<sub>c</sub> (die Phasenschnittfrequenz von *K*<sub>c</sub>*P* oder ein eingegebener Wert), die dort hinzuzufügende Phase φ<sub>m</sub>, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α und *T*<sub>2</sub> = 10/ω<sub>c</sub>.

Die erreichte Phasenreserve wird am Ende angezeigt, und **Auf den Regler anwenden** setzt das Korrekturglied. Bleibt die Reserve unter dem Ziel (beim Lead-Glied, wenn sich die Durchtrittsfrequenz dorthin verschiebt, wo die Phase schnell fällt), erhöhen Sie θ.

Die Phase, die ein Lead-Glied $K_c(T_1s+1)/(\alpha T_1s+1)$ hinzufügt, ist bei ω<sub>m</sub> = 1/(*T*<sub>1</sub>√α) am größten, nämlich

$$
\varphi_m=\arcsin\frac{1-\alpha}{1+\alpha}
$$

Der Betrag ist dort das 1/√α-Fache (−10 log<sub>10</sub>α dB); wählt man als neue Durchtrittsfrequenz die Frequenz, bei der der unkorrigierte Betrag √α ist, wird die Phase am wirksamsten hinzugefügt (Abbildung [7.2](#fig-comp-card)).

![Die Karte des Lead-Entwurfs](img/comp-card.de.webp)

<a id="fig-comp-card"></a>**Abbildung 7.2** Die Karte entwirft ein Lead-Glied für Integrator + PT1-Glied 1/(*s*(*s*+1)) mit PM\* = 50°, *K*<sub>c</sub> = 10 und θ = 5°. Sie fügt zur unkorrigierten Phasenreserve von 17.96° (Durchtritt 3.084 rad/s) 37.04° hinzu und ergibt eine Phasenreserve von 49.77° beim Durchtritt 4.425 rad/s. Nummern: ① Art des Korrekturglieds, ② Schritte des Entwurfs, ③ Auf den Regler anwenden.


**Lead-Glied (Wurzelortskurve)** nimmt die Dämpfung ζ und die Kennkreisfrequenz ω<sub>n</sub> der zu platzierenden dominanten Pole $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$. Die Karte folgt dem Wurzelortsverfahren: die Phase φ, die das Glied bei *s*<sub>d</sub> nach der Winkelbedingung hinzufügen muss, Nullstelle und Pol nach der Winkelhalbierenden-Methode und die Verstärkung nach der Betragsbedingung. Danach zeigt sie die korrigierten Pole des geschlossenen Kreises und warnt, wenn *s*<sub>d</sub> nicht dominant ist.

### 7.4 Vorsteuerung und Kaskadenregelung

Wählen Sie unter **Analyse & Entwurf › Vorsteuerung und Kaskadenregelung**: Wählen Sie **Führungsgrößenvorsteuerung**, **Störgrößenaufschaltung** oder **Kaskadenregelung**; die Karte zeigt die Struktur als Blockschaltbild mit ihren Parametern. Ist **Anwenden** angekreuzt, zeichnet der Bereich **Zeitantwort** die mit der aktuellen Regelstrecke und dem Regler simulierte Struktur neben der reinen Rückführung (gestrichelt) anstelle des Ausgangs der Einstellungen und darunter eine Tabelle anstelle der Kennwertkarten (Überschwingen, Ausregel- und Anstiegszeit oder größte Abweichung durch die Sprungstörung und Erholzeit sowie IAE). Eine Änderung in der Karte folgt sofort. Solange sie angewendet ist, zeigt der Bereich **Blockschaltbild** die Struktur (ein Klick auf r, C(s), P(s) oder d öffnet seine Karte; ein Klick auf einen Block der Struktur selbst, K_ff, K_d/(T_m s + 1), C1(s) oder P1(s), öffnet diese Karte). Die Sprungstörung der Störgrößenaufschaltung und der Kaskade ist die von **Systemaufbau › Störung d** (Höhe und Zeitpunkt); Anwenden schaltet sie ein.

- Ein leeres *K*<sub>ff</sub> bedeutet 1/*P*(0).
- Die Störgrößenaufschaltung zieht *K*<sub>d</sub>*d* ab, gemessen über eine Zeitkonstante *T*<sub>m</sub>.
- Die Kaskadenregelung fügt ein Stellglied *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) und einen inneren Kreis *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)) hinzu.

Die anderen Diagramme behalten den einschleifigen Kreis.

![Die Karte der Vorsteuerung](img/ff-card.de.webp)

<a id="fig-ff-card"></a>**Abbildung 7.3** Störgrößenaufschaltung (*K*<sub>d</sub> = 1, *T*<sub>m</sub> = 0) zusätzlich zum PI-Regler (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4) am PT3-Glied. Die größte Abweichung durch die Störung *d* = 0.5 bei *t* = 10 s sinkt von 0.2547 auf 0, der IAE von 3.65 auf 2.60. Die Störung wird gemessen und am Streckeneingang kompensiert, sie wird also behandelt, bevor die Rückführung eine Abweichung bemerkt. Nummern: ① Anwenden, ② Struktur, ③ Blockschaltbild, ④ die beiden Antworten, ⑤ die Tabelle ihrer Kennwerte.

### 7.5 Parametervariation

Wählen Sie unter **Analyse & Entwurf › Parametervariation** einen Parameter der Strecke oder des Reglers und geben Sie bis zu 8 durch Kommas getrennte Werte ein. Die Ergebnisse für alle Werte werden in verschiedenen Farben in jedem Diagramm überlagert, und eine Tabelle gibt Überschwingen, Ausregelzeit, Stabilitätsreserven, Stabilität und die Prüfung der Vorgaben an. Ein Klick auf eine Zeile übernimmt diesen Wert. So sieht man auf einen Blick die Tendenz, wenn sich ein Parameter ändert (Abschnitt [10.2](#102-übung-2-pi-regelung-einer-strecke-mit-totzeit)).

![Parametervariation](img/sweep.de.webp)

<a id="fig-sweep"></a>**Abbildung 7.4** Die Zeitantwort mit dem Regler von Übung 1, wobei *K*<sub>P</sub> die Werte 0.5, 1, 2 und 4 durchläuft. Je größer *K*<sub>P</sub>, desto schneller die Antwort, aber desto größer das Überschwingen und die Spitze der Stellgröße.


### 7.6 Antworten vergleichen

**Datei › Vergleichen und zurücksetzen › Aktuelle Antwort festhalten** behält die aktuelle Antwort als graue Linie (bis zu 4), um sie mit der Antwort nach einer Änderung zu vergleichen. **Festgehaltene löschen** entfernt sie; **Auf Standardwerte zurücksetzen** stellt die ersten Einstellungen wieder her. Die grauen Linien werden in y(t) und in u(t) gezeichnet. Eine vor dem Halten in **Beschriftung der zu haltenden Antwort** eingegebene Beschriftung (zum Beispiel K_P = 1) benennt die Linie in den Legenden; die Beschriftungen der gehaltenen Antworten lassen sich in der Liste unter den Schaltflächen ändern (leer: Festgehalten n).

## 8. Übungen und Entwurfsaufgaben

Das Menü **Übungen** öffnet drei Karten, an denen Studierende selbstständig arbeiten: [17], [20]

- **Schätzübung** (zwei Arten): die Parameter einer verborgenen Strecke aus einem Diagramm schätzen (Abschnitt [8.1](#81-schätzübung)).
- **Übungen zur Selbstkontrolle** (13 Arten): Antworten eingeben und prüfen lassen, und die Lösung Schritt für Schritt ansehen (Abschnitt [8.2](#82-übungen-zur-selbstkontrolle)).
- **Entwurfsaufgaben** (sieben Arten): selbst einen Regler einstellen und ihn nach Vorgaben bewerten lassen (Abschnitt [8.3](#83-entwurfsaufgaben)).

Statt nach Karten listet das Menü alle Arten unter sechs Themen in der Lernreihenfolge (Tabelle [8.1](#tab-exercises-topic); auf einem breiten Bildschirm stehen die Themen in Spalten nebeneinander, Abschnitt [17.6](#176-menü-übungen)), sodass Studierende es im Verlauf der Lehrveranstaltung abarbeiten können (Tabelle [12.1](#tab-course-plan)).

| Thema | Schätzübung | Übungen zur Selbstkontrolle | Entwurfsaufgaben |
|---|---|---|---|
| 1. Übertragungsfunktionen und Blockschaltbilder | | Übertragungsfunktion eines physikalischen Modells, Blockschaltbild-Umformung | |
| 2. Einschwingverhalten | Strecke aus der Sprungantwort schätzen | Einschwingverhalten eines Systems zweiter Ordnung, Pole und Sprungantworten, Partialbruchzerlegung und Sprungantwort | |
| 3. Stabilität und bleibende Regelabweichung | | Routh-Schema, Bleibende Regelabweichung | |
| 4. Frequenzgang | Strecke aus dem Bode-Diagramm schätzen | Eingeschwungene Antwort auf einen Sinuseingang, Asymptoten des Bode-Diagramms, Nyquist-Stabilitätskriterium, Stabilitätsreserven aus dem Bode-Diagramm | |
| 5. Wurzelortskurve | | Konstruktionsregeln der Wurzelortskurve, Verstärkung auf der Wurzelortskurve | |
| 6. Reglerentwurf | | | Anforderungen an die Sprungantwort, Stabilitätsreserven und Ausregelzeit, Lead- und Lag-Glied, Störunterdrückung, Regelung mit zwei Freiheitsgraden, Stabilisierung einer instabilen Strecke, Sättigung und Anti-Windup |

<a id="tab-exercises-topic"></a>**Tabelle 8.1** Die Übungen nach Themen (die Reihenfolge des Menüs **Übungen**)

Jede Karte erzeugt ihre Aufgabe aus der **Nummer der Übung** mit einem Zufallsgenerator, sodass dieselbe Nummer dieselbe Aufgabe ergibt: Eine Lehrkraft kann allen über die Nummer dieselbe Aufgabe geben und sie in einem Szenario speichern (Kapitel [9](#9-speichern-und-teilen)). **Neue Übung** wählt eine zufällige Nummer.

### 8.1 Schätzübung

Die Karte **Schätzübung** fragt nach den Parametern einer verborgenen Strecke, abgelesen aus einem Diagramm ihrer Antwort. Geben Sie die Schätzwerte ein und drücken Sie **Prüfen**: Die Antwort der Schätzwerte wird über die wahre gelegt, und Schätzwerte innerhalb von 10 % erhalten ✓. **Lösung anzeigen** gibt die wahren Werte an, und **Diese Strecke verwenden** setzt diese Strecke in den Simulator.

#### Strecke aus der Sprungantwort schätzen

- **Aufgabe**: die Einheitssprungantwort einer verborgenen Strecke $P(s)=Ke^{-Ls}/(Ts+1)$ (*K* = 0.5–3, *T* = 0.5–5 s, *L* = 0.1 s bis *T*); beim Überfahren lassen sich *t* und *y* ablesen.
- **Antworten**: *K*, *T* und *L*.
- **Vorgehen**: *K* ist der Endwert (die Antwort auf einen Einheitssprung strebt gegen *K*), *L* der Zeitpunkt, zu dem sich die Antwort zu bewegen beginnt, und *T* der Zeitpunkt, zu dem sie 63.2 % des Endwerts erreicht, minus *L*.
- **Kontrolle**: Vergleichen Sie die überlagerte Antwort der Schätzwerte mit der wahren; wo sie auseinanderlaufen, zeigt sich, welcher Wert falsch ist.

<!-- BEGIN:exe_step -->
**Beispiel** (Übungsnummer 5)

Die verborgene Strecke ist $P(s)=\dfrac{2.26}{4s+1}e^{-0.7s}$. Die Antwort beginnt sich bei *t* = 0.7 s zu bewegen (*L* = 0.7 s) und läuft auf 2.26 ein (*K* = 2.26). 63.2 % des Endwerts (*y* = 1.428) erreicht sie bei *t* = 4.7 s, also *T* = 4.7 − 0.7 = 4 s.
<!-- END:exe_step -->

![Schätzübung (Sprungantwort)](img/ex-step.de.webp)

<a id="fig-ex-step"></a>**Abbildung 8.1** Das Diagramm der Schätzübung „Sprungantwort“ (Übung Nummer 5). Nummern: ① die Antwort beginnt sich bei *t* = 0.7 s zu bewegen (*L*), ② sie erreicht 63.2 % des Endwerts (*y* = 1.43) bei *t* = 4.7 s (*L* + *T*), ③ der Endwert 2.26 (*K*).

#### Strecke aus dem Bode-Diagramm schätzen

- **Aufgabe**: Betrag und Phase einer verborgenen Strecke; beim Überfahren lassen sich ω, Betrag und Phase ablesen. Die Nummer der Übung wählt eine von drei Strecken, und die Eingabefelder sind nach ihr benannt:
  - $K/((T_1s+1)(T_2s+1))$ (*T*<sub>2</sub> beträgt 1/5 bis 1/20 von *T*<sub>1</sub>)
  - $Ke^{-Ls}/(Ts+1)$
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ (ζ = 0.1–0.7)
- **Antworten**: *K*, *T*<sub>1</sub>, *T*<sub>2</sub> (in beliebiger Reihenfolge); oder *K*, *T*, *L*; oder *K*, ω<sub>n</sub>, ζ.
- **Vorgehen**: Lesen Sie *K* am Betrag bei tiefen Frequenzen 20 log<sub>10</sub>*K* ab. Das *T* eines PT1-Glieds liest man an der Knickfrequenz 1/*T* ab, wo der Betrag um 3 dB gefallen ist und die Phase −45° beträgt. Die Totzeit *L* ergibt sich aus der zusätzlichen Phasennacheilung ω*L*, die das PT1-Glied allein nicht erklärt. Bei einem System zweiter Ordnung liegt ω<sub>n</sub> dort, wo die Phase −90° beträgt, und ζ liest man an der Höhe der Resonanzüberhöhung ab (höher bei kleinerem ζ).

### 8.2 Übungen zur Selbstkontrolle

Die Karte **Übungen zur Selbstkontrolle** stellt Aufgaben, die Ihre eigenen Antworten prüfen. Tabelle [8.2](#tab-kinds-self-check-exercise) listet die Arten in der Reihenfolge der Themen. Alle Arten funktionieren gleich:

- **Prüfen** markiert jede Antwort mit ✓ oder ✗; die Toleranz steht im Text der Karte (meist 2 %).
- **Lösung anzeigen** gibt alle Werte an.
- **Lösungsschritte zeigen** zeigt die Lösung Schritt für Schritt mit den Zahlen der Aufgabe (die Schaltfläche wird zu **Nächster Schritt**).
- **Diese Strecke verwenden** macht nach der Lösung oder dem letzten Schritt das System der Aufgabe zur Strecke, sodass die Antwort am Bode-Diagramm, Routh-Schema, Pol-Nullstellen-Diagramm usw. des Simulators geprüft werden kann.
- Eine Antwort aus mehreren Werten (Knickfrequenzen, Winkel der Asymptoten, …) wird mit Kommas dazwischen eingegeben, in beliebiger Reihenfolge.

<!-- BEGIN:exe_bodedead -->
**Beispiel** (Übungsnummer 1)

Die verborgene Strecke ist $Ke^{-Ls}/(Ts+1)$. Der Betrag bei tiefen Frequenzen 8.53 dB ergibt *K* = 2.67, und der Knick, an dem der Betrag um 3 dB gefallen ist, bei ω = 0.2941 rad/s ergibt *T* = 3.4 s. Die Phase wäre dort für das Verzögerungsglied allein −45°, sie beträgt aber -55.95°: Die zusätzliche Nacheilung ω*L* ergibt *L* = 0.65 s.
<!-- END:exe_bodedead -->

![Schätzübung (Bode-Diagramm)](img/ex-bode.de.webp)

<a id="fig-ex-bode"></a>**Abbildung 8.2** Die Diagramme der Schätzübung „Bode-Diagramm“ (Übung Nummer 1). Nummern: ① der Betrag bei tiefen Frequenzen 8.53 dB (*K* = 2.67), ② der Knick, an dem der Betrag um 3 dB gefallen ist, ω = 0.294 rad/s (*T* = 3.4 s), ③ die Phase dort, −56.0° (−45° für das PT1-Glied allein; die Differenz ist die Nacheilung der Totzeit *L* = 0.65 s).

<!-- BEGIN:exe_bodelags -->
**Beispiel** (Übungsnummer 2)

Die verborgene Strecke ist $K/((T_1s+1)(T_2s+1))$. Der Betrag bei tiefen Frequenzen 11.43 dB ergibt *K* = 10<sup>11.43/20</sup> = 3.73. Der erste Knick, an dem der Betrag zu fallen beginnt (Phase nahe −45°), bei ω = 0.1111 rad/s ergibt *T*<sub>1</sub> = 1/0.1111 = 9 s, und der zweite, an dem die Steigung −40 dB/Dek wird, bei ω = 1.111 rad/s ergibt *T*<sub>2</sub> = 0.9 s.
<!-- END:exe_bodelags -->

![Schätzung aus dem Bode-Diagramm (zwei PT1-Glieder)](img/ex-bode-lags.de.webp)

<a id="fig-ex-bode-lags"></a>**Abbildung 8.3** Der Betrag der Schätzübung „Bode-Diagramm“ (Übung Nummer 2, $K/((T_1s+1)(T_2s+1))$). Nummern: ① der Betrag bei tiefen Frequenzen 11.4 dB (*K* = 3.73), ② der erste Knick ω = 0.111 rad/s (Betrag um 3 dB gefallen; *T*<sub>1</sub> = 9 s), ③ der zweite Knick ω = 1.11 rad/s (die Steigung wird −40 dB/Dek; *T*<sub>2</sub> = 0.9 s).

<!-- BEGIN:exe_bodesecond -->
**Beispiel** (Übungsnummer 5)

Die verborgene Strecke ist $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$. Der Betrag bei tiefen Frequenzen -4.152 dB ergibt *K* = 0.62, und ω<sub>n</sub> ist die Frequenz mit der Phase −90°: ω = 6.9 rad/s. Der Betrag bei ω<sub>n</sub> minus dem Betrag bei tiefen Frequenzen, -0.8279 dB, ist gleich 20 log<sub>10</sub>(1/(2ζ)), woraus ζ = 0.55 folgt (für ζ unter 0.5 ist die Differenz positiv: eine Resonanzüberhöhung).
<!-- END:exe_bodesecond -->

![Schätzung aus dem Bode-Diagramm (zweite Ordnung)](img/ex-bode-second.de.webp)

<a id="fig-ex-bode-second"></a>**Abbildung 8.4** Die Schätzübung „Bode-Diagramm“ (Übung Nummer 5, $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$). Nummern: ① der Betrag bei tiefen Frequenzen −4.15 dB (*K* = 0.62), ② der Betrag −4.98 dB bei ω<sub>n</sub> = 6.9 rad/s (die Differenz −0.83 dB = 20 log<sub>10</sub>(1/(2ζ)) ergibt ζ = 0.55), ③ die Phase −90° bei ω = 6.9 rad/s (ω<sub>n</sub>).

| Thema | Art | Was Sie beantworten |
|---|---|---|
| 1 | Übertragungsfunktion eines physikalischen Modells | *P*(*s*) eines Feder-Masse-Dämpfer-Systems, einer RLC-Schaltung, zweier Wasserbehälter oder eines Gleichstrommotors aus Abbildung, Gleichungen und Parametern: die statische Verstärkung mit ω<sub>n</sub> und ζ, die Zeitkonstanten oder die Koeffizienten des Nenners |
| 1 | Blockschaltbild-Umformung | Zähler und Nenner von *Y*(*s*)/*R*(*s*) eines Blockschaltbilds |
| 2 | Einschwingverhalten eines Systems zweiter Ordnung | ζ und ω<sub>n</sub> eines gegebenen geschlossenen Kreises, Überschwingen, Zeit des Maximums und Ausregelzeit 4/(ζω<sub>n</sub>) |
| 2 | Pole und Sprungantworten | welche von vier Sprungantworten zu den gezeichneten Polen gehört |
| 2 | Partialbruchzerlegung und Sprungantwort | die Koeffizienten *A*<sub>0</sub>, *A*<sub>1</sub>, *A*<sub>2</sub> von *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> für ein gegebenes *G*(*s*) und *y*(1) |
| 3 | Routh-Schema | die erste Spalte des Routh-Schemas für ein gegebenes *K*, ihre Vorzeichenwechsel und das größte stabile *K* |
| 3 | Bleibende Regelabweichung | der Typ eines gegebenen *L*(*s*) und die Abweichungen für Einheitssprung, -rampe und -parabel (∞ bei unbeschränkt) |
| 4 | Eingeschwungene Antwort auf einen Sinuseingang | das Amplitudenverhältnis \|*G*(*j*ω)\|, die Ausgangsamplitude und die Phasenverschiebung für *u*(*t*) = *A* sin ω*t* |
| 4 | Asymptoten des Bode-Diagramms | die Steigungen bei tiefen und hohen Frequenzen, der Betrag der Tieffrequenz-Asymptote bei ω = 1 rad/s und die Knickfrequenzen eines gegebenen *L*(*s*) |
| 4 | Nyquist-Stabilitätskriterium | *P*, die Umläufe *N* um −1 im Uhrzeigersinn einer gezeichneten Nyquist-Kurve und *Z* = *N* + *P* |
| 4 | Stabilitätsreserven aus dem Bode-Diagramm | Amplituden- und Phasenreserve und ihre Durchtrittsfrequenzen, abgelesen am Bode-Diagramm eines verborgenen Kreises (Werte durch Überfahren ablesen) |
| 5 | Konstruktionsregeln der Wurzelortskurve | Schwerpunkt und Winkel der Asymptoten, Verzweigungs- und Vereinigungspunkte, Schnittpunkte mit der imaginären Achse einer gezeichneten Kurve |
| 5 | Verstärkung auf der Wurzelortskurve | der Pol des geschlossenen Kreises σ + *j*ω<sub>d</sub>, an dem eine gezeichnete Wurzelortskurve die Gerade eines gegebenen ζ schneidet, und seine Verstärkung *K* |

<a id="tab-kinds-self-check-exercise"></a>**Tabelle 8.2** Die Arten der Übungen zur Selbstkontrolle (in der Reihenfolge der Themen)

Jede Art folgt hier in der Reihenfolge der Themen: ihre Aufgabe, was Sie beantworten, wie man sie löst und wie man die Antwort prüft.

#### Übertragungsfunktion eines physikalischen Modells

- **Aufgabe**: Abbildung und Gleichungen der Karte des physikalischen Modells (Abschnitt [4.1](#41-regelstrecke-ps)) mit Zahlenwerten der Parameter: ein Feder-Masse-Dämpfer-System, eine RLC-Schaltung, zwei Wasserbehälter in Reihe oder ein Gleichstrommotor (Drehzahl).
- **Antworten**: beim Feder-Masse-Dämpfer-System und der RLC-Schaltung die statische Verstärkung *P*(0), ω<sub>n</sub> und ζ; bei den Behältern *P*(0) und die beiden Zeitkonstanten; beim Motor die Koeffizienten *a*<sub>2</sub>, *a*<sub>1</sub>, *a*<sub>0</sub> des Nenners und *P*(0). Alle auf 2 % genau.
- **Vorgehen**: Wenden Sie die Laplace-Transformation mit Anfangswerten null auf die Gleichungen an und bestimmen Sie *P*(*s*) = *Y*(*s*)/*U*(*s*). Vergleichen Sie den Nenner mit den Normalformen *s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup> oder (*T*<sub>1</sub>*s* + 1)(*T*<sub>2</sub>*s* + 1), um jede Größe abzulesen.
- **Kontrolle**: **Diese Strecke verwenden** stellt das Modell mit diesen Parametern ein; vergleichen Sie mit den Formeln seiner Karte.

<!-- BEGIN:exq_physical -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

Feder-Masse-Dämpfer-System: Masse $m$ [kg] = 1, Federkonstante $k$ [N/m] = 4, Dämpfungskonstante $c$ [N·s/m] = 1.6

**Schritt 1.** Übertragungsfunktion aus den Gleichungen (Laplace-Transformation mit Anfangswerten null):

$$\begin{gathered}(ms^2+cs+k)\,Y(s)=U(s)\\P(s)=\dfrac{Y(s)}{U(s)}=\dfrac{1}{ms^2+cs+k}\\=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}\\K=\dfrac{1}{k},\quad \omega_n=\sqrt{\dfrac{k}{m}},\quad \zeta=\dfrac{c}{2\sqrt{mk}}\end{gathered}$$

**Schritt 2.** Mit den Werten der Parameter:

$$P(s)=\dfrac{1}{s^{2} + 1.6s + 4}$$

**Schritt 3.** Die gesuchten Größen aus der Übertragungsfunktion ablesen:

$$K=\dfrac{1}{k}=0.25,\quad \omega_n=\sqrt{\dfrac{k}{m}}=2,\quad \zeta=\dfrac{c}{2\sqrt{mk}}=0.4$$

**Antworten** Statische Verstärkung K = P(0) = 0.25, Kennkreisfrequenz ωn [rad/s] = 2, Dämpfungsgrad ζ = 0.4
<!-- END:exq_physical -->

![Die Übung zur Übertragungsfunktion eines physikalischen Modells](img/quiz-physical.de.webp)

<a id="fig-quiz-physical"></a>**Abbildung 8.5** Die Aufgabe der Übung zur Selbstkontrolle „Übertragungsfunktion eines physikalischen Modells“ (Übung Nummer 1). Nummern: ① Abbildung und Gleichung des Modells, ② die Werte der Parameter.

#### Blockschaltbild-Umformung

- **Aufgabe**: eines von fünf Blockschaltbildern mit Reihen-, Parallel- und Rückführungsschaltungen, inneren Schleifen und Vorwärtszweigen, und seine Blöcke *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), … (Abbildung [8.6](#fig-quiz-blocks)).
- **Antworten**: Zähler und Nenner von *Y*(*s*)/*R*(*s*) als Polynome in *s*, geschrieben wie bei einer Übertragungsfunktion (z. B. `(s+1)(s+2)+3` oder `[1 3 5]`). Jede gleichwertige Form ist richtig; es muss nichts gekürzt werden.
- **Vorgehen**: Formen Sie von innen nach außen um mit den Regeln *G*<sub>1</sub>*G*<sub>2</sub> (Reihe), *G*<sub>1</sub> + *G*<sub>2</sub> (Parallel) und *G*/(1 + *GH*) (Rückführung); verschieben Sie eine Additionsstelle, bevor Sie einen Vorwärtszweig umformen.
- **Kontrolle**: Die Schritte zeigen die Reihenfolge der Umformung und jede Formel (**Diese Strecke verwenden** wird für diese Art nicht angeboten).

<!-- BEGIN:exq_blocks -->
**Beispiel** (Übungsnummer 3)

**Aufgabe**

Die Blöcke (das Diagramm steht in der Abbildung unten): $G_1(s)=\dfrac{3}{s + 5}$, $H_1(s)=1$, $G_2(s)=\dfrac{1}{s}$, $H_2(s)=5$

**Schritt 1.** Fassen Sie jede Schleife mit der Rückkopplungsregel G/(1 + GH) zusammen:

$$\dfrac{G_1}{1+G_1H_1},\quad \dfrac{G_2}{1+G_2H_2}$$

**Schritt 2.** Multiplizieren Sie die beiden zusammengefassten Blöcke in Reihe:

$$\dfrac{Y(s)}{R(s)}=\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}$$

**Schritt 3.** Setzen Sie die Blöcke ein und beseitigen Sie die inneren Brüche:

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Schritt 4.** Kürzen Sie gemeinsame Faktoren, falls vorhanden (auch einen gemeinsamen Faktor aller Koeffizienten):

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Antworten** Zähler von Y(s)/R(s) = $3$, Nenner von Y(s)/R(s) = $s^{2} + 13s + 40$
<!-- END:exq_blocks -->

![Die Übung zur Blockschaltbild-Umformung](img/quiz-blocks.de.webp)

<a id="fig-quiz-blocks"></a>**Abbildung 8.6** Die Aufgabe der Übung zur Selbstkontrolle „Blockschaltbild-Umformung“ (Übung Nummer 3). Nummern: ① die Blöcke, ② das Blockschaltbild (zwei Schleifen in Reihe: *G*<sub>1</sub> mit *H*<sub>1</sub>, *G*<sub>2</sub> mit *H*<sub>2</sub>).

#### Einschwingverhalten eines Systems zweiter Ordnung

- **Aufgabe**: ein geschlossener Kreis *T*(*s*) = ω<sub>n</sub><sup>2</sup>/(*s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup>) mit Zahlen (ζ = 0.1–0.8, ω<sub>n</sub> = 1–10 rad/s).
- **Antworten**: ζ, ω<sub>n</sub>, das maximale Überschwingen [%], die Zeit des Maximums und die Ausregelzeit 4/(ζω<sub>n</sub>).
- **Vorgehen**: Vergleichen Sie den Nenner mit der Normalform für ω<sub>n</sub> und ζ und verwenden Sie dann 100e<sup>−πζ/√(1−ζ²)</sup> %, π/(ω<sub>n</sub>√(1−ζ²)) und 4/(ζω<sub>n</sub>).
- **Kontrolle**: **Diese Strecke verwenden** schließt den Kreis ω<sub>n</sub><sup>2</sup>/(*s*(*s* + 2ζω<sub>n</sub>)) mit einem P-Regler (*K*<sub>P</sub> = 1), sodass der geschlossene Kreis *T*(*s*) ist; vergleichen Sie mit den Kennwerten der Antwort (die Formel der Ausregelzeit ist eine Schätzung) (Abbildung [8.7](#fig-quiz-second)).

<!-- BEGIN:exq_second -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$T(s)=\dfrac{16}{s^{2} + 3.2s + 16}$$

**Schritt 1.** Vergleichen Sie den Nenner mit s² + 2ζωn s + ωn²:

$$\omega_n^2=16\ \Rightarrow\ \omega_n=4,\qquad 2\zeta\omega_n=3.2\ \Rightarrow\ \zeta=0.4$$

**Schritt 2.** Die maximale Überschwingweite:

$$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}=25.38\ \%$$

**Schritt 3.** Die Überschwingzeit:

$$t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.8569\ {\rm s}$$

**Schritt 4.** Die Ausregelzeit (2 %):

$$t_s\approx\dfrac{4}{\zeta\omega_n}=2.5\ {\rm s}$$

**Antworten** Dämpfungsgrad ζ = 0.4, Kennkreisfrequenz ωn [rad/s] = 4, Maximale Überschwingweite [%] = 25.38, Überschwingzeit [s] = 0.8569, Ausregelzeit 4/(ζωn) [s] = 2.5
<!-- END:exq_second -->

![Kontrolle des Einschwingverhaltens zweiter Ordnung](img/quiz-second.de.webp)

<a id="fig-quiz-second"></a>**Abbildung 8.7** Die Zeitantwort nach **Diese Strecke verwenden** in „Einschwingverhalten eines Systems zweiter Ordnung“ (Übung Nummer 1). Nummern: ① das Maximum 1.25 bei *t* = 0.857 s (die Zeit des Maximums nach der Formel), ② das maximale Überschwingen 25.6 % (25.4 % nach der Formel), ③ die Ausregelzeit (±2 %) 2.10 s (die Formel 4/(ζω<sub>n</sub>) = 2.5 s ist eine Schätzung).

#### Pole und Sprungantworten

- **Aufgabe**: die Pole eines Systems zweiter Ordnung und die Einheitssprungantworten von vier Systemen mit verschiedenen ζ und ω<sub>n</sub>, nummeriert von 1 bis 4.
- **Antworten**: die Nummer der Antwort des Systems, dessen Pole gezeichnet sind.
- **Vorgehen**: Der Betrag des Realteils ζω<sub>n</sub> sagt, wie schnell die Antwort abklingt, der Imaginärteil ω<sub>d</sub>, wie schnell sie schwingt, und der Winkel vom Ursprung die Dämpfung. Zwei Pole auf der reellen Achse ergeben eine Antwort ohne Schwingung.

<!-- BEGIN:exq_poles -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

(ζ, ω<sub>n</sub>) der vier Systeme: 1: (0.15, 1), 2: (1.5, 1), 3: (0.4, 1), 4: (1.5, 3). Gezeichnete Pole: $s=-0.15+j0.9887,\ -0.15-j0.9887$

**Schritt 1.** Die Pole sind -0.15 ± j0.9887: Ihr Abstand vom Ursprung ist ωn = 1, und cos θ = ζ = 0.15 (θ von der negativen reellen Achse aus).

**Schritt 2.** Das Überschwingen beträgt 62.09 %, und die Antwort ist nach etwa 4/(ζωn) = 26.67 s eingeschwungen.

**Schritt 3.** Antwort 1 hat dieses Überschwingen und diese Schnelligkeit.

**Antworten** Nummer der passenden Sprungantwort = 1
<!-- END:exq_poles -->

![Die Übung zu Polen und Sprungantworten](img/quiz-poles.de.webp)

<a id="fig-quiz-poles"></a>**Abbildung 8.8** Die Diagramme der Übung zur Selbstkontrolle „Pole und Sprungantworten“ (Übung Nummer 1). Nummern: ① die gezeichneten Pole, −0.15 ± *j*0.989, ② die Antwort ihres Systems, 1 (ein Überschwingen von 62 %, eine langsam abklingende Schwingung).

#### Partialbruchzerlegung und Sprungantwort

- **Aufgabe**: *G*(*s*) = *K*/((*s* + *a*)(*s* + *b*)) oder *K*(*s* + *z*)/((*s* + *a*)(*s* + *b*)).
- **Antworten**: die Koeffizienten der Einheitssprungantwort *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> und ihr Wert *y*(1) bei *t* = 1 s.
- **Vorgehen**: Zerlegen Sie *Y*(*s*) = *G*(*s*)/*s* = *A*<sub>0</sub>/*s* + *A*<sub>1</sub>/(*s* + *a*) + *A*<sub>2</sub>/(*s* + *b*); jeder Koeffizient ist *Y*(*s*) mal seinem Faktor, ausgewertet an diesem Pol (das Residuum). *A*<sub>0</sub> ist der Endwert *G*(0), und *A*<sub>0</sub> + *A*<sub>1</sub> + *A*<sub>2</sub> = *y*(0) = 0 prüft das Ergebnis.
- **Kontrolle**: **Diese Strecke verwenden** zeichnet die Einheitssprungantwort der Strecke allein in der Zeitantwort, wo sich *y*(1) und der Endwert ablesen lassen (der Reiter **Moden** zeigt die Terme des geschlossenen Kreises, nicht die dieser Aufgabe) (Abbildung [8.9](#fig-quiz-pfrac)).

<!-- BEGIN:exq_pfrac -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$G(s)=\dfrac{12(s+3)}{(s+1)(s+4)}$$

Form der Antwort: $y(t)=A_0+A_1e^{-1t}+A_2e^{-4t}$

**Schritt 1.** Die Sprungantwort ist Y(s) = G(s)/s; in Partialbrüche zerlegen:

$$\begin{aligned}Y(s)&=\dfrac{12s + 36}{s(s+1)(s+4)}\\&=\dfrac{A_0}{s}+\dfrac{A_1}{s+1}+\dfrac{A_2}{s+4}\end{aligned}$$

**Schritt 2.** Jeder Koeffizient: Y(s) mit seinem Faktor multiplizieren und s gleich diesem Pol setzen (Residuum).

$$\begin{aligned}A_0&=\left.\dfrac{12s + 36}{(s+1)(s+4)}\right|_{s=0}=9\\A_1&=\left.\dfrac{12s + 36}{s(s+4)}\right|_{s=-1}=-8\\A_2&=\left.\dfrac{12s + 36}{s(s+1)}\right|_{s=-4}=-1\end{aligned}$$

**Schritt 3.** Die inverse Laplace-Transformation jedes Terms (1/s → 1, 1/(s + a) → e^(−at)):

$$y(t)=9-8e^{-t}-e^{-4t}$$

**Schritt 4.** Bei t = 1 s:

$$y(1)=9-8e^{-1}-e^{-4}=6.039$$

**Antworten** A0 = y(∞) = 9, A1 (Koeffizient von e^(−at)) = -8, A2 (Koeffizient von e^(−bt)) = -1, y(1) = 6.039
<!-- END:exq_pfrac -->

![Kontrolle der Partialbruchzerlegung](img/quiz-pfrac.de.webp)

<a id="fig-quiz-pfrac"></a>**Abbildung 8.9** Die Zeitantwort nach **Diese Strecke verwenden** in „Partialbruchzerlegung und Sprungantwort“ (Übung Nummer 1): die Einheitssprungantwort der Strecke allein *G*(*s*) = 12(*s*+3)/((*s*+1)(*s*+4)). Nummern: ① *y*(1) = 6.04, ② der Endwert *A*<sub>0</sub> = *G*(0) = 9.

#### Routh-Schema

- **Aufgabe**: die charakteristische Gleichung 1 + *K*/*D*(*s*) = 0 (*D*(*s*) der Ordnung 3 oder 4) und ihr Polynom für ein gegebenes *K*.
- **Antworten**: die erste Spalte des Routh-Schemas für dieses *K*, ihre Vorzeichenwechsel (die Pole des geschlossenen Kreises in der rechten Halbebene) und das größte *K* für einen stabilen geschlossenen Kreis.
- **Vorgehen**: Stellen Sie das Routh-Schema auf und zählen Sie die Vorzeichenwechsel der ersten Spalte. Für die Grenze schreiben Sie die erste Spalte in Abhängigkeit von *K* und bestimmen, wo sie ganz positiv ist.
- **Kontrolle**: **Diese Strecke verwenden** setzt dieses *K*; vergleichen Sie mit dem Schema im Feld **Routh–Hurwitz-Kriterium**.

<!-- BEGIN:exq_routh -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$1+\dfrac{K}{D(s)}=0,\quad D(s)=s(s+1)(s+2),\quad K=9.7:\ s^{3} + 3s^{2} + 2s + 9.7=0$$

**Schritt 1.** Die charakteristische Gleichung mit K = 9.7:

$$s^{3} + 3s^{2} + 2s + 9.7=0$$

**Schritt 2.** Die ersten beiden Zeilen sind ihre Koeffizienten, abwechselnd verteilt; jedes weitere Element entsteht aus den beiden Zeilen darüber.

$$b_1=\dfrac{a_1a_2-a_0a_3}{a_1},\quad b_2=\dfrac{a_1a_4-a_0a_5}{a_1},\ \ldots$$

**Schritt 3.** Das Routh-Schema:

$$\begin{array}{l|rr}s^{3} & 1 & 2\\s^{2} & 3 & 9.7\\s^{1} & -1.233 & 0\\s^{0} & 9.7 & 0\end{array}$$

**Schritt 4.** Die erste Spalte ist 1, 3, -1.233, 9.7: Sie wechselt 2-mal das Vorzeichen, also liegen 2 Pole des geschlossenen Kreises in der rechten Halbebene.

**Schritt 5.** Mit K als Variable bleibt die erste Spalte nur für 0 < K < 6 positiv; bei K = 6 wird eine Zeile null, und der geschlossene Kreis hat Pole auf der imaginären Achse.

**Antworten** Erste Spalte, Zeile s³ = 1, Erste Spalte, Zeile s² = 3, Erste Spalte, Zeile s¹ = -1.233, Erste Spalte, Zeile s⁰ = 9.7, Anzahl der Vorzeichenwechsel = 2, Stabil für 0 < K < = 6
<!-- END:exq_routh -->

#### Bleibende Regelabweichung

- **Aufgabe**: der offene Kreis *L*(*s*) eines Systems mit Einheitsrückführung (vom Typ 0, 1 oder 2; der geschlossene Kreis ist stabil).
- **Antworten**: der Typ und die Abweichungen für Einheitssprung, -rampe und -parabel der Führungsgröße; geben Sie ∞ für eine unbeschränkt wachsende Abweichung ein.
- **Vorgehen**: Der Typ ist die Anzahl der Pole im Ursprung. Aus den Fehlerkonstanten *K*<sub>p</sub> = *L*(0), *K*<sub>v</sub> = lim *sL*(*s*) und *K*<sub>a</sub> = lim *s*<sup>2</sup>*L*(*s*) folgen die Abweichungen 1/(1 + *K*<sub>p</sub>), 1/*K*<sub>v</sub> und 1/*K*<sub>a</sub>.
- **Kontrolle**: Vergleichen Sie nach **Diese Strecke verwenden** mit dem Feld **Bleibende Regelabweichung**.

<!-- BEGIN:exq_sse -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Schritt 1.** L(s) hat 0 Pol(e) im Ursprung, also ist das System vom Typ 0.

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Schritt 2.** Die Fehlerkonstanten:

$$K_p=\lim_{s\to0}L(s)=5,\quad K_v=\lim_{s\to0}sL(s)=0,\quad K_a=\lim_{s\to0}s^2L(s)=0$$

**Schritt 3.** Die bleibenden Regelabweichungen:

$$e_{\rm step}=\dfrac{1}{1+K_p}=0.1667,\quad e_{\rm ramp}=\dfrac{1}{K_v}=\infty,\quad e_{\rm parabola}=\dfrac{1}{K_a}=\infty$$

**Antworten** Typ des Systems = 0, Bleibende Regelabweichung bei Einheitssprung = 0.1667, Bleibende Regelabweichung bei Einheitsrampe = ∞, Bleibende Regelabweichung bei Einheitsparabel = ∞
<!-- END:exq_sse -->

#### Eingeschwungene Antwort auf einen Sinuseingang

- **Aufgabe**: ein stabiles *G*(*s*) (ein PT1-Glied, zwei PT1-Glieder oder ein System zweiter Ordnung) und der Eingang *u*(*t*) = *A* sin ω*t*.
- **Antworten**: das Amplitudenverhältnis \|*G*(*j*ω)\|, die Amplitude des Ausgangs und die Phasenverschiebung ∠*G*(*j*ω) [°] (negativ bei Nacheilung).
- **Vorgehen**: Im eingeschwungenen Zustand ist der Ausgang *A*\|*G*(*j*ω)\| sin(ω*t* + ∠*G*(*j*ω)). Setzen Sie *s* = *j*ω, multiplizieren Sie die Beträge der Faktoren und addieren Sie ihre Phasen; ein PT1-Glied 1/(*Ts* + 1) hat den Betrag 1/√(1 + (ω*T*)<sup>2</sup>) und die Phase −arctan ω*T*.
- **Kontrolle**: **Diese Strecke verwenden** macht *A* sin ω*t* zur Führungsgröße der Strecke allein und öffnet den Reiter **Sinuseingang** unter dem Bode-Diagramm, wo das simulierte Amplitudenverhältnis und die Phasenverschiebung neben den Antworten stehen (Abbildung [8.10](#fig-quiz-sine)).

<!-- BEGIN:exq_sine -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$G(s)=\dfrac{5}{(s+1)(0.1s+1)},\quad u(t)=2\sin 0.5t$$

**Schritt 1.** Im eingeschwungenen Zustand ist der Ausgang eines stabilen Systems ein Sinus gleicher Frequenz, mit \|G(jω)\| skaliert und um ∠G(jω) verschoben:

$$y(t)=A\,|G(j\omega)|\sin\bigl(\omega t+\angle G(j\omega)\bigr)$$

**Schritt 2.** s = jω mit ω = 0.5 rad/s einsetzen:

$$|G(j\omega)|=\dfrac{5}{\sqrt{1+(0.5/1)^2}\sqrt{1+(0.5/10)^2}}=4.467$$

**Schritt 3.** Die Phase:

$$\angle G(j\omega)=-\arctan\dfrac{0.5}{1}-\arctan\dfrac{0.5}{10}=-29.43^\circ$$

**Schritt 4.** Der Ausgang:

$$y(t)=2\cdot4.467\,\sin(0.5t-0.5136)=8.933\sin(0.5t-0.5136)$$

**Antworten** Amplitudenverhältnis \|G(jω)\| = 4.467, Amplitude des Ausgangs = 8.933, Phasenverschiebung ∠G(jω) [°] = -29.43
<!-- END:exq_sine -->

![Kontrolle der eingeschwungenen Sinusantwort](img/quiz-sine.de.webp)

<a id="fig-quiz-sine"></a>**Abbildung 8.10** Das Bode-Diagramm und der Reiter **Sinuseingang** nach **Diese Strecke verwenden** in „Eingeschwungene Antwort auf einen Sinuseingang“ (Übung Nummer 1; *G*(*s*) = 5/((*s*+1)(0.1*s*+1)), *u* = 2 sin 0.5*t*). Nummern: ① der Betrag 13.0 dB bei ω = 0.5 rad/s (\|*G*(*j*ω)\| = 4.47), ② die Phase −29.4°, ③ das simulierte Amplitudenverhältnis und die Phasenverschiebung (wie im Bode-Diagramm).

#### Asymptoten des Bode-Diagramms

- **Aufgabe**: *L*(*s*) = *K*/*s*<sup>*m*</sup> (*m* = 0 oder 1) mal zwei PT1-Gliedern und, in der Hälfte der Fälle, einem PD1-Glied.
- **Antworten**: die Steigung bei tiefen Frequenzen, der Betrag [dB] der Tieffrequenz-Asymptote bei ω = 1 rad/s, die Knickfrequenzen (durch Kommas getrennt) und die Steigung bei hohen Frequenzen.
- **Vorgehen**: Schreiben Sie jeden Faktor als (*s*/ω<sub>b</sub> + 1): ω<sub>b</sub> ist seine Knickfrequenz. Die Tieffrequenz-Asymptote ist *K*/ω<sup>*m*</sup>, mit der Steigung −20*m* dB/Dek und dem Betrag 20 log<sub>10</sub>*K* bei ω = 1. An jedem Knick ändert sich die Steigung um −20 dB/Dek für einen Pol und um +20 dB/Dek für eine Nullstelle.
- **Kontrolle**: Vergleichen Sie nach **Diese Strecke verwenden** mit den im Bode-Diagramm gezeichneten Asymptoten und dem Reiter **Knickfrequenzen** darunter (Abbildung [8.11](#fig-quiz-asym)).

<!-- BEGIN:exq_asym -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Schritt 1.** Jeden Faktor als (s/ωb + 1) = (Ts + 1) mit T = 1/ωb schreiben: die Knickfrequenzen sind 0.1, 1, 5 rad/s.

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Schritt 2.** Unterhalb der niedrigsten Knickfrequenz gilt L(jω) ≈ K/(jω)^m: die Asymptote fällt mit 20m = 20 dB/Dek und geht bei ω = 1 rad/s durch 20 log₁₀ K = 40 dB.

**Schritt 3.** An jeder Knickfrequenz ändert sich die Steigung um −20 dB/Dek bei einem Pol und um +20 dB/Dek bei einer Nullstelle. Die Steigung danach [dB/Dek]:

$$\omega=0.1:\ -40,\quad \omega=1:\ -20,\quad \omega=5:\ -40$$

**Schritt 4.** Oberhalb der höchsten Knickfrequenz ist die Steigung -40 dB/Dek.

**Antworten** Steigung bei tiefen Frequenzen [dB/Dek] = -20, Betrag der Niederfrequenz-Asymptote bei ω = 1 rad/s [dB] = 40, Knickfrequenzen [rad/s] = 0.1, 1, 5, Steigung bei hohen Frequenzen [dB/Dek] = -40
<!-- END:exq_asym -->

![Kontrolle der Asymptoten](img/quiz-asym.de.webp)

<a id="fig-quiz-asym"></a>**Abbildung 8.11** Das Bode-Diagramm mit der Kurve **Asymptoten von L** und dem Reiter **Knickfrequenzen** nach **Diese Strecke verwenden** in „Asymptoten des Bode-Diagramms“ (Übung Nummer 1; *L*(*s*) = 100(*s*+1)/(*s*(10*s*+1)(0.2*s*+1))). Nummern: ① der Knick bei 0.1 rad/s (Steigung −20 → −40 dB/Dek), ② der Knick bei 1 rad/s (eine Nullstelle: −40 → −20), ③ der Knick bei 5 rad/s (−20 → −40), ④ die Tabelle der Knicke und Steigungen.

#### Nyquist-Stabilitätskriterium

- **Aufgabe**: *L*(*s*) und seine Nyquist-Kurve (ω > 0 durchgezogen mit Pfeilen, ω < 0 gestrichelt, −1 markiert); manche Kreise haben einen Pol in der rechten Halbebene.
- **Antworten**: die Anzahl *P* der Pole des offenen Kreises in der rechten Halbebene, die Umläufe *N* um −1 im Uhrzeigersinn (gegen den Uhrzeigersinn zählen negativ) und die Anzahl *Z* = *N* + *P* der Pole des geschlossenen Kreises in der rechten Halbebene.
- **Vorgehen**: Zählen Sie *P* am Nenner von *L*(*s*). Zählen Sie *N* aus den Richtungen, in denen die Kurve einen Strahl von −1 nach rechts kreuzt. Der geschlossene Kreis ist stabil, wenn *Z* = 0.
- **Kontrolle**: Vergleichen Sie nach **Diese Strecke verwenden** mit dem Reiter **Nyquist-Kriterium** unter dem Nyquist-Diagramm.

<!-- BEGIN:exq_nyquist -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$L(s)=\dfrac{9.3}{(s-1)(s+6)}$$

**Schritt 1.** Die Pole von L(s) sind -6, 1: P = 1 davon liegen in der rechten Halbebene.

**Schritt 2.** Die Kurve beginnt bei L(j0) = -1.55 und schneidet die negative reelle Achse sonst nirgends; vergleichen Sie diesen Punkt mit −1.

**Schritt 3.** Verfolgt man die Kurve von ω = −∞ bis ∞, umläuft sie −1 N = -1-mal im Uhrzeigersinn (negativ: gegen den Uhrzeigersinn).

**Schritt 4.** Z = N + P = 0: Der geschlossene Kreis ist stabil.

**Antworten** Pole des offenen Kreises in der rechten Halbebene P = 1, Umläufe um −1 im Uhrzeigersinn N = -1, Pole des geschlossenen Kreises in der rechten Halbebene Z = 0
<!-- END:exq_nyquist -->

![Die Übung zum Nyquist-Stabilitätskriterium](img/quiz-nyquist.de.webp)

<a id="fig-quiz-nyquist"></a>**Abbildung 8.12** Aufgabe und Diagramm der Übung zur Selbstkontrolle „Nyquist-Stabilitätskriterium“ (Übung Nummer 1). Nummern: ① die Aufgabe *L*(*s*) (ein Pol in der rechten Halbebene: *P* = 1), ② der Punkt −1 (einmal gegen den Uhrzeigersinn umlaufen: *N* = −1, *Z* = 0).

#### Stabilitätsreserven aus dem Bode-Diagramm

- **Aufgabe**: das Bode-Diagramm eines verborgenen Kreises (mit Linien bei 0 dB und −180°); beim Überfahren lassen sich ω, Betrag und Phase ablesen.
- **Antworten**: die Amplitudenreserve [dB] (auf 1 dB), die Phasenschnittfrequenz, die Phasenreserve [°] (auf 3°) und die Durchtrittsfrequenz (auf 10 %).
- **Vorgehen**: Bei der Frequenz, bei der der Betrag 0 dB ist (Durchtritt), lesen Sie die Phase ab und addieren 180° für die Phasenreserve; bei der Frequenz, bei der die Phase −180° ist (Phasenschnitt), lesen Sie den Betrag ab und kehren sein Vorzeichen für die Amplitudenreserve um.
- **Kontrolle**: Vergleichen Sie nach **Diese Strecke verwenden** mit dem Reiter **Stabilitätsreserven** unter dem Bode-Diagramm.

<!-- BEGIN:exq_margins -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

Die Karte zeichnet das Bode-Diagramm dieses Kreises (ohne seine Formel).

$$L(s)=\dfrac{8.5}{2.621s^{3} + 8.982s^{2} + 6.19s + 1}$$

**Schritt 1.** Bestimmen Sie die Durchtrittsfrequenz, bei der die Verstärkung 0 dB beträgt: ωgc = 0.9843 rad/s.

**Schritt 2.** Die Phase beträgt dort -155°, also ist die Phasenreserve 180° + (-155°) = 25.01°.

**Schritt 3.** Bestimmen Sie die Phasenschnittfrequenz, bei der die Phase −180° beträgt: ωpc = 1.537 rad/s.

**Schritt 4.** Die Verstärkung beträgt dort -7.525 dB, also ist die Amplitudenreserve 0 dB − (-7.525 dB) = 7.525 dB.

**Antworten** Amplitudenreserve [dB] = 7.525, Phasendurchtrittsfrequenz ωpc [rad/s] = 1.537, Phasenreserve [°] = 25.01, Durchtrittsfrequenz ωgc [rad/s] = 0.9843
<!-- END:exq_margins -->

![Die Übung zu den Stabilitätsreserven aus dem Bode-Diagramm](img/quiz-margins.de.webp)

<a id="fig-quiz-margins"></a>**Abbildung 8.13** Die Diagramme der Übung zur Selbstkontrolle „Stabilitätsreserven aus dem Bode-Diagramm“ (Übung Nummer 1). Nummern: ① der Durchtritt (0 dB bei ω = 0.984 rad/s), ② die Phase dort, −155° (Phasenreserve 25.0°), ③ der Phasenschnitt (−180° bei ω = 1.54 rad/s), ④ der Betrag dort, −7.53 dB (Amplitudenreserve 7.53 dB).

#### Konstruktionsregeln der Wurzelortskurve

- **Aufgabe**: ein Kreis wie *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) mit seinen Polen (×) und Nullstellen (○).
- **Antworten**: Schwerpunkt und Winkel der Asymptoten, die Verzweigungs- und Vereinigungspunkte auf der reellen Achse und das ω, bei dem die Kurve die imaginäre Achse schneidet, mit seinem *K* (leer, wenn sie es nicht tut). Mehrere Werte werden durch Kommas getrennt.
- **Vorgehen**: Der Schwerpunkt ist (Summe der Pole − Summe der Nullstellen)/(*n* − *m*) und die Winkel 180°(2*k* + 1)/(*n* − *m*); die Verzweigungspunkte sind die reellen Wurzeln von d*K*/d*s* = 0, die auf der Kurve liegen; den Schnittpunkt findet man mit dem Routh-Schema.
- **Kontrolle**: Vergleichen Sie nach **Diese Strecke verwenden** mit der Wurzelortskurve im Pol-Nullstellen-Diagramm und dem Reiter **WOK-Regeln** darunter.

<!-- BEGIN:exq_locus -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$L(s)=\dfrac{K}{s(s+1)(s+2)(s+4)}$$

**Schritt 1.** Pole: -4, -2, -1, 0; Nullstellen: —. Mit n − m = 4 hat die Ortskurve 4 Asymptoten.

**Schritt 2.** Der Schwerpunkt der Asymptoten ist (Summe der Pole − Summe der Nullstellen)/(n − m):

$$\sigma=\dfrac{-7-(0)}{4}=-1.75$$

**Schritt 3.** Die Winkel der Asymptoten sind (2k + 1)·180°/(n − m): 45, 135, -135, -45°.

**Schritt 4.** Verzweigungs- und Vereinigungspunkte: die Wurzeln von dK/ds = 0 mit K(s) = −D(s)/N(s), die auf der Ortskurve der reellen Achse liegen: -3.326, -0.3927.

**Schritt 5.** Setzen Sie s = jω in D(s) + K N(s) = 0 ein (oder nutzen Sie die Nullzeile des Routh-Schemas): Real- und Imaginärteil verschwinden bei ω = 1.069 rad/s mit K = 14.69.

**Antworten** Schwerpunkt der Asymptoten σ = -1.75, Winkel der Asymptoten [°] = 45, 135, -135, -45, Verzweigungs- und Vereinigungspunkte = -3.326, -0.3927, Schnitt mit der imaginären Achse ω [rad/s] = 1.069, Verstärkung K am Schnittpunkt = 14.69
<!-- END:exq_locus -->

![Die Übung zu den Konstruktionsregeln der Wurzelortskurve](img/quiz-locus.de.webp)

<a id="fig-quiz-locus"></a>**Abbildung 8.14** Aufgabe und Diagramm der Übung zur Selbstkontrolle „Konstruktionsregeln der Wurzelortskurve“ (Übung Nummer 1). Nummern: ① die Aufgabe *L*(*s*), ② einer der Pole (×), −4. Die Pole sind 0, −1, −2 und −4, ohne Nullstellen.

#### Verstärkung auf der Wurzelortskurve

- **Aufgabe**: die Wurzelortskurve (*K* von 0 bis ∞) von *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) oder *K*/(*s*(*s* + *a*)(*s* + *b*)(*s* + *c*)) und die Gerade einer Dämpfung ζ (Abbildung [8.15](#fig-quiz-rlgain)).
- **Antworten**: der Pol des geschlossenen Kreises *s* = σ + *j*ω<sub>d</sub>, an dem die Gerade die Kurve schneidet (dem Ursprung am nächsten), und seine Verstärkung *K* (auf 3 %).
- **Vorgehen**: Die Gerade von ζ bildet den Winkel arccos ζ mit der negativen reellen Achse. Suchen Sie den Punkt der Geraden, an dem sich die Winkel der Zeiger von den Polen zu 180° addieren (Winkelbedingung); *K* ist das Produkt der Abstände der Pole zu ihm (Betragsbedingung \|*L*(*s*)\| = 1).
- **Kontrolle**: **Diese Strecke verwenden** setzt einen P-Regler mit diesem *K*, sodass das Pol-Nullstellen-Diagramm die Pole des geschlossenen Kreises auf der Geraden von ζ zeigt.

<!-- BEGIN:exq_rlgain -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$L(s)=\dfrac{K}{s(s+1)(s+3)(s+4)},\quad \zeta=0.4$$

**Schritt 1.** Die Pole mit dem Dämpfungsgrad ζ liegen auf der Geraden durch den Ursprung unter dem Winkel θ = arccos ζ = 66.4° zur negativen reellen Achse:

$$s=r\left(-0.4+j\,0.9165\right),\quad r>0$$

**Schritt 2.** Die Winkelbedingung: Die Winkel von den Polen von L(s) zu s ergeben zusammen 180°. Entlang der Geraden ist sie bei s = -0.2873 + j0.6583 erfüllt:

$$\begin{gathered}\angle s+\angle (s+1)+\angle (s+3)+\angle (s+4)\\=113.6^\circ+42.7^\circ+13.6^\circ+10.1^\circ=180^\circ\end{gathered}$$

**Schritt 3.** Die Betragsbedingung \|L(s)\| = 1: K ist das Produkt der Abstände von den Polen zu s.

$$\begin{gathered}K=|s||(s+1)||(s+3)||(s+4)|\\=0.7182\cdot0.9702\cdot2.791\cdot3.771=7.335\end{gathered}$$

**Antworten** Realteil σ des Pols = -0.2873, Imaginärteil ωd des Pols = 0.6583, Verstärkung K = 7.335
<!-- END:exq_rlgain -->

![Die Übung zur Verstärkung auf der Wurzelortskurve](img/quiz-rlgain.de.webp)

<a id="fig-quiz-rlgain"></a>**Abbildung 8.15** Aufgabe und Diagramm der Übung zur Selbstkontrolle „Verstärkung auf der Wurzelortskurve“ (Übung Nummer 1): die Wurzelortskurve (blau) von *L*(*s*) und die Gerade ζ = 0.4 (gestrichelt). Nummern: ① die Aufgabe *L*(*s*) und ζ, ② der Schnitt von Kurve und Gerade (die Antwort: der Pol −0.287 + *j*0.658 mit *K* = 7.33).

### 8.3 Entwurfsaufgaben

Die Karte **Entwurfsaufgaben** erzeugt aus der **Nummer der Übung** eine Strecke und Vorgaben. Tabelle [8.3](#tab-kinds-design-task) listet die Arten.

| Art | Strecke und Bedingungen | Vorgaben | Beispielentwurf |
|---|---|---|---|
| Anforderungen an die Sprungantwort | ein PT1-Glied mit Totzeit oder ein PT2- bzw. PT3-Glied | Überschwingen, Ausregelzeit, bleibende Regelabweichung | PID (IMC-Regel) |
| Stabilitätsreserven und Ausregelzeit | wie oben | Phasenreserve, Amplitudenreserve, Ausregelzeit | PI (IMC-Regel) |
| Lead- und Lag-Glied | eine Strecke vom Typ 1 (ein Pol im Ursprung) | Phasenreserve, Geschwindigkeitsfehlerkonstante *K*<sub>v</sub> (die Abweichung bei einer Einheitsrampe ist 1/*K*<sub>v</sub>) | Lead-Glied (Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern)) |
| Störunterdrückung | eine sprungförmige Störung am Streckeneingang, nachdem die Antwort auf die Führungsgröße eingeschwungen ist | größte Abweichung und Erholzeit nach der Störung, Phasenreserve | PID (CHR-Regel für Störungen) |
| Regelung mit zwei Freiheitsgraden | dieselbe Störung; PID mit zwei Freiheitsgraden eingeschaltet mit *b* = *c* = 1 | Überschwingen bezüglich der Führungsgröße, Abweichung und Erholzeit | derselbe PID mit den Gewichten *b* und *c* = 0 |
| Stabilisierung einer instabilen Strecke | Magnetschwebe oder inverses Pendel mit gegebenen Parametern; PID mit zwei Freiheitsgraden eingeschaltet mit *b* = *c* = 1 | Überschwingen, Ausregelzeit, Phasenreserve | PID mit drei Polen des geschlossenen Kreises bei −2*a*, mit den Gewichten *b* und *c* = 0 |
| Sättigung und Anti-Windup | \|*u*\| ≤ *u*<sub>max</sub>, Anti-Windup aus | Überschwingen, Ausregelzeit | PI (IMC-Regel) mit Anti-Windup |

<a id="tab-kinds-design-task"></a>**Tabelle 8.3** Die Arten der Entwurfsaufgaben (*a*: Betrag des instabilen Pols)

1. **Aufgabe einrichten** setzt die Strecke, einen Einheitssprung als Führungsgröße, die Simulationsdauer, die Vorgaben und die Bedingungen von Tabelle [8.3](#tab-kinds-design-task) (Störung, Begrenzung, PID mit zwei Freiheitsgraden). Die Vorgaben werden wie mit **Entwurfsvorgaben** in den Diagrammen angezeigt.
2. Entwerfen Sie den Regler, beliebigen Typs; die Hilfen von Kapitel [7](#7-entwurfshilfen) (automatische Einstellung, Entwurf von Korrekturgliedern, Parametervariation) können benutzt werden. Die Gewichte des PID mit zwei Freiheitsgraden und das Anti-Windup dürfen frei geändert werden.
3. **Bewerten** prüft den geschlossenen Kreis gegen jede Vorgabe und zeigt ✓ oder ✗ mit dem gemessenen Wert; ein instabiler geschlossener Kreis fällt bei allen durch. Die Bewertung wird verweigert, wenn Strecke, Führungsgröße, Simulationsdauer, Störung oder Begrenzung nicht die der Aufgabe sind.
4. Jede Aufgabe wird erst gestellt, nachdem geprüft wurde, dass ihr Beispielentwurf aus Tabelle [8.3](#tab-kinds-design-task) sie erfüllt; **Beispielentwurf zeigen** setzt diesen Regler.

![Die Karte der Entwurfsaufgaben](img/task-card.de.webp)

<a id="fig-task-card"></a>**Abbildung 8.16** Die Entwurfsaufgabe „Anforderungen an die Sprungantwort“ (Übung Nummer 2): einen Regler für die Strecke 2e<sup>−2.5*s*</sup>/(5*s*+1) mit höchstens 23 % Überschwingen, höchstens 14 s Ausregelzeit und höchstens 0.01 bleibender Regelabweichung entwerfen. Nummern: ① Nummer der Übung, ② Strecke und Vorgaben, ③ Aufgabe einrichten, ④ Bewerten, ⑤ Beispielentwurf zeigen.

Jede Aufgabe folgt hier: was sie verlangt, wie man darüber nachdenkt und ihr Beispielentwurf.

#### Anforderungen an die Sprungantwort

- **Aufgabe**: ein PT1-Glied mit Totzeit oder ein PT2- bzw. PT3-Glied, mit Grenzen für das maximale Überschwingen, die Ausregelzeit und die bleibende Regelabweichung (höchstens 0.01).
- **Vorgehen**: Die bleibende Regelabweichung verlangt einen I-Anteil. Überschwingen und Ausregelzeit werden über die Größe der Parameter ausbalanciert; je länger die Totzeit, desto weniger lässt sich die Verstärkung erhöhen. Die automatische Einstellung aus Kapitel [7](#7-entwurfshilfen) (IMC-Regel und andere) ist ein guter Anfang (Abbildung [8.17](#fig-task-time)).
- **Beispielentwurf**: PID nach der IMC-Regel.

<!-- BEGIN:ext_time -->
**Beispiel** (Übungsnummer 2)

**Aufgabe**

$$P(s)=\dfrac{2}{5s+1}e^{-2.5s}$$

**Direkt nach Aufgabe einrichten**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Bewertung:

- ✓ Maximale Überschwingweite ≤ 23 %: 0 %
- ✗ Ausregelzeit (±2 %) ≤ 14 s: Nicht eingeschwungen
- ✗ Bleibende Regelabweichung \|e\| ≤ 0.01: 0.3333

**Der Beispielentwurf**: PID ($K_P$ = 0.96, $K_I$ = 0.15, $K_D$ = 0.96, $N$ = 10). Bewertung:

- ✓ Maximale Überschwingweite ≤ 23 %: 15.59 %
- ✓ Ausregelzeit (±2 %) ≤ 14 s: 10.53 s
- ✓ Bleibende Regelabweichung \|e\| ≤ 0.01: 2.979e-10
<!-- END:ext_time -->

![Der Beispielentwurf für die Anforderungen an die Sprungantwort](img/task-time.de.webp)

<a id="fig-task-time"></a>**Abbildung 8.17** Die Zeitantwort des Beispielentwurfs der Entwurfsaufgabe „Anforderungen an die Sprungantwort“ (Übung Nummer 2; die rot gestrichelten Linien sind die Vorgaben). Nummern: ① das Maximum 1.16, ② das maximale Überschwingen 15.6 % (höchstens 23 % verlangt), ③ die Ausregelzeit 10.5 s (höchstens 14 s verlangt).

#### Stabilitätsreserven und Ausregelzeit

- **Aufgabe**: dieselben Arten von Strecken, mit Grenzen für Phasenreserve, Amplitudenreserve und Ausregelzeit.
- **Vorgehen**: Eine höhere Verstärkung macht die Antwort schneller und die Ausregelzeit kürzer, kostet aber Stabilitätsreserve. Stellen Sie ein und beobachten Sie dabei das Bode-Diagramm und seinen Reiter **Stabilitätsreserven** (Abbildung [8.18](#fig-task-margins)).
- **Beispielentwurf**: PI nach der IMC-Regel.

<!-- BEGIN:ext_margins -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$P(s)=\dfrac{3}{2s+1}e^{-0.3s}$$

**Direkt nach Aufgabe einrichten**: PI ($K_P$ = 1, $K_I$ = 0). Bewertung:

- ✓ Phasenreserve ≥ 45°: 85.16°
- ✓ Amplitudenreserve ≥ 5 dB: 11.38 dB
- ✗ Ausregelzeit (±2 %) ≤ 4 s: Nicht eingeschwungen

**Der Beispielentwurf**: PI ($K_P$ = 1.4, $K_I$ = 0.65). Bewertung:

- ✓ Phasenreserve ≥ 45°: 54.97°
- ✓ Amplitudenreserve ≥ 5 dB: 7.978 dB
- ✓ Ausregelzeit (±2 %) ≤ 4 s: 2.334 s
<!-- END:ext_margins -->

![Der Beispielentwurf für die Stabilitätsreserven](img/task-margins.de.webp)

<a id="fig-task-margins"></a>**Abbildung 8.18** Das Bode-Diagramm des Beispielentwurfs der Entwurfsaufgabe „Stabilitätsreserven und Ausregelzeit“ (Übung Nummer 1). Nummern: ① der Durchtritt ω = 2.09 rad/s, ② die Phase dort, −125° (Phasenreserve 55.0°), ③ der Phasenschnitt ω = 5.26 rad/s, ④ der Betrag dort, −7.98 dB (Amplitudenreserve 7.98 dB).

#### Lead- und Lag-Glied

- **Aufgabe**: eine Strecke vom Typ 1 (ein Pol im Ursprung), mit Grenzen für die Phasenreserve und die Geschwindigkeitsfehlerkonstante *K*<sub>v</sub> (die Abweichung bei einer Einheitsrampe ist 1/*K*<sub>v</sub>). **Aufgabe einrichten** setzt das Lead-Glied mit *K*<sub>c</sub> = 1, *T*<sub>1</sub> = 1, α = 1 (keine Korrektur).
- **Vorgehen**: Wählen Sie zuerst die Verstärkung *K*<sub>c</sub> für *K*<sub>v</sub>. Mit dieser Verstärkung reicht die Phasenreserve nicht: Heben Sie die Phase nahe dem Durchtritt mit einem Lead-Glied an oder senken Sie den Betrag bei hohen Frequenzen mit einem Lag-Glied. Die Karte **Entwurf von Lead- und Lag-Gliedern** (Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern)) hilft. Die Aufgaben sind so gebaut, dass die Verstärkung allein nicht genügt (Abbildung [8.19](#fig-task-comp)).
- **Beispielentwurf**: ein Lead-Glied, entworfen wie in Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern).

<!-- BEGIN:ext_comp -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$P(s)=\dfrac{5}{s(0.5s+1)}$$

**Direkt nach Aufgabe einrichten**: Lead- und Lag-Glied ($K_c$ = 1, $T_1$ = 1, α = 1). Bewertung:

- ✗ Phasenreserve ≥ 45°: 34.93°
- ✗ Kv ≥ 50: 5

**Der Beispielentwurf**: Lead- und Lag-Glied ($K_c$ = 10, $T_1$ = 0.15, α = 0.18). Bewertung:

- ✓ Phasenreserve ≥ 45°: 51.56°
- ✓ Kv ≥ 50: 50
<!-- END:ext_comp -->

![Das Beispiel-Lead-Glied](img/task-comp.de.webp)

<a id="fig-task-comp"></a>**Abbildung 8.19** Das Bode-Diagramm des Beispielentwurfs der Entwurfsaufgabe „Lead- und Lag-Glied“ (Übung Nummer 1; *P*(*s*) = 5/(*s*(0.5*s*+1)), *K*<sub>v</sub> ≥ 50). Die Verstärkung *K*<sub>c</sub> = 10 allein lässt beim Durchtritt 9.90 rad/s nur eine Phasenreserve von 11.4°. Nummern: ① der Durchtritt mit dem Lead-Glied, ω = 15.1 rad/s, ② die Phase dort, −128.4° (Phasenreserve 51.6°; mindestens 45° verlangt), ③ der Reiter der Stabilitätsreserven.

#### Störunterdrückung

- **Aufgabe**: Eine sprungförmige Störung *d* = 0.5 wirkt bei *t*<sub>d</sub> am Streckeneingang, nachdem die Antwort auf die Führungsgröße eingeschwungen ist. Grenzen für die größte Abweichung von *y*, die Erholzeit (zurück innerhalb 2 % von *r*) und die Phasenreserve.
- **Vorgehen**: Die Störung erreicht den Ausgang über *P*/(1 + *CP*). Eine höhere Verstärkung verkleinert die Abweichung, kostet aber Phasenreserve; der I-Anteil bringt die Abweichung auf 0 zurück, und ein stärkerer I-Anteil erholt sich schneller. Abweichung und Erholzeit stehen im Reiter **Kennwerte der Antwort** unter der Zeitantwort (Abbildung [8.20](#fig-task-dist)).
- **Beispielentwurf**: PID nach der CHR-Regel für Störungen.

<!-- BEGIN:ext_dist -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$P(s)=\dfrac{3}{(2s+1)(0.42s+1)}$$

eine sprungförmige Störung *d* = 0.5 am Streckeneingang bei 20 s

**Direkt nach Aufgabe einrichten**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Bewertung:

- ✓ Phasenreserve ≥ 20°: 84.65°
- ✗ Maximale Abweichung durch die Störung ≤ 0.15: 0.3987
- ✗ Erholzeit nach der Störung ≤ 2.5 s: —

**Der Beispielentwurf**: PID ($K_P$ = 4.3, $K_I$ = 8.2, $K_D$ = 0.4, $N$ = 10). Bewertung:

- ✓ Phasenreserve ≥ 20°: 29.81°
- ✓ Maximale Abweichung durch die Störung ≤ 0.15: 0.09605
- ✓ Erholzeit nach der Störung ≤ 2.5 s: 1.743 s
<!-- END:ext_dist -->

![Der Beispielentwurf für die Störunterdrückung](img/task-dist.de.webp)

<a id="fig-task-dist"></a>**Abbildung 8.20** Die Zeitantwort der Entwurfsaufgabe „Störunterdrückung“ (Übung Nummer 1; die Störung *d* = 0.5 bei *t* = 20 s): grau der P-Regler (*K*<sub>P</sub> = 1) direkt nach Aufgabe einrichten; blau der Beispiel-PID. Nummern: ① mit *K*<sub>P</sub> = 1 bleibt eine Abweichung von 0.40 (kein I-Anteil, der sie zurückbringt), ② mit dem Beispiel beträgt die Abweichung 0.096 (höchstens 0.15 verlangt), ③ die größte Abweichung, ④ die Erholzeit 1.75 s (höchstens 2.5 s verlangt).

#### Regelung mit zwei Freiheitsgraden

- **Aufgabe**: die Störung der vorigen Aufgabe, dazu eine Grenze für das Überschwingen bezüglich der Führungsgröße. **Aufgabe einrichten** schaltet den PID mit zwei Freiheitsgraden mit *b* = *c* = 1 ein.
- **Vorgehen**: Ein für die Störung eingestellter PID schwingt bei der Führungsgröße stark über. Die Sollwertgewichte *b* (Proportionalanteil) und *c* (D-Anteil) ändern nur den Pfad der Führungsgröße *C*<sub>r</sub>(*s*), nicht die Rückführung *C*(*s*); sie senken daher das Überschwingen und lassen das Störverhalten unverändert (Abbildung [8.21](#fig-task-tdof)). Mit *b* = *c* = 1 wird die Aufgabe nicht bestanden.
- **Beispielentwurf**: der PID für die Störung mit dem *b*, das das kleinste Überschwingen ergibt, und *c* = 0.

<!-- BEGIN:ext_tdof -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$P(s)=\dfrac{2}{(3s+1)(0.64s+1)(0.2s+1)}$$

eine sprungförmige Störung *d* = 0.5 am Streckeneingang bei 50 s, der PID-Regler mit zwei Freiheitsgraden aktiv mit *b* = *c* = 1

**Direkt nach Aufgabe einrichten**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Bewertung:

- ✓ Maximale Überschwingweite ≤ 15 %: 0 %
- ✗ Maximale Abweichung durch die Störung ≤ 0.15: 0.3533
- ✗ Erholzeit nach der Störung ≤ 5 s: —

**Der Beispielentwurf**: PID ($K_P$ = 4.2, $K_I$ = 3.4, $K_D$ = 0.92, $N$ = 10, $b$ = 0, $c$ = 0). Bewertung:

- ✓ Maximale Überschwingweite ≤ 15 %: 9.51 %
- ✓ Maximale Abweichung durch die Störung ≤ 0.15: 0.1087
- ✓ Erholzeit nach der Störung ≤ 5 s: 3.683 s
<!-- END:ext_tdof -->

![Die Zeitantwort der Aufgabe mit zwei Freiheitsgraden](img/task-tdof.de.webp)

<a id="fig-task-tdof"></a>**Abbildung 8.21** Die Zeitantwort der Entwurfsaufgabe „Regelung mit zwei Freiheitsgraden“ (Übung Nummer 1): grau der PID mit *b* = *c* = 1; blau der Beispielentwurf (*b* = 0, *c* = 0). Nummern: ① ein Überschwingen von etwa 51 % mit *b* = *c* = 1, ② etwa 10 % mit den Gewichten (höchstens 15 % verlangt), ③ dieselbe Antwort auf die Störung bei *t* = 50 s (die Rückführung ist unverändert).

#### Stabilisierung einer instabilen Strecke

- **Aufgabe**: das physikalische Modell Magnetschwebe oder inverses Pendel mit gegebenen Parametern stabilisieren, mit Grenzen für Überschwingen und Ausregelzeit der Sprungantwort und für die Phasenreserve. **Aufgabe einrichten** setzt das Modell mit diesen Parametern und den PID mit zwei Freiheitsgraden mit *b* = *c* = 1.
- **Vorgehen**: *P*(*s*) = *b*/(*s*<sup>2</sup> − *a*<sup>2</sup>) hat den Pol *a* in der rechten Halbebene, den weder ein P- noch ein PI-Regler stabilisieren kann: Der D-Anteil muss Phase hinzufügen. Die Nullstellen des stabilisierenden PID lassen die Sprungantwort stark überschwingen, und die Gewichte mit zwei Freiheitsgraden senken das. Prüfen Sie beim Einstellen im Pol-Nullstellen-Diagramm, dass alle Pole des geschlossenen Kreises in der linken Halbebene liegen (Abbildung [8.22](#fig-task-unstable)).
- **Beispielentwurf**: PID mit drei Polen des geschlossenen Kreises bei −2*a*, mit den Gewichten *b* und *c* = 0.

<!-- BEGIN:ext_unstable -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

Inverses Pendel auf einem Wagen (Winkel): Wagenmasse $M$ [kg] = 2, Pendelmasse $m$ [kg] = 0.2, Pendellänge $l$ [m] = 0.5

$$P(s)=\dfrac{1}{s^{2} - 21.58}$$

der PID-Regler mit zwei Freiheitsgraden aktiv mit *b* = *c* = 1

**Direkt nach Aufgabe einrichten**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Bewertung:

der geschlossene Kreis ist instabil (alles nicht bestanden)

- ✗ Maximale Überschwingweite ≤ 5 %: 21080 %
- ✗ Ausregelzeit (±2 %) ≤ 0.7 s: Nicht eingeschwungen
- ✗ Phasenreserve ≥ 45°: ∞

**Der Beispielentwurf**: PID ($K_P$ = 280, $K_I$ = 800, $K_D$ = 28, $N$ = 93, $b$ = 0.4, $c$ = 0). Bewertung:

- ✓ Maximale Überschwingweite ≤ 5 %: 0.4061 %
- ✓ Ausregelzeit (±2 %) ≤ 0.7 s: 0.537 s
- ✓ Phasenreserve ≥ 45°: 54.39°
<!-- END:ext_unstable -->

![Der Beispielentwurf für die instabile Strecke](img/task-unstable.de.webp)

<a id="fig-task-unstable"></a>**Abbildung 8.22** Die Zeitantwort der Entwurfsaufgabe „Stabilisierung einer instabilen Strecke“ (Übung Nummer 1; das inverse Pendel, *P*(*s*) = 1/(*s*<sup>2</sup> − 21.58)): grau der Beispiel-PID mit *b* = *c* = 1; blau der Beispielentwurf (*b* = 0.4, *c* = 0). Nummern: ① ein Überschwingen von 30.2 % mit *b* = *c* = 1, ② 0.4 % mit den Gewichten, ③ das maximale Überschwingen (höchstens 5 % verlangt).

#### Sättigung und Anti-Windup

- **Aufgabe**: Der Eingang ist auf \|*u*\| ≤ *u*<sub>max</sub> begrenzt (das 1.2-Fache seines stationären Werts 1/*K*), mit Grenzen für das maximale Überschwingen und die Ausregelzeit. **Aufgabe einrichten** schaltet das Anti-Windup aus.
- **Vorgehen**: Solange der Eingang begrenzt ist, wächst das Integral weiter (Windup), und die Antwort schwingt über und regelt spät aus. Das Anti-Windup der Karte **Stellgrößenbegrenzung** hält die Integration an, solange der Eingang begrenzt ist. Eine kleinere Verstärkung verringert ebenfalls das Überschwingen, macht die Antwort aber langsamer. Das Diagramm der Stellgröße *u* zeigt, wie lange sie begrenzt ist (Abbildung [8.23](#fig-task-sat)).
- **Beispielentwurf**: PI nach der IMC-Regel mit Anti-Windup; derselbe PI besteht ohne es nicht.

<!-- BEGIN:ext_sat -->
**Beispiel** (Übungsnummer 1)

**Aufgabe**

$$P(s)=\dfrac{1}{(2s+1)(0.45s+1)(0.14s+1)}$$

die Stellgröße begrenzt auf \|*u*\| ≤ 1.2, Anti-Windup aus

**Direkt nach Aufgabe einrichten**: PI ($K_P$ = 1, $K_I$ = 0). Bewertung:

- ✓ Maximale Überschwingweite ≤ 5 %: 0 %
- ✗ Ausregelzeit (±2 %) ≤ 15 s: Nicht eingeschwungen

**Der Beispielentwurf**: PI ($K_P$ = 4.2, $K_I$ = 1.3, Anti-Windup (bedingte Integration)). Bewertung:

- ✓ Maximale Überschwingweite ≤ 5 %: 0 %
- ✓ Ausregelzeit (±2 %) ≤ 15 s: 10.92 s
<!-- END:ext_sat -->

![Der Beispielentwurf mit Anti-Windup](img/task-sat.de.webp)

<a id="fig-task-sat"></a>**Abbildung 8.23** Die Zeitantwort der Entwurfsaufgabe „Sättigung und Anti-Windup“ (Übung Nummer 1; \|*u*\| ≤ 1.2): grau der Beispiel-PI ohne Anti-Windup; blau mit. Nummern: ① ohne Anti-Windup ein Überschwingen von 17.3 % (höchstens 5 % verlangt), ② der Eingang bleibt an seiner Grenze 1.2, ③ die Ausregelzeit 10.9 s (höchstens 15 s verlangt; 15.9 s ohne).

## 9. Speichern und teilen

### 9.1 Ein Szenario speichern

Die Karte **Datei › Speichern und laden** speichert alle Einstellungen als **Szenario** mit einem Namen und einer Aufgabe oder Notiz (wird beim Laden angezeigt). Auch die Anordnung kann gespeichert werden, und Sie wählen, ob sie beim Laden übernommen wird. Tabelle [9.1](#tab-buttons-saving-loading) listet die Schaltflächen.

| Schaltfläche | Funktion |
|---|---|
| In diesem Browser speichern | speichert in diesem Browser; Laden oder Löschen über die Liste darunter |
| In Datei speichern / Aus Datei laden | eine .json-Datei zum Aufbewahren oder Verteilen (eine Datei mit mehreren Szenarien kann ebenfalls geladen werden) |
| Als Text kopieren / Aus Text laden | Text zum Einfügen in eine Nachricht oder ein Dokument und zurück |
| Link kopieren | ein Link, der die Seite mit dem Szenario öffnet (wenn die Seite direkt bereitgestellt wird) |

<a id="tab-buttons-saving-loading"></a>**Tabelle 9.1** Die Schaltflächen zum Speichern und Laden

![Die Karte zum Speichern und Laden](img/scen-card.de.webp)

<a id="fig-scen-card"></a>**Abbildung 9.1** Die Karte „Speichern und laden“. Geben Sie oben einen Namen und eine Aufgabe oder Notiz ein, um zu speichern; laden Sie unten ein Übungsszenario aus **Beispiele**. Nummern: ① Name, ② In diesem Browser speichern, ③ Link kopieren, ④ In Datei speichern, ⑤ Listen der gespeicherten Szenarien und der Beispiele.


Die Liste **Beispiele** enthält Szenarien zum Üben (Kapitel [10](#10-die-übungen-ausprobieren)). Beim Laden wird ihre Aufgabe über den Diagrammen angezeigt.

### 9.2 Im Unterricht verteilen

- **Link**: Drücken Sie nach dem Einrichten der Aufgabe **Link kopieren** und teilen Sie ihn über die Lernplattform oder eine Nachricht. Der Link öffnet dieselben Einstellungen mit Aufgabe und Notiz. Die Einstellungen stehen in der Adresse nach `#`, das nicht an den Server gesendet wird.
- **Datei**: Speichern Sie mehrere Szenarien in einer .json-Datei zum Verteilen; Studierende laden sie mit **Aus Datei laden**.
- **Text**: Fügen Sie eine kurze Einstellung mit **Als Text kopieren** in ein Dokument ein; Studierende nutzen sie mit **Aus Text laden**.
- **Nummer der Übung**: Übungen und Entwurfsaufgaben sind durch ihre Nummer festgelegt, sodass „Übungen zur Selbstkontrolle, Routh-Schema, Nummer 12“ allen dieselbe Aufgabe gibt.

## 10. Die Übungen ausprobieren

Der Simulator enthält vier Übungsszenarien. Drücken Sie **Laden** in der Liste **Beispiele** von **Datei › Speichern und laden**; die Aufgabe erscheint über den Diagrammen. Die Zahlen unten sind das, was der Simulator für die beschriebenen Einstellungen anzeigt (gerundet). Die Szenarien der Abschnitte [10.5](#105-übung-5-eine-nichtminimalphasige-strecke-und-die-grenze-der-schnelligkeit) bis [10.9](#109-übung-9-füllstandsregelung-zweier-wasserbehälter) sind nicht in der Liste; geben Sie ihre Einstellungen von Hand ein. Die Abschnitte [10.6](#106-übung-6-winkelregelung-eines-gleichstrommotors) bis [10.9](#109-übung-9-füllstandsregelung-zweier-wasserbehälter) verwenden die physikalischen Modelle (Abschnitt [4.1](#41-regelstrecke-ps)) als Strecke, um zu sehen, wie die physikalischen Parameter auf die Antwort und den Entwurf wirken.

Wählen Sie vor dem Beginn **Vorgaben in den Diagrammen anzeigen** unter **Analyse & Entwurf › Entwurfsvorgaben** und fügen Sie die benötigten Diagramme über **Diagramme** hinzu. Um mit der Antwort vor einer Änderung zu vergleichen, drücken Sie zuerst **Datei › Vergleichen und zurücksetzen › Aktuelle Antwort festhalten**.

### 10.1 Übung 1: PID-Regelung einer Strecke dritter Ordnung

Strecke 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Vorgaben: Überschwingen höchstens 12 %, Ausregelzeit höchstens 10 s, Phasenreserve mindestens 45° (und Amplitudenreserve mindestens 6 dB).

**Regler und Struktur des Systems**: ein PID-Regler mit einem Filter erster Ordnung mit Koeffizient *N* am D-Anteil (*N* = 20, Standard):

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s^2+(K_PN+K_I)s+K_IN}{s(s+N)}
$$

Mit den ersten Einstellungen ist *C*(*s*) = 1 + 0.3/*s* + 10*s*/(*s* + 20) = (11*s*<sup>2</sup> + 20.3*s* + 6)/(*s*(*s* + 20)). Das System ist ein Regelkreis mit einem Freiheitsgrad (Abbildung [10.1](#fig-diag-ex1)).

![Das Blockschaltbild von Übung 1](img/diag-ex1.de.webp)

<a id="fig-diag-ex1"></a>**Abbildung 10.1** Das Blockschaltbild von Übung 1 (Feld **Blockschaltbild**). Die Regelabweichung *e* = *r* − *y* geht in *C*(*s*), dessen Ausgang *u* die Strecke *P*(*s*) ansteuert.

1. Fügen Sie das **Bode-Diagramm** hinzu. Zunächst ist das Überschwingen 0 % und die Phasenreserve etwa 88°, aber die Ausregelzeit etwa 15 s (✗): stabil, aber langsam. Abbildung [10.2](#fig-ex1-bode) zeigt das Bode-Diagramm und die Reserven.

![Eine Abbildung von Übung 1](img/ex1-bode.de.webp)

<a id="fig-ex1-bode"></a>**Abbildung 10.2** Das Bode-Diagramm von *L*(*j*ω) mit der ersten Einstellung (*K*<sub>I</sub> = 0.3) und der Reiter **Stabilitätsreserven**. Nummern: ① Durchtrittsfrequenz ω<sub>gc</sub> ≈ 0.36 rad/s (Betrag 0 dB), ② die Phase dort, etwa −92° (Phasenreserve etwa 88° = 180° − 92°), ③ Phasenschnittfrequenz ω<sub>pc</sub> ≈ 4.9 rad/s (Phase −180°), ④ der Betrag dort, etwa −33 dB (Amplitudenreserve etwa 33 dB), ⑤ Liste der Reserven.

2. Erhöhen Sie *K*<sub>I</sub> von 0.3 auf 0.4. Die Ausregelzeit wird etwa 8.4 s, und alle Vorgaben sind ✓ (Phasenreserve etwa 76°, Abbildung [10.3](#fig-ex1-time)).

![Zeitantwort von Übung 1](../../src/help-img/ex1-time.de.webp)

<a id="fig-ex1-time"></a>**Abbildung 10.3** *K*<sub>I</sub> = 0.4 (blau) gegenüber der ersten Einstellung *K*<sub>I</sub> = 0.3 (grau, festgehalten). Die rote gestrichelte Linie ist die Grenze des Überschwingens, die grünen gepunkteten Linien das Toleranzband. Die Kennwerte unter dem Diagramm erhalten ✓.

3. Vergleichen Sie mit den Einstellregeln (**Analyse & Entwurf › Automatische Einstellung (Einstellregeln)**, Reglertyp PID, **Auf den Regler anwenden**). Tabelle [10.1](#tab-exercise-1-tuning-rules) zeigt die Ergebnisse.

| Regel | Überschwingen | Ausregelzeit | Phasenreserve |
|---|---|---|---|
| Ziegler–Nichols (Sprungantwort) | etwa 55 % | etwa 13 s | etwa 21° |
| CHR (Führung, 0 % Überschwingen) | etwa 11 % | etwa 7.3 s | etwa 52° |
| IMC | etwa 15 % | etwa 11 s | etwa 48° |

<a id="tab-exercise-1-tuning-rules"></a>**Tabelle 10.1** Übung 1: Einstellregeln für PID im Vergleich

Nur CHR (Führung, 0 % Überschwingen) erfüllt alle Vorgaben (sein Überschwingen von etwa 11 % liegt innerhalb der Grenze von 12 %). Ziegler–Nichols zielt auf eine schnelle Antwort mit einem Abklingverhältnis von einem Viertel, daher ist sein Überschwingen groß und seine Phasenreserve klein.

### 10.2 Übung 2: PI-Regelung einer Strecke mit Totzeit

Strecke *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Vorgaben: Phasenreserve mindestens 60°, Amplitudenreserve mindestens 6 dB, maximale Empfindlichkeit Ms höchstens 1.6.

**Regler und Struktur des Systems**: ein PI-Regler:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_Ps+K_I}{s}
$$

Mit den ersten Einstellungen ist *C*(*s*) = (0.5*s* + 0.2)/*s*, mit der in Schritt 2 gewählten Einstellung (0.7*s* + 0.4)/*s*. Die Strecke hat eine Totzeit: *P*(*s*) = e<sup>−*s*</sup>/(2*s* + 1) (Abbildung [10.4](#fig-diag-ex2)).

![Das Blockschaltbild von Übung 2](img/diag-ex2.de.webp)

<a id="fig-diag-ex2"></a>**Abbildung 10.4** Das Blockschaltbild von Übung 2: dieselbe Struktur wie Übung 1, mit einer Totzeit in *P*(*s*).

1. Fügen Sie das **Bode-Diagramm** und das **Nyquist-Diagramm** (mit dem 1/Ms-Kreis) hinzu. Die Reserven sind groß (Phasenreserve etwa 83°, Ms etwa 1.22), aber die Antwort ist langsam (Ausregelzeit etwa 19 s).
2. Setzen Sie *K*<sub>P</sub> = 0.7, aktivieren Sie dann **Analyse & Entwurf › Parametervariation**, wählen Sie *K*<sub>I</sub> und geben Sie die Werte `0.2, 0.3, 0.4, 0.5, 0.6` ein. Für jeden Wert wird eine Linie in eigener Farbe überlagert, und die Tabelle der Variation vergleicht sie (Abbildung [10.6](#fig-ex2-table)). Abbildung [10.5](#fig-ex2-time) vergleicht die Zeitantwort mit *K*<sub>I</sub> = 0.4 und der ersten Einstellung.

![Eine Abbildung von Übung 2](img/ex2-time.de.webp)

<a id="fig-ex2-time"></a>**Abbildung 10.5** *K*<sub>P</sub> = 0.7, *K*<sub>I</sub> = 0.4 (blau) gegenüber der ersten Einstellung *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2 (grau, festgehalten). Nummern: ① die langsame Antwort der ersten Einstellung (Ausregelzeit etwa 19 s), ② die schnellere Antwort (Überschwingen etwa 2.5 %), ③ Ausregelzeit (etwa 8.8 s).


![Die Tabelle der Variation](../../src/help-img/ex2-table.de.webp)

<a id="fig-ex2-table"></a>**Abbildung 10.6** Die Tabelle der Variation (*K*<sub>P</sub> = 0.7). PM ist die Phasenreserve, GM die Amplitudenreserve; die letzte Spalte sagt, ob alle Vorgaben erfüllt sind.

Mit *K*<sub>I</sub> = 0.4 ist die Ausregelzeit etwa 8.8 s, die Phasenreserve etwa 64° und Ms 1.41. Ab 0.5 fällt die Phasenreserve unter 60° (etwa 55°), und bei 0.6 übersteigt auch Ms 1.6 (1.70). 0.2 erfüllt alle Vorgaben, ist aber langsam (etwa 22 s). Je größer *K*<sub>I</sub>, desto näher kommt die Nyquist-Kurve an −1 (Abbildung [10.7](#fig-ex2-nyq)). Klicken Sie auf die Zeile von 0.4, um sie zu übernehmen: die schnellste Einstellung, die alle Vorgaben erfüllt.

![Das variierte Nyquist-Diagramm](../../src/help-img/ex2-nyq.de.webp)

<a id="fig-ex2-nyq"></a>**Abbildung 10.7** Das Nyquist-Diagramm nahe −1 (mit dem Mausrad vergrößert). Der violette Kreis hat den Radius 1/Ms der aktuellen Einstellung, der grüne gepunktete Kreis den der Vorgabe Ms = 1.6.

3. Zum Vergleich: Unter den PI-Einstellregeln ergibt Ziegler–Nichols (Sprungantwort) Ms etwa 2.3 und eine Amplitudenreserve von etwa 5.7 dB (✗), CHR (Führung, 0 % Überschwingen) erfüllt alles, ist aber langsamer (etwa 12 s), und IMC ergibt Ms etwa 2.0 (✗).

### 10.3 Übung 3: Sollwertgewichtung (PID mit zwei Freiheitsgraden)

Strecke *e*<sup>−0.5*s*</sup>/(*s*+1), ein PID mit zwei Freiheitsgraden, auf Störunterdrückung eingestellt (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), Gewichte *b* = *c* = 1 und eine Störung *d* = 0.5 ab *t* = 15 s. Vorgabe: Überschwingen höchstens 10 %.

**Regler und Struktur des Systems**: ein PID-Regler mit zwei Freiheitsgraden, mit den Gewichten *b* und *c* auf der Führungsgröße im P- und D-Anteil:

$$
u=K_P(br-y)+\frac{K_I}{s}(r-y)+\frac{K_DNs}{s+N}(cr-y)
$$

Er zerfällt in den Pfad der Führungsgröße *C*<sub>r</sub>(*s*) und den Rückführpfad *C*(*s*): *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*), mit

$$
C_r(s)=bK_P+\frac{K_I}{s}+c\,\frac{K_DNs}{s+N},\qquad C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}
$$

Mit *b* = *c* = 1 gilt *C*<sub>r</sub> = *C*: der übliche PID. Mit *b* = 0.7 und *c* = 0 (Schritt 2) ist *C*<sub>r</sub>(*s*) = 1.33 + 1.583/*s*, während sich *C*(*s*) = 1.9 + 1.583/*s* + 7.98*s*/(*s* + 20) nicht ändert. Die Störung *d* wirkt am Eingang der Strecke (Abbildung [10.8](#fig-diag-ex3)). Die Stabilitätsreserven und das Störverhalten hängen nur vom Rückführpfad *C*(*s*) ab, daher ändern die Gewichte sie nicht (Schritte 3 und 4).

![Das Blockschaltbild von Übung 3](img/diag-ex3.de.webp)

<a id="fig-diag-ex3"></a>**Abbildung 10.8** Das Blockschaltbild von Übung 3: Die Führungsgröße läuft über *C*<sub>r</sub>(*s*) und der Ausgang über *C*(*s*), bevor sie addiert werden, und die Störung *d* wirkt am Eingang von *P*(*s*).

1. Die Sprungantwort schwingt um etwa 19 % über (✗, graue Linie in Abbildung [10.9](#fig-ex3-time)). Nach *t* = 15 s verursacht die Störung eine größte Abweichung von etwa 0.21 mit einer Erholzeit von etwa 3.2 s.
2. Setzen Sie unter **Systemaufbau › Regler C(s)** *b* = 0.7 und *c* = 0. Das Überschwingen sinkt auf etwa 0.3 % (✓, blaue Linie in Abbildung [10.9](#fig-ex3-time)). Mit *b* = 0.5 ist es fast 0 %, aber die Antwort wird langsamer (Ausregelzeit etwa 2.4 s → etwa 3.6 s).
3. Betrachten Sie das Störverhalten nach *t* = 15 s: größte Abweichung, Erholzeit und Stabilitätsreserven ändern sich nicht. Die Gewichte wirken nur auf den Pfad der Führungsgröße (*C*<sub>r</sub>), nicht auf die Rückführung. Auch im Bode-Diagramm ändert sich *G*<sub>yr</sub>, *G*<sub>yd</sub> aber nicht.

![Zeitantwort von Übung 3](../../src/help-img/ex3-time.de.webp)

<a id="fig-ex3-time"></a>**Abbildung 10.9** *b* = 0.7, *c* = 0 (blau) gegenüber *b* = *c* = 1 (grau, festgehalten). Das Überschwingen bei der Führungsgröße ist verschwunden, und die beiden Antworten auf die Störung nach *t* = 15 s fallen zusammen.

4. Keine Wahl von *b* und *c* bringt die Amplitudenreserve (etwa 4.9 dB) auf 6 dB: Sie wird von den Parametern der Rückführung bestimmt.

### 10.4 Übung 4: eine instabile Strecke stabilisieren

Strecke 1/(*s*−1), P-Regler (*K*<sub>P</sub> = 0.5). Vorgabe: Dämpfung ζ mindestens 0.5.

**Regler und Struktur des Systems**: zuerst ein P-Regler *C*(*s*) = *K*<sub>P</sub> = 0.5, in Schritt 3 ein PI-Regler:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

Mit *K*<sub>P</sub> = 3 und *K*<sub>I</sub> = 2 ist *C*(*s*) = (3*s* + 2)/*s*. Der PI-Regler hat einen Pol im Ursprung und die Nullstelle −*K*<sub>I</sub>/*K*<sub>P</sub> (die Ursache des Überschwingens in Schritt 4). Die Struktur ist die von Übung 1 (Abbildung [10.10](#fig-diag-ex4)).

![Das Blockschaltbild von Übung 4](img/diag-ex4.de.webp)

<a id="fig-diag-ex4"></a>**Abbildung 10.10** Das Blockschaltbild von Übung 4 mit der instabilen Strecke *P*(*s*) = 1/(*s* − 1).

1. Der Ausgang wächst unbegrenzt: Der geschlossene Kreis ist instabil. Fügen Sie das **Pol-Nullstellen-Diagramm** hinzu: Der Pol des geschlossenen Kreises liegt in der rechten Halbebene (Abbildung [10.11](#fig-ex4-pz)), und der Hinweis gibt den stabilen Bereich des Verstärkungsfaktors an, *k* > 2, also *K*<sub>P</sub> > 1.

![Pol-Nullstellen-Diagramm von Übung 4](../../src/help-img/ex4-pz.de.webp)

<a id="fig-ex4-pz"></a>**Abbildung 10.11** P-Regler (*K*<sub>P</sub> = 0.5): Der Pol des geschlossenen Kreises (●) bei +0.5 liegt in der rechten Halbebene (schattiert). Der Reiter **Verstärkungsbereiche** zeigt den stabilen Bereich *k* > 2.

2. Klicken Sie auf einen Punkt der Wurzelortskurve links vom Ursprung oder setzen Sie *K*<sub>P</sub> = 2: Der Kreis ist stabil, aber der Ausgang stellt sich auf 2 ein, nicht auf 1; mit *K*<sub>P</sub> = 5 auf 1.25. Beim P-Regler ist der Endwert *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), niemals 1. Abbildung [10.12](#fig-ex4-time-p) zeigt die Antworten mit *K*<sub>P</sub> = 2 und 5.

![Eine Abbildung von Übung 4](img/ex4-time-p.de.webp)

<a id="fig-ex4-time-p"></a>**Abbildung 10.12** P-Regler mit *K*<sub>P</sub> = 2 (blau) und *K*<sub>P</sub> = 5 (grau, festgehalten). Nummern: ① Endwert 2 mit *K*<sub>P</sub> = 2, ② Endwert 1.25 mit *K*<sub>P</sub> = 5, ③ die Führungsgröße 1. Der Endwert *K*<sub>P</sub>/(*K*<sub>P</sub> − 1) erreicht nie 1.

3. Wechseln Sie zum **PI-Regler** mit *K*<sub>P</sub> = 3 und *K*<sub>I</sub> = 2. Die Pole des geschlossenen Kreises sind −1 ± *j* (ζ ≈ 0.71, ✓), die bleibende Regelabweichung ist 0 und die Ausregelzeit etwa 3.3 s (Abbildung [10.13](#fig-ex4-time)).

![Zeitantwort von Übung 4 mit PI-Regler](../../src/help-img/ex4-time.de.webp)

<a id="fig-ex4-time"></a>**Abbildung 10.13** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2): Der Ausgang stellt sich auf 1 ein. Das große Überschwingen kommt von der Nullstelle des Reglers (nächster Schritt).

4. Versuchen Sie auch *K*<sub>I</sub> = 1: Die Pole treffen sich bei −1 (ζ = 1), dennoch bleibt das Überschwingen bei etwa 45 %. Es kommt nicht von den Polen, sondern von der Reglernullstelle −*K*<sub>I</sub>/*K*<sub>P</sub>. Abbildung [10.14](#fig-ex4-time-ki) legt es über die Antwort mit *K*<sub>I</sub> = 2.

![Eine Abbildung von Übung 4](img/ex4-time-ki.de.webp)

<a id="fig-ex4-time-ki"></a>**Abbildung 10.14** PI-Regler (*K*<sub>P</sub> = 3) mit *K*<sub>I</sub> = 1 (blau) und *K*<sub>I</sub> = 2 (grau, festgehalten). Nummern: ① Überschwingen mit *K*<sub>I</sub> = 2, ② Überschwingen mit *K*<sub>I</sub> = 1 (etwa gleich hoch, obwohl die Pole bei −1 mit ζ = 1 zusammenfallen), ③ Überschwingen (etwa 45 %).


### 10.5 Übung 5: eine nichtminimalphasige Strecke und die Grenze der Schnelligkeit

Strecke **Physikalische Modelle › Nichtminimalphasig (inverses Verhalten)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (Standardwerte *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), PI-Regler. Dies zeigt, wie die Nullstelle *s* = 1/τ in der rechten Halbebene begrenzt, wie schnell der Kreis gemacht werden kann.

![Die Abbildung des physikalischen Modells](img/model-nmp.de.webp)

<a id="fig-model-nmp"></a>**Abbildung 10.15** Die Abbildung des physikalischen Modells „Nichtminimalphasig (inverses Verhalten)“: Nach einem Sprung des Eingangs *u* bewegt sich der Ausgang *y* zuerst in die falsche Richtung und strebt dann seinem Endwert zu.

**Herleitung der Übertragungsfunktion**: In diesem Modell wirkt der Eingang über zwei Pfade mit entgegengesetzten Vorzeichen auf den Ausgang. Ein kleiner, schneller negativer Effekt (Verstärkung *K*<sub>b</sub>, Zeitkonstante *T*<sub>2</sub>) wird von einem großen, langsamen positiven (Verstärkung *K*<sub>a</sub>, Zeitkonstante *T*<sub>1</sub>) abgezogen:

$$
P(s)=\frac{K_a}{T_1s+1}-\frac{K_b}{T_2s+1}=\frac{(K_aT_2-K_bT_1)s+(K_a-K_b)}{(T_1s+1)(T_2s+1)}
$$

Mit *K*<sub>a</sub> − *K*<sub>b</sub> = *K* (der Endwert) und *K*<sub>a</sub>*T*<sub>2</sub> − *K*<sub>b</sub>*T*<sub>1</sub> = −*K*τ folgen *K*<sub>a</sub> = *K*(*T*<sub>1</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) und *K*<sub>b</sub> = *K*(*T*<sub>2</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) und die Form

$$
P(s)=\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

Ihre Nullstelle *s* = 1/τ liegt in der rechten Halbebene. Nach dem Anfangswertsatz beginnt die Sprungantwort mit der Steigung lim<sub>*s*→∞</sub> *sP*(*s*) = −*K*τ/(*T*<sub>1</sub>*T*<sub>2</sub>) < 0: Der Ausgang bewegt sich zuerst in die falsche Richtung.

**Regler und Struktur des Systems**: ein PI-Regler, so geschrieben, dass die Nullstelle −*K*<sub>I</sub>/*K*<sub>P</sub> sichtbar wird:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

$$
L(s)=C(s)P(s)=\frac{K_P(s+K_I/K_P)}{s}\cdot\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

In Schritt 1 ist *C*(*s*) = (0.5*s* + 0.3)/*s*. Schritt 3 behält das Verhältnis *K*<sub>I</sub>/*K*<sub>P</sub> = 0.5 bei, sodass die Nullstelle bei −0.5 bleibt und sich nur die Verstärkung *K*<sub>P</sub> ändert. Die Struktur ist die von Übung 1 (Abbildung [10.16](#fig-diag-ex5)).

![Das Blockschaltbild von Übung 5](img/diag-ex5.de.webp)

<a id="fig-diag-ex5"></a>**Abbildung 10.16** Das Blockschaltbild von Übung 5 mit einer Nullstelle in der rechten Halbebene in *P*(*s*).

1. Wählen Sie die Strecke, dann den **PI-Regler** mit *K*<sub>P</sub> = 0.5 und *K*<sub>I</sub> = 0.3. Die Sprungantwort bewegt sich zuerst in die falsche Richtung (bis etwa −0.13), bevor sie auf 1 zuläuft. Die Phasenreserve beträgt etwa 61° und die Ausregelzeit etwa 11.7 s.
2. Fügen Sie das **Bode-Diagramm** hinzu und wählen Sie **Offener Kreis L(s)** im Reiter **Verstärkung und Phase** darunter. Beim Durchtritt ω<sub>gc</sub> ≈ 0.30 rad/s beträgt die zusätzliche Nacheilung der Nullstelle in der rechten Halbebene etwa 33° (2·arctan(0.30·τ) ≈ 33°). Abbildung [10.17](#fig-ex5-gainphase) zeigt den Reiter.

![Eine Abbildung von Übung 5](img/ex5-gainphase.de.webp)

<a id="fig-ex5-gainphase"></a>**Abbildung 10.17** Der Reiter **Verstärkung und Phase** (offener Kreis *L*(*s*)) für den PI-Regler (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3) an der nichtminimalphasigen Strecke. Nummern: ① Wahl des Systems, ② Phase von *L* bei ω<sub>gc</sub> ≈ 0.30 rad/s (etwa −119°, Phasenreserve etwa 61°), ③ Phase des minimalphasigen Systems mit gleichem Betrag (etwa −86°), ④ Erklärung der zusätzlichen Nacheilung (etwa 33°).

3. Um den Kreis schneller zu machen, erhöhen Sie die Parameter bei gleichem Verhältnis *K*<sub>I</sub>/*K*<sub>P</sub> (Tabelle [10.2](#tab-exercise-5-extra-lag)). Je höher ω<sub>gc</sub>, desto größer die zusätzliche Nacheilung, und die Phasenreserve fällt rasch. Mit *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 ist der Kreis an der Stabilitätsgrenze (zusätzliche Nacheilung 109.5° bei ω<sub>gc</sub> = 1.414 rad/s). Abbildung [10.18](#fig-ex5-time) vergleicht die Antwort mit *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 und der ersten Einstellung.

![Eine Abbildung von Übung 5](img/ex5-time.de.webp)

<a id="fig-ex5-time"></a>**Abbildung 10.18** *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 (blau) gegenüber der ersten Einstellung *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3 (grau, festgehalten). Nummern: ① inverses Verhalten der ersten Einstellung (tiefster Punkt etwa −0.13), ② inverses Verhalten mit den höheren Parametern (etwa −0.48), ③ Überschwingen (etwa 77 %). Je stärker der Kreis angetrieben wird, desto größer sind sowohl die Fehlbewegung als auch das Überschwingen.


| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Zusätzliche Nacheilung | Phasenreserve | Überschwingen | Tiefster Punkt des inversen Verhaltens |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | etwa 33° | etwa 61° | etwa 3.6 % | etwa −0.13 |
| 1, 0.5 | 0.55 | etwa 58° | etwa 46° | etwa 21 % | etwa −0.28 |
| 1.5, 0.75 | 0.93 | etwa 86° | etwa 22° | etwa 77 % | etwa −0.48 |
| 2, 1 | 1.41 | etwa 110° | 0° | (Dauerschwingung) | etwa −0.81 |

<a id="tab-exercise-5-extra-lag"></a>**Tabelle 10.2** Übung 5: zusätzliche Nacheilung und Phasenreserve bei steigenden Parametern (τ = 1 s)

4. Setzen Sie zum Vergleich τ auf 0 (keine Nullstelle in der rechten Halbebene). Mit *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5 beträgt die Phasenreserve etwa 76°, und selbst mit *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 etwa 66°, bei einer Ausregelzeit von nur noch etwa 4.2 s. Der Reiter **Verstärkung und Phase** meldet nun, dass der Kreis minimalphasig ist.
5. Kurz: Bei gleichem Betrag verzögert eine Nullstelle in der rechten Halbebene nur die Phase. Als Faustregel muss ω<sub>gc</sub> deutlich unter 1/τ bleiben (Abschnitt [11.8](#118-minimalphasige-systeme-und-die-betrag-phase-beziehung-von-bode)).

### 10.6 Übung 6: Winkelregelung eines Gleichstrommotors

Strecke **Physikalische Modelle › Gleichstrommotor (Winkel)** (Standardwerte *J* = 0.1 kg·m², *b* = 0.05 N·m·s/rad, *K*<sub>m</sub> = 0.5 N·m/A, *R*<sub>a</sub> = 2 Ω, *L*<sub>a</sub> = 0.1 H). Der Eingang ist die Ankerspannung *u* [V], der Ausgang der Winkel θ [rad]. Die Übertragungsfunktion ist $P(s)=K_m/(s\{(Js+b)(L_as+R_a)+K_m^2\})=0.5/(s(0.01s^2+0.205s+0.35))$ mit Polen bei 0, −1.88 und −18.6: Mit ihrem Pol im Ursprung ist die Strecke vom Typ 1. Vorgaben: Überschwingen höchstens 10 %, Ausregelzeit höchstens 2 s (setzen Sie die Ausregelzeit unter **Analyse & Entwurf › Entwurfsvorgaben** auf 2 s). Die Simulationsdauer beträgt 10 s.

![Die Abbildung des physikalischen Modells](img/model-motorA.de.webp)

<a id="fig-model-motorA"></a>**Abbildung 10.19** Die Abbildung des physikalischen Modells „Gleichstrommotor (Winkel)“: Der Ankerkreis (Spannung *u*, Widerstand *R*<sub>a</sub>, Induktivität *L*<sub>a</sub>, Strom *i*) treibt den Motor (Motorkonstante *K*<sub>m</sub>), und der Winkel θ des Rotors mit Trägheitsmoment *J* und viskoser Reibung *b* ist der Ausgang *y*.

**Herleitung der Übertragungsfunktion**: Im Ankerkreis ist die Spannung *u* gleich den Spannungsabfällen an Widerstand und Induktivität plus der Gegenspannung *K*<sub>m</sub>ω (Maschenregel). Am Rotor hält das Motormoment *K*<sub>m</sub>*i* der Trägheit und der viskosen Reibung das Gleichgewicht (in SI-Einheiten ist die Spannungskonstante gleich der Drehmomentkonstante). Der Winkel θ ist das Integral der Drehzahl ω:

$$
L_a\frac{di}{dt}+R_ai=u-K_m\omega,\qquad J\frac{d\omega}{dt}+b\omega=K_mi,\qquad \frac{d\theta}{dt}=\omega
$$

Die Laplace-Transformation mit Anfangswerten null ergibt (*L*<sub>a</sub>*s* + *R*<sub>a</sub>)*I*(*s*) = *U*(*s*) − *K*<sub>m</sub>Ω(*s*) und (*Js* + *b*)Ω(*s*) = *K*<sub>m</sub>*I*(*s*). Setzt man *I*(*s*) = (*Js* + *b*)Ω(*s*)/*K*<sub>m</sub> aus der zweiten in die erste ein, fällt *I* heraus, und mit Θ(*s*) = Ω(*s*)/*s* gilt:

$$
P(s)=\frac{\Theta(s)}{U(s)}=\frac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}
$$

Mit den Standardwerten ist (0.1*s* + 0.05)(0.1*s* + 2) + 0.25 = 0.01*s*<sup>2</sup> + 0.205*s* + 0.35, und die Pole sind 0, −1.88 und −18.6. Der Pol −18.6 gehört vor allem zur elektrischen Zeitkonstante *L*<sub>a</sub>/*R*<sub>a</sub> = 0.05 s, −1.88 zur mechanischen (einschließlich der Bremsung durch die Gegenspannung). Der Term *K*<sub>m</sub><sup>2</sup> im Nenner ist diese elektrische Bremsung: Die Gegenspannung wirkt der Drehung entgegen.

**Regler und Struktur des Systems**: P-Regler *C*(*s*) = *K*<sub>P</sub> in den Schritten 1 und 2, PD-Regler in Schritt 3:

$$
C(s)=K_P+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s+K_PN}{s+N}
$$

Mit *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2 und *N* = 20 ist *C*(*s*) = (45*s* + 100)/(*s* + 20). Der PI-D von Schritt 4 wendet den D-Anteil nur auf den Ausgang *y* an: Der Pfad der Führungsgröße ist *C*<sub>r</sub>(*s*) = *K*<sub>P</sub>, der Rückführpfad das obige *C*(*s*), *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*) (Abbildung [10.20](#fig-diag-ex6)). Mit demselben *C*(*s*) sind der offene Kreis *L* = *CP* und die Stabilitätsreserven die des PD, und nur die Übertragungsfunktion von der Führungsgröße zu *y*, *C*<sub>r</sub>*P*/(1 + *CP*), ändert sich. Der Sprung der Führungsgröße wird nicht differenziert, also gibt es keinen D-Stoß.

![Das Blockschaltbild von Übung 6](img/diag-ex6.de.webp)

<a id="fig-diag-ex6"></a>**Abbildung 10.20** Das Blockschaltbild von Übung 6 (PI-D): Die Führungsgröße läuft über *C*<sub>r</sub>(*s*) = *K*<sub>P</sub>, der Ausgang über den PD *C*(*s*).

1. Wählen Sie die Strecke, dann den **P-Regler** mit *K*<sub>P</sub> = 1. Das Überschwingen beträgt etwa 14 % und die Ausregelzeit etwa 4.7 s, beide ✗. Die bleibende Regelabweichung ist jedoch 0: Die Strecke integriert (der Winkel ist das Integral der Drehzahl), sodass selbst ein P-Regler einer sprungförmigen Führungsgröße ohne Abweichung folgt. Die Phasenreserve beträgt etwa 54°, die Amplitudenreserve etwa 23 dB.
2. Erhöhen Sie *K*<sub>P</sub> auf 5. Die Anstiegszeit sinkt von etwa 1.0 s auf etwa 0.33 s, aber das Überschwingen wird etwa 60 % und die Phasenreserve etwa 19°. Aus der Amplitudenreserve von etwa 23 dB (etwa das 14-Fache) liegt die Stabilitätsgrenze bei *K*<sub>P</sub> ≈ 14.3 (das Routh–Hurwitz-Kriterium ergibt 0.205 × 0.35/(0.01 × 0.5) = 14.35). Abbildung [10.21](#fig-ex6-time-p) vergleicht mit *K*<sub>P</sub> = 1.

![Eine Abbildung von Übung 6](img/ex6-time-p.de.webp)

<a id="fig-ex6-time-p"></a>**Abbildung 10.21** P-Regler am Gleichstrommotor (Winkel), *K*<sub>P</sub> = 5 (blau) und *K*<sub>P</sub> = 1 (grau, festgehalten). Nummern: ① Überschwingen mit *K*<sub>P</sub> = 5 (etwa 60 %), ② Überschwingen mit *K*<sub>P</sub> = 1 (etwa 14 %), ③ Überschwingen. Beide enden bei 1, ohne bleibende Regelabweichung.

3. Wählen Sie den **PD-Regler** mit *K*<sub>P</sub> = 5 und *K*<sub>D</sub> = 2 (Filterkoeffizient des D-Anteils *N* = 20). Die Phasenreserve ist wieder etwa 54° und die Ausregelzeit etwa 0.77 s, aber das Überschwingen beträgt etwa 15 % (✗), und der Eingang erreicht Spitzen von etwa 45 V: Die Ableitung der sprungförmigen Führungsgröße lässt die Spannung bei *t* = 0 springen (D-Stoß). Drücken Sie nun **Datei › Vergleichen und zurücksetzen › Aktuelle Antwort festhalten**.
4. Wählen Sie unter **Systemaufbau › Regler C(s)** **PI-D (D-Anteil nur auf den Ausgang y)**. Das Überschwingen ist 0 % und die Ausregelzeit etwa 1.75 s, sodass alle Vorgaben erfüllt sind, und der größte Eingang sinkt auf 5 V (*K*<sub>P</sub> × Führungsgröße) (Abbildung [10.22](#fig-ex6-motor); mit einer Simulationsdauer von 5 s sieht man es besser). Der Rückführpfad ist unverändert, daher sind Phasenreserve und Pole des geschlossenen Kreises die von Schritt 3.

![Die Zeitantwort von Übung 6](img/ex6-motor.de.webp)

<a id="fig-ex6-motor"></a>**Abbildung 10.22** PD-Regler (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) für den Winkel des Gleichstrommotors: der PD von Schritt 3 in Grau (festgehalten) und der PI-D in Blau. Nummern: ① Überschwingen des PD (etwa 15 %), ② Antwort des PI-D (Überschwingen 0 %), ③ Eingang des PI-D (5 V bei *t* = 0), ④ größter Eingang (etwa 45 V mit dem PD).

5. Prüfen Sie, was bei einer Laständerung geschieht. Mit dem Regler von Schritt 4 ergibt eine Änderung von **Trägheitsmoment *J*** die Tabelle [10.3](#tab-exercise-6-response-other). Je größer *J*, desto langsamer der Kreis (kleineres ω<sub>gc</sub>); mit *J* = 0.5 fällt die Phasenreserve auf etwa 40°, und das Überschwingen überschreitet die Vorgabe. Abbildung [10.23](#fig-ex6-time-j) vergleicht die Antwort mit *J* = 0.5 und dem Standardwert.

![Eine Abbildung von Übung 6](img/ex6-time-j.de.webp)

<a id="fig-ex6-time-j"></a>**Abbildung 10.23** PI-D (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) mit *J* = 0.5 (blau) und *J* = 0.1 (grau, festgehalten). Nummern: ① Überschwingen mit *J* = 0.5 (etwa 25 %), ② Antwort mit *J* = 0.1 (kein Überschwingen), ③ Überschwingen.


| *J* [kg·m²] | ω<sub>gc</sub> [rad/s] | Phasenreserve | Überschwingen | Ausregelzeit |
|---|---|---|---|---|
| 0.05 | 9.8 | etwa 44° | 0 % | etwa 2.0 s |
| 0.1 (Standard) | 5.7 | etwa 54° | 0 % | etwa 1.75 s |
| 0.2 | 3.3 | etwa 52° | etwa 4.2 % | etwa 2.0 s |
| 0.5 | 1.8 | etwa 40° | etwa 25 % | etwa 5.1 s |

<a id="tab-exercise-6-response-other"></a>**Tabelle 10.3** Übung 6: die Antwort bei anderen Trägheitsmomenten *J* (PI-D, *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2)

6. Setzen Sie *J* auf 0.1 zurück und wählen Sie die Führungsgröße **Rampe (konstante Geschwindigkeit)** unter **Systemaufbau › Führungsgröße r(t)**. Der bleibende Geschwindigkeitsfehler beträgt 0.54. In einem Kreis vom Typ 1 ist der Geschwindigkeitsfehler 1/*K*<sub>v</sub> (*K*<sub>v</sub> = 5 × 0.5/0.35 ≈ 7.14, also 0.14), aber der PI-D differenziert die Führungsgröße nicht, was *K*<sub>D</sub>/*K*<sub>P</sub> = 0.4 hinzufügt. Ohne den PI-D ist er wieder 0.14: ein Zielkonflikt zwischen dem Überschwingen auf einen Sprung und dem Folgen einer Rampe. Hält man die Antwort des PD fest, bevor man den PI-D wählt, sieht man den Unterschied (Abbildung [10.24](#fig-ex6-ramp)).

![Eine Abbildung von Übung 6](img/ex6-ramp.de.webp)

<a id="fig-ex6-ramp"></a>**Abbildung 10.24** Das Ende der Antwort auf die rampenförmige Führungsgröße (vergrößert auf *t* = 8.5 bis 10 s): PI-D in Blau, PD in Grau (festgehalten). Nummern: ① Ausgang des PI-D (0.54 hinter der Führungsgröße), ② Ausgang des PD (0.14 dahinter), ③ die Führungsgröße *r* = *t*, ④ bleibender Geschwindigkeitsfehler.


### 10.7 Übung 7: eine Magnetschwebe stabilisieren

Strecke **Physikalische Modelle › Magnetschwebe (Kugelhöhe)** (Standardwerte *y*<sub>0</sub> = 0.02 m, *i*<sub>0</sub> = 1 A). Der Eingang ist die Stromänderung *u* [A], der Ausgang die Höhe *y* der Kugel über dem Arbeitspunkt [m]. Die Übertragungsfunktion ist $P(s)=(2g/i_0)/(s^2-2g/y_0)=19.62/(s^2-981)$ mit Polen bei ±31.3 rad/s. Der Pol +31.3 in der rechten Halbebene ist die Instabilität einer Kugel, die umso stärker angezogen wird, je näher sie dem Magneten kommt. Setzen Sie unter **Systemaufbau › Führungsgröße r(t)** die Höhe der Führungsgröße auf 0.001 (die Kugel um 1 mm anheben) und die Simulationsdauer auf 0.5 s.

![Die Abbildung des physikalischen Modells](img/model-maglev.de.webp)

<a id="fig-model-maglev"></a>**Abbildung 10.25** Die Abbildung des physikalischen Modells „Magnetschwebe (Kugelhöhe)“: Die Änderung *u* des Stroms des Elektromagneten verschiebt die Höhe *y* der Kugel (Masse *m*) gegenüber dem Arbeitspunkt (Luftspalt *y*<sub>0</sub>).

**Herleitung der Übertragungsfunktion**: Die Stahlkugel der Masse *m* im Abstand *z* unter dem Elektromagneten (positiv nach unten) erfährt ihr Gewicht *mg* und die Anziehung *k i*<sup>2</sup>/*z*<sup>2</sup>, proportional zum Quadrat des Stroms *i* und umgekehrt proportional zum Quadrat des Spalts:

$$
m\frac{d^2z}{dt^2}=mg-k\frac{i^2}{z^2}
$$

Im Arbeitspunkt (*z* = *y*<sub>0</sub>, *i* = *i*<sub>0</sub>) halten sich die Kräfte das Gleichgewicht: *mg* = *k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>2</sup>. Entwickelt man die rechte Seite dort in erster Ordnung (Linearisierung), sind die partiellen Ableitungen 2*k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>3</sup> = 2*mg*/*y*<sub>0</sub> nach *z* und −2*k i*<sub>0</sub>/*y*<sub>0</sub><sup>2</sup> = −2*mg*/*i*<sub>0</sub> nach *i*. Mit der Kugelhöhe *y* = *y*<sub>0</sub> − *z* (positiv nach oben) und der Stromänderung *u* = *i* − *i*<sub>0</sub> fallen *m* und *k* heraus:

$$
\frac{d^2y}{dt^2}=\frac{2g}{y_0}\,y+\frac{2g}{i_0}\,u,\qquad P(s)=\frac{Y(s)}{U(s)}=\frac{2g/i_0}{s^2-2g/y_0}
$$

Der positive Koeffizient 2*g*/*y*<sub>0</sub> von *y* (je höher die Kugel, desto stärker die Anziehung) erzeugt den Pol +√(2*g*/*y*<sub>0</sub>) in der rechten Halbebene. Mit den Standardwerten ist 2*g*/*i*<sub>0</sub> = 19.62 und 2*g*/*y*<sub>0</sub> = 981, und die Pole liegen bei ±31.3 rad/s.

**Regler und Struktur des Systems**: P-Regler in Schritt 1, PD-Regler *C*(*s*) = *K*<sub>P</sub> + *K*<sub>D</sub>*Ns*/(*s* + *N*) in Schritt 2, PID-Regler in Schritt 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=180+\frac{1000}{s}+\frac{1800s}{s+500}
$$

Hier sind *K*<sub>P</sub> = 180, *K*<sub>I</sub> = 1000, *K*<sub>D</sub> = 3.6 und *N* = 500. Der D-Anteil *K*<sub>D</sub>*Ns*/(*s* + *N*) wirkt nur unterhalb seiner Knickstelle *s* = *N* wie die Ableitung *K*<sub>D</sub>*s* und hebt die Phase an. Diese Knickstelle muss deutlich über dem instabilen Pol bei 31.3 rad/s liegen; daher sieht Tabelle [10.4](#tab-exercise-7-derivative-filter) von Schritt 2 so aus. Mit dem PI-D von Schritt 4 wird der Pfad der Führungsgröße *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> + *K*<sub>I</sub>/*s*. Die Struktur zeigt Abbildung [10.26](#fig-diag-ex7).

![Das Blockschaltbild von Übung 7](img/diag-ex7.de.webp)

<a id="fig-diag-ex7"></a>**Abbildung 10.26** Das Blockschaltbild von Übung 7 (PID) mit der instabilen Strecke *P*(*s*) = 19.62/(*s*<sup>2</sup> − 981).

1. Wählen Sie den **P-Regler** mit *K*<sub>P</sub> = 40. Die Pole des geschlossenen Kreises liegen bei ±14.0, und die Kugel driftet weg (die Antwort divergiert). Mit *K*<sub>P</sub> = 60 wandern die Pole auf die imaginäre Achse bei ±14.0*j*, und die Schwingung klingt nicht ab (Abbildung [10.27](#fig-ex7-maglev)). Die charakteristische Gleichung *s*<sup>2</sup> − 981 + 19.62*K*<sub>P</sub> = 0 hat keinen Term in *s*, daher macht kein *K*<sub>P</sub> den Kreis asymptotisch stabil; der Reiter **Verstärkungsbereiche** meldet „keiner“. Um die Schwingung zu dämpfen, braucht es eine Rückführung der Geschwindigkeit (eine Ableitung).

![Das Pol-Nullstellen-Diagramm von Übung 7](img/ex7-maglev.de.webp)

<a id="fig-ex7-maglev"></a>**Abbildung 10.27** P-Regler (*K*<sub>P</sub> = 60) an der Magnetschwebe. Die Wurzelortskurve liegt nur auf der reellen und der imaginären Achse und tritt nie in die linke Halbebene ein. Nummern: ① instabiler Pol der Strecke (+31.3), ② Pole des geschlossenen Kreises (±14.0*j*, auf der imaginären Achse), ③ Bereich des Verstärkungsfaktors für Stabilität (keiner).

2. Wählen Sie den **PD-Regler** mit *K*<sub>P</sub> = 180 und *K*<sub>D</sub> = 3.6. Mit dem Standard-Filterkoeffizienten des D-Anteils *N* = 20 beträgt die Phasenreserve nur etwa 4.9°, und die Pole des geschlossenen Kreises −3.4 ± 62.1*j* ergeben eine heftige Schwingung: Die Knickstelle *N* = 20 rad/s des D-Filters liegt unter dem instabilen Pol bei 31.3 rad/s, sodass der D-Anteil zu wenig Phasenanhebung liefert. Ein größerer Wert in **Filterkoeffizient des D-Anteils *N*** unter **Systemaufbau › Regler C(s)** verbessert den Kreis wie in Tabelle [10.4](#tab-exercise-7-derivative-filter). Abbildung [10.28](#fig-ex7-time-n) zeigt die Antworten mit *N* = 20 und 500.

![Eine Abbildung von Übung 7](img/ex7-time-n.de.webp)

<a id="fig-ex7-time-n"></a>**Abbildung 10.28** PD-Regler (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6) an der Magnetschwebe, *N* = 500 (blau) und *N* = 20 (grau, festgehalten). Nummern: ① die langsam abklingende Schwingung mit *N* = 20, ② Antwort mit *N* = 500 (stellt sich bei 1.38 mm ein), ③ die Führungsgröße 1 mm.


| *N* | Phasenreserve | Dominante Pole des geschlossenen Kreises | Größter Strom |
|---|---|---|---|
| 20 (Standard) | etwa 4.9° | −3.4 ± 62.1*j* | etwa 0.33 A |
| 100 | etwa 29° | −32.6 ± 79.3*j* | etwa 0.54 A |
| 200 | etwa 42° | −68.0 ± 57.9*j* | etwa 0.90 A |
| 500 | etwa 51° | −41.8 ± 36.3*j* | etwa 1.97 A |

<a id="tab-exercise-7-derivative-filter"></a>**Tabelle 10.4** Übung 7: der Filterkoeffizient *N* des D-Anteils und die Stabilitätsreserve des PD-Reglers (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6, Führungsgröße 1 mm)

3. Mit dem PD und *N* = 500 stellt sich die Kugel bei 1.38 mm ein: Die bleibende Regelabweichung beträgt etwa −0.38 mm (angezeigt als −0.0004). Bei der instabilen Strecke ist die statische Verstärkung des Kreises negativ, *L*(0) = 180 × 19.62/(−981) = −3.6, und der Endwert *L*(0)/(1 + *L*(0)) ≈ das 1.38-Fache der Führungsgröße schießt über sie hinaus. Wählen Sie den **PID-Regler** und fügen Sie *K*<sub>I</sub> = 1000 hinzu: Die bleibende Regelabweichung wird 0, mit einer Ausregelzeit von etwa 0.34 s und einer Phasenreserve von etwa 49°. Abbildung [10.29](#fig-ex7-time-pid) vergleicht mit dem PD.

![Eine Abbildung von Übung 7](img/ex7-time-pid.de.webp)

<a id="fig-ex7-time-pid"></a>**Abbildung 10.29** PID (*K*<sub>I</sub> = 1000, blau) und PD (grau, festgehalten), *N* = 500. Nummern: ① Endwert 1.38 mm des PD, ② Endwert 1 mm des PID (keine bleibende Regelabweichung), ③ das Überschwingen, das mit dem PID bleibt (etwa 58 %).

4. Das Überschwingen ist mit etwa 58 % groß, und der **PI-D** senkt es nur auf etwa 54 % (während der größte Strom von etwa 1.97 A auf etwa 0.18 A sinkt). Mit einem reellen Pol *p* in der rechten Halbebene kann kein Regler ein Überschwingen der Sprungantwort vermeiden: Die Regelabweichung *e*(*t*) muss ∫*e*(*t*)e<sup>−*pt*</sup>d*t* = 0 erfüllen und wechselt daher unterwegs das Vorzeichen.

### 10.8 Übung 8: ein inverses Pendel stabilisieren

Strecke **Physikalische Modelle › Inverses Pendel auf einem Wagen (Winkel)** (Standardwerte *M* = 1 kg, *m* = 0.1 kg, *l* = 0.5 m). Der Eingang ist die Kraft *u* [N], die den Wagen schiebt, der Ausgang der Winkel *y* [rad] des Pendels gegen die Senkrechte (die Wagenposition wird nicht geregelt). Die Übertragungsfunktion ist $P(s)=1/(Mls^2-(M+m)g)=1/(0.5s^2-10.79)$ mit Polen bei $\pm\sqrt{(M+m)g/(Ml)}=\pm 4.65$ rad/s. Ziel ist, das Pendel aufrecht zu halten: Setzen Sie unter **Systemaufbau › Führungsgröße r(t)** die Höhe der Führungsgröße auf 0 und wählen Sie unter **Systemaufbau › Störung d** **Sprungförmige Störung hinzufügen (am Streckeneingang)** mit der Störgröße *d* = 0.5 und dem Zeitpunkt der Störung 1 s (ein Schub von 0.5 N ab *t* = 1 s). Die Simulationsdauer beträgt 5 s.

![Die Abbildung des physikalischen Modells](img/model-pendulum.de.webp)

<a id="fig-model-pendulum"></a>**Abbildung 10.30** Die Abbildung des physikalischen Modells „Inverses Pendel auf einem Wagen (Winkel)“: Die Kraft *u* schiebt den Wagen (Masse *M*), und der Ausgang *y* ist der Winkel gegen die Senkrechte des Pendels mit der Masse *m* in der Länge *l* (positiv entgegen der Richtung von *u*).

**Herleitung der Übertragungsfunktion**: Sei *x* die Position des Wagens und θ der Winkel des Pendels gegen die Senkrechte (positiv in Richtung von *u*), die Masse *m* des Pendels an seiner Spitze. Die horizontale Bewegung von Wagen und Pendel zusammen und die Drehung des Pendels um seinen Drehpunkt ergeben:

$$
(M+m)\ddot x+ml(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=u,\qquad \ddot x\cos\theta+l\ddot\theta=g\sin\theta
$$

Für kleines θ um die Senkrechte linearisiert man mit sin θ ≈ θ, cos θ ≈ 1 und $\dot\theta^2$ ≈ 0:

$$
(M+m)\ddot x+ml\ddot\theta=u,\qquad \ddot x+l\ddot\theta=g\theta
$$

Setzt man $\ddot x=g\theta-l\ddot\theta$ aus der zweiten in die erste ein, fällt die Beschleunigung des Wagens heraus: (*M* + *m*)*g*θ − *Ml*$\ddot\theta$ = *u*. Mit dem Ausgang *y* = −θ (positiv entgegen der Richtung von *u*) gilt *Ml*$\ddot y$ − (*M* + *m*)*g y* = *u*, und die Laplace-Transformation ergibt:

$$
P(s)=\frac{Y(s)}{U(s)}=\frac{1}{Mls^2-(M+m)g},\qquad s=\pm\sqrt{\frac{(M+m)g}{Ml}}
$$

Mit den Standardwerten ist *Ml* = 0.5 und (*M* + *m*)*g* = 10.79, und die Pole liegen bei ±4.65 rad/s. Je kleiner *l*, desto größer die Pole und desto schneller fällt das Pendel (Tabelle [10.5](#tab-exercise-8-pendulum-length)).

**Regler und Struktur des Systems**: P-Regler in Schritt 1, PD-Regler *C*(*s*) = 30 + 80*s*/(*s* + 20) (*K*<sub>D</sub> = 4, *N* = 20) in Schritt 2, PID-Regler in Schritt 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=30+\frac{30}{s}+\frac{80s}{s+20}
$$

Die Führungsgröße ist 0, und der Schub auf den Wagen wirkt am Eingang der Strecke als Störung *d* (Abbildung [10.31](#fig-diag-ex8)). Die Übertragungsfunktion von der Störung zum Ausgang ist

$$
G_{yd}(s)=\frac{P(s)}{1+C(s)P(s)}
$$

und die endgültige Neigung unter dem konstanten Schub *d* = 0.5 ist *G*<sub>yd</sub>(0)·0.5. Beim PD ist *C*(0) = 30, also *G*<sub>yd</sub>(0) = *P*(0)/(1 + 30*P*(0)) ≠ 0, und die Neigung bleibt. Beim PID hat *C*(*s*) einen Pol im Ursprung, *G*<sub>yd</sub>(0) = 0, und das Pendel kehrt in die Senkrechte zurück.

![Das Blockschaltbild von Übung 8](img/diag-ex8.de.webp)

<a id="fig-diag-ex8"></a>**Abbildung 10.31** Das Blockschaltbild von Übung 8 (PID): Der Schub *d* auf den Wagen wirkt am Eingang von *P*(*s*).

1. Mit dem **P-Regler** und *K*<sub>P</sub> = 5 liegen die Pole des geschlossenen Kreises bei ±3.40, und das Pendel fällt um. Mit *K*<sub>P</sub> = 15 wandern sie nach ±2.90*j*, und das Pendel schwingt weiter. Wie bei der Magnetschwebe (Abschnitt [10.7](#107-übung-7-eine-magnetschwebe-stabilisieren)) braucht die Dämpfung einen D-Anteil. Abbildung [10.32](#fig-ex8-time-p) zeigt die Antwort mit *K*<sub>P</sub> = 15.

![Eine Abbildung von Übung 8](img/ex8-time-p.de.webp)

<a id="fig-ex8-time-p"></a>**Abbildung 10.32** P-Regler (*K*<sub>P</sub> = 15) am inversen Pendel, ab *t* = 1 s mit 0.5 N geschoben. Nummern: ① größter Ausschlag (etwa 0.24 rad), ② kleinster (etwa 0). Mit den Polen auf der imaginären Achse (±2.90*j*) klingt die Schwingung mit einer Periode von etwa 2.2 s nicht ab.

2. Wählen Sie den **PD-Regler** mit *K*<sub>P</sub> = 30 und *K*<sub>D</sub> = 4. Die Pole des geschlossenen Kreises sind −6.38 ± 8.08*j* und −7.25, und die Phasenreserve beträgt etwa 35°. Der Schub lässt das Pendel nicht umfallen: Es neigt sich höchstens um etwa 0.026 rad (etwa 1.5°), bleibt aber geneigt, solange es geschoben wird (grau in Abbildung [10.33](#fig-ex8-pendulum)). Mit *K*<sub>D</sub> = 2 sinkt die Phasenreserve auf etwa 20°, und das Schwingen dauert länger. Drücken Sie nun **Aktuelle Antwort festhalten**.
3. Wählen Sie den **PID-Regler** und fügen Sie *K*<sub>I</sub> = 30 hinzu. Das Pendel steht nach etwa 1.4 s wieder aufrecht (größte Abweichung etwa 0.023 rad, blau in Abbildung [10.33](#fig-ex8-pendulum)). Der Eingang stellt sich auf −0.5 N ein, was den Schub genau ausgleicht.

![Die Zeitantwort von Übung 8](img/ex8-pendulum.de.webp)

<a id="fig-ex8-pendulum"></a>**Abbildung 10.33** Das inverse Pendel, ab *t* = 1 s mit 0.5 N geschoben: PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4, festgehalten) in Grau und PID (mit zusätzlich *K*<sub>I</sub> = 30) in Blau. Nummern: ① Zeitpunkt der Störung, ② der PD lässt das Pendel geneigt (etwa 0.026 rad), ③ der PID bringt es in die Senkrechte zurück, ④ der Eingang stellt sich auf −0.5 N ein und gleicht den Schub aus, ⑤ Erholzeit nach der Störung (etwa 1.42 s).

4. Gehen Sie zum PD zurück (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4) und verkürzen Sie die **Pendellänge *l*** (Tabelle [10.5](#tab-exercise-8-pendulum-length)). Je kürzer das Pendel, desto weiter rechts sein instabiler Pol (es fällt schneller), und desto kleiner die Phasenreserve mit demselben Regler: Einen kurzen Bleistift auf der Hand zu balancieren ist schwerer als einen langen Stab.

| *l* [m] | Instabiler Pol [rad/s] | ω<sub>gc</sub> [rad/s] | Phasenreserve |
|---|---|---|---|
| 0.5 (Standard) | 4.65 | 9.3 | etwa 35° |
| 0.25 | 6.57 | 15.6 | etwa 33° |
| 0.1 | 10.4 | 28.4 | etwa 24° |
| 0.05 | 14.7 | 42.3 | etwa 18° |
| 0.02 | 23.2 | 69.0 | etwa 12° |

<a id="tab-exercise-8-pendulum-length"></a>**Tabelle 10.5** Übung 8: die Pendellänge *l* und die Phasenreserve des PD-Reglers (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4)

### 10.9 Übung 9: Füllstandsregelung zweier Wasserbehälter

Strecke **Physikalische Modelle › Zwei Wasserbehälter in Reihe** (Standardwerte *A*<sub>1</sub> = 1 m², *A*<sub>2</sub> = 2 m², *R*<sub>1</sub> = *R*<sub>2</sub> = 1 s/m²). Der Eingang ist der Zufluss *u* in Behälter 1 [m³/s], der Ausgang der Füllstand *y* von Behälter 2 [m]. Die Übertragungsfunktion ist $P(s)=R_2/((A_1R_1s+1)(A_2R_2s+1))=1/((s+1)(2s+1))$: Jede Zeitkonstante ist der Querschnitt eines Behälters mal seinem Abflusswiderstand (1 s und 2 s). Die Vorgaben sind die Standardvorgaben (Überschwingen höchstens 10 %, Ausregelzeit höchstens 10 s), und die Simulationsdauer beträgt 30 s.

![Die Abbildung des physikalischen Modells](img/model-tanks.de.webp)

<a id="fig-model-tanks"></a>**Abbildung 10.34** Die Abbildung des physikalischen Modells „Zwei Wasserbehälter in Reihe“: Der Zufluss *u* geht in Behälter 1 (Querschnitt *A*<sub>1</sub>), fließt über den Abflusswiderstand *R*<sub>1</sub> in Behälter 2 (Querschnitt *A*<sub>2</sub>) und verlässt ihn über *R*<sub>2</sub>. Der Ausgang ist der Füllstand *y* = *h*<sub>2</sub> von Behälter 2.

**Herleitung der Übertragungsfunktion**: Das Wasservolumen eines Behälters ändert sich um Zufluss minus Abfluss. Der Abfluss wird proportional zum Füllstand angenommen (linearisiert), mit dem Abflusswiderstand *R* als Kehrwert des Faktors: *h*<sub>1</sub>/*R*<sub>1</sub> fließt von Behälter 1 in Behälter 2, und *h*<sub>2</sub>/*R*<sub>2</sub> aus Behälter 2 heraus:

$$
A_1\frac{dh_1}{dt}=u-\frac{h_1}{R_1},\qquad A_2\frac{dh_2}{dt}=\frac{h_1}{R_1}-\frac{h_2}{R_2}
$$

Die Laplace-Transformation ergibt (*A*<sub>1</sub>*R*<sub>1</sub>*s* + 1)*H*<sub>1</sub>(*s*) = *R*<sub>1</sub>*U*(*s*) und (*A*<sub>2</sub>*R*<sub>2</sub>*s* + 1)*H*<sub>2</sub>(*s*) = (*R*<sub>2</sub>/*R*<sub>1</sub>)*H*<sub>1</sub>(*s*). Eliminiert man *H*<sub>1</sub>:

$$
P(s)=\frac{H_2(s)}{U(s)}=\frac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}
$$

Das Wasser von Behälter 1 fällt von oben in Behälter 2, daher hängt der Abfluss von Behälter 1 nicht von *h*<sub>2</sub> ab. Die Strecke ist also das Produkt zweier PT1-Glieder (in Reihe) mit den Zeitkonstanten *T*<sub>1</sub> = *A*<sub>1</sub>*R*<sub>1</sub> und *T*<sub>2</sub> = *A*<sub>2</sub>*R*<sub>2</sub> und der statischen Verstärkung *R*<sub>2</sub>. Mit den Standardwerten ist sie 1/((*s* + 1)(2*s* + 1)).

**Regler und Struktur des Systems**: P-Regler *C*(*s*) = *K*<sub>P</sub> = 2 in Schritt 1, PI-Regler ab Schritt 2. So geschrieben, dass die Nullstelle −*K*<sub>I</sub>/*K*<sub>P</sub> sichtbar wird:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

In Schritt 2 ist *C*(*s*) = (*s* + 0.5)/*s*, in Schritt 4 *C*(*s*) = 2(*s* + 0.25)/*s*. Die Struktur ist die von Übung 1 (Abbildung [10.35](#fig-diag-ex9)).

![Das Blockschaltbild von Übung 9](img/diag-ex9.de.webp)

<a id="fig-diag-ex9"></a>**Abbildung 10.35** Das Blockschaltbild von Übung 9: *u* ist der Zufluss in Behälter 1 und *y* der Füllstand von Behälter 2.

1. Wählen Sie den **P-Regler** mit *K*<sub>P</sub> = 2. Der Füllstand bleibt bei 2/3 stehen: Die bleibende Regelabweichung ist 1/3 = 1/(1 + *K*<sub>P</sub>*R*<sub>2</sub>). Einen Füllstand zu halten braucht einen dauernden Zufluss, und beim P-Regler braucht dieser Zufluss eine Regelabweichung.
2. Wählen Sie den **PI-Regler** und legen Sie die Nullstelle −*K*<sub>I</sub>/*K*<sub>P</sub> des I-Anteils auf den langsamen Pol −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.5 (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Die Nullstelle kürzt den Pol, und der offene Kreis wird *L*(*s*) = 1/(2*s*(*s* + 1)). Die Pole des geschlossenen Kreises sind −0.5 ± 0.5*j* (ζ ≈ 0.71), das Überschwingen beträgt etwa 4.4 %, die Ausregelzeit etwa 8.4 s und die Phasenreserve etwa 66°, ohne bleibende Regelabweichung. Zum Vergleich ist *K*<sub>I</sub> = 0.3 langsam (Ausregelzeit etwa 15 s) und *K*<sub>I</sub> = 1 schwingt (Überschwingen etwa 31 %). Hält man die Antwort des P-Reglers fest, bevor man den PI-Regler wählt, ergibt sich Abbildung [10.36](#fig-ex9-time-p). Die Anzeige von **Pole (×) und Nullstellen (○) des Reglers** im **Pol-Nullstellen-Diagramm** zeigt die Kürzung (Abbildung [10.37](#fig-ex9-pz)).

![Eine Abbildung von Übung 9](img/ex9-time-p.de.webp)

<a id="fig-ex9-time-p"></a>**Abbildung 10.36** PI-Regler (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, blau) und P-Regler (*K*<sub>P</sub> = 2, grau, festgehalten) an den Behältern. Nummern: ① Füllstand 2/3 mit dem P-Regler (bleibende Regelabweichung 1/3), ② Füllstand 1 mit dem PI-Regler (keine bleibende Regelabweichung), ③ bleibende Regelabweichung.


![Eine Abbildung von Übung 9](img/ex9-pz.de.webp)

<a id="fig-ex9-pz"></a>**Abbildung 10.37** Das Pol-Nullstellen-Diagramm (vergrößert) und der Reiter **Polliste** für den PI-Regler (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Nummern: ① die Nullstelle −0.5 des Reglers liegt auf dem Pol −0.5 der Strecke und kürzt ihn (dieser Pol bleibt unter den Polen des geschlossenen Kreises), ② Pole des geschlossenen Kreises −0.5 ± 0.5*j* (ζ ≈ 0.71), ③ der andere Pol der Strecke, −1, ④ der Pol des Reglers bei 0 (der Integrator).

3. Setzen Sie **Querschnitt von Behälter 2 *A*<sub>2</sub>** auf 4 m². Die Zeitkonstante wächst auf 4 s, die Kürzung gilt nicht mehr, und das Überschwingen wird etwa 17 %, die Ausregelzeit etwa 19.5 s, beide ✗. Drücken Sie nun **Aktuelle Antwort festhalten**.
4. Legen Sie die Nullstelle wieder auf den neuen langsamen Pol −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.25 und behalten Sie die Kreisverstärkung bei: *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5. Dann ist *L*(*s*) = 2(*s* + 0.25)/*s* · 1/((*s* + 1)(4*s* + 1)) = 1/(2*s*(*s* + 1)), und die Antwort ist wieder die von Schritt 2 (Überschwingen etwa 4.4 %, Ausregelzeit etwa 8.4 s; Abbildung [10.38](#fig-ex9-tanks)). Der größte Eingang (Zufluss) steigt jedoch von etwa 1.32 m³/s auf etwa 2.15 m³/s: Einen größeren Behälter genauso schnell zu füllen kostet mehr Wasser.

![Die Zeitantwort von Übung 9](img/ex9-tanks.de.webp)

<a id="fig-ex9-tanks"></a>**Abbildung 10.38** PI-Regler an den Behältern mit *A*<sub>2</sub> = 4 m²: der erste PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, festgehalten) in Grau und der neu entworfene PI (*K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5) in Blau. Nummern: ① Überschwingen des ersten PI (etwa 17 %), ② Antwort des neu entworfenen PI, ③ Überschwingen (etwa 4.4 %).

5. Kurz: Die physikalischen Parameter bestimmen die Zeitkonstanten, und einen Pol mit der Nullstelle zu kürzen ist nur möglich, wenn diese Zeitkonstante bekannt ist. Ändern sich die Parameter, gilt die Kürzung nicht mehr: Entwerfen Sie neu oder wählen Sie einen Entwurf, der die Änderung verträgt (mit größeren Reserven).

## 11. Grundlagen der Regelungstechnik und der Simulator

Dieses Kapitel fasst mit Abbildungen und Formeln die klassische Regelungstechnik zusammen, die hinter den Diagrammen und Kennwerten des Simulators steht. Jeder Abschnitt endet damit, wo man es im Simulator prüfen kann, und Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) enthält von Hand gelöste und anschließend im Simulator geprüfte Beispiele.

### 11.1 Übertragungsfunktionen, Pole und Stabilität

Der geschlossene Kreis ist stabil, wenn alle Wurzeln der charakteristischen Gleichung $1+L(s)=0$ (die Pole des geschlossenen Kreises) in der linken Halbebene liegen. Ein Pol $p=\sigma+j\omega$ fügt der Antwort Terme $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$ hinzu: Je negativer σ, desto schneller klingt er ab; je größer ω, desto schneller schwingt er (Abbildung [11.1](#fig-poles)).

![Wo die Pole liegen und die Antworten](fig/poles.de.svg)

<a id="fig-poles"></a>**Abbildung 11.1** Lagen der Pole (links) und die Form der Impulsantwort jedes Pols (rechts). Pole in der linken Halbebene klingen ab, Pole auf der imaginären Achse schwingen dauernd, und Pole in der rechten Halbebene wachsen.

| Lage des Pols | Term der Antwort | Verhalten |
|---|---|---|
| auf der negativen reellen Achse, *s* = −*a* | $e^{-at}$ | klingt ohne Schwingung ab; Zeitkonstante 1/*a* |
| komplex in der linken Halbebene, $-\sigma\pm j\omega$ | $e^{-\sigma t}\sin\omega t$ | gedämpfte Schwingung |
| auf der imaginären Achse, $\pm j\omega$ | $\sin\omega t$ | Dauerschwingung (Stabilitätsgrenze) |
| im Ursprung, *s* = 0 | 1 (ein Sprung) | eine Konstante bleibt (Integration) |
| in der rechten Halbebene | $e^{at}$ usw. (*a* > 0) | wächst (instabil) |

<a id="tab-places-poles-responses"></a>**Tabelle 11.1** Lagen der Pole und Antworten

Die Sprungantwort eines Systems erster Ordnung $K/(Ts+1)$ ist $y(t)=K(1-e^{-t/T})$: Sie erreicht 63.2 % ihres Endwerts bei *t* = *T* und 98.2 % bei *t* = 4*T*. Die Zeitkonstante *T* ist der Kehrwert des Betrags des Pols −1/*T*.

- **Im Simulator**: das Pol-Nullstellen-Diagramm (Abschnitt [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve)), die Tabelle der Pole und Nullstellen (5.4), der Reiter **Moden** der Zeitantwort (ein Term je Pol), das Routh–Hurwitz-Kriterium (5.5) und die Übung zur Selbstkontrolle **Pole und Sprungantworten**. Ziehen Sie einen Pol der Strecke im Pol-Nullstellen-Diagramm, um die Antwort sofort sich ändern zu sehen (Abschnitt [4.6](#46-pole-und-nullstellen-ziehen)).

### 11.2 Kennwerte des Einschwingvorgangs und Systeme zweiter Ordnung

Für die Sprungantwort des geschlossenen Kreises $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ mit 0 < ζ < 1 gilt

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub>: Überschwingen, *t*<sub>p</sub>: Zeit bis zum ersten Maximum, *t*<sub>s</sub>: Ausregelzeit). Die Pole sind $-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$: ζ legt ihre Richtung fest (mit θ als Winkel zwischen der negativen reellen Achse und der Geraden vom Ursprung zum Pol ist ζ = cos θ), ω<sub>n</sub> ihren Abstand vom Ursprung. Je kleiner ζ, desto schwingender die Antwort (Abbildung [11.2](#fig-zeta)).

![Dämpfungsgrad und Sprungantwort](fig/zeta.de.svg)

<a id="fig-zeta"></a>**Abbildung 11.2** Sprungantworten von Systemen zweiter Ordnung (ω<sub>n</sub> = 1). Je kleiner ζ, desto größer das Überschwingen und desto länger die Schwingung; für ζ ≥ 1 gibt es kein Überschwingen.

Im Frequenzgang tritt für ζ < 1/√2 eine Resonanz auf, mit der Resonanzüberhöhung $M_r=1/(2\zeta\sqrt{1-\zeta^2})$ bei $\omega_r=\omega_n\sqrt{1-2\zeta^2}$. Für den offenen Kreis zweiter Ordnung $\omega_n^2/(s(s+2\zeta\omega_n))$ hängt ζ wie in Tabelle [11.2](#tab-damping-ratio-second-order) mit Überschwingen, Phasenreserve und Resonanzüberhöhung zusammen. Als Faustregel ist die Phasenreserve in Grad etwa 100ζ.

| ζ | Überschwingen *M*<sub>p</sub> | Phasenreserve PM | Resonanzüberhöhung *M*<sub>r</sub> |
|---|---|---|---|
| 0.2 | 52.7 % | 22.6° | 8.14 dB |
| 0.3 | 37.2 % | 33.3° | 4.85 dB |
| 0.4 | 25.4 % | 43.1° | 2.70 dB |
| 0.5 | 16.3 % | 51.8° | 1.25 dB |
| 0.6 | 9.5 % | 59.2° | 0.35 dB |
| 0.7 | 4.6 % | 65.2° | — |
| 1.0 | 0 % | 76.3° | — |

<a id="tab-damping-ratio-second-order"></a>**Tabelle 11.2** Dämpfungsgrad des offenen Kreises zweiter Ordnung mit Überschwingen, Phasenreserve und Resonanzüberhöhung (keine Resonanzüberhöhung für ζ ≥ 1/√2)

Ein System höherer Ordnung wird durch diese Formeln angenähert, wenn ein komplexes Paar am nächsten zur imaginären Achse (die dominanten Pole) bestimmend ist.

- **Im Simulator**: der Reiter **Näherung 2. Ordnung** der Zeitantwort (mit der Angabe, ob die Näherung gilt), der Reiter **Frequenz- und Zeitverhalten** des Bode-Diagramms (Abbildung [5.10](#fig-bode-freqtime)) und die Übung zur Selbstkontrolle **Einschwingverhalten eines Systems zweiter Ordnung**. Das Verändern von ζ der Strecke **PT2-Glied** reproduziert Abbildung [11.2](#fig-zeta).

### 11.3 Bleibende Regelabweichung

Hat der offene Kreis *L*(*s*) *q* Pole im Ursprung, ist das System vom Typ *q*. Wendet man den Endwertsatz $e(\infty)=\lim_{s\to0}sE(s)$ auf die Regelabweichung $E(s)=R(s)/(1+L(s))$ an, ergeben die Fehlerkonstanten

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

die bleibenden Regelabweichungen für Einheitseingänge in Tabelle [11.3](#tab-system-type-steady-state) (wenn der geschlossene Kreis stabil ist).

| Typ | Sprung | Rampe | Parabel |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

<a id="tab-system-type-steady-state"></a>**Tabelle 11.3** Typ des Systems und bleibende Regelabweichung

![Bleibende Regelabweichung bei einer Rampe](fig/ramp.de.svg)

<a id="fig-ramp"></a>**Abbildung 11.3** Rampenantwort des Kreises vom Typ 1 *L*(*s*) = 2/(*s*(*s*+1)). Der Ausgang folgt mit derselben Steigung wie die Führungsgröße, aber ein konstanter Rückstand 1/*K*<sub>v</sub> = 0.5 bleibt.

- **Im Simulator**: das Feld **Bleibende Regelabweichung** (Abschnitt [5.6](#56-bleibende-regelabweichung), Abbildung [5.7](#fig-sse)) und die Übung zur Selbstkontrolle **Bleibende Regelabweichung**. Setzt man *K*<sub>I</sub> auf 0, sieht man, wie der Integrator des PI-Reglers den Typ um eins erhöht. Eine Führungsgröße **Rampe (konstante Geschwindigkeit)** reproduziert Abbildung [11.3](#fig-ramp).

### 11.4 Frequenzgang und Bode-Diagramm

Ein Sinus $\sin\omega t$ am Eingang eines stabilen Systems ergibt im eingeschwungenen Zustand den Ausgang $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. Das Bode-Diagramm zeichnet den Betrag $20\log_{10}\lvert G(j\omega)\rvert$ [dB] und die Phase ∠*G*(*j*ω) über einer logarithmischen Frequenzachse.

Bei einem Produkt von Übertragungsfunktionen addieren sich die Beträge [dB] und die Phasen; das Diagramm entsteht also durch Addieren der Geraden der Faktoren. Ein Pol erster Ordnung $1/(Ts+1)$ ändert die Steigung des Betrags oberhalb seiner Knickfrequenz 1/*T* um −20 dB/Dek, und die Phase zwischen 0.1/*T* und 10/*T* von 0° auf −90° (Abbildung [11.4](#fig-first-order)). Eine Nullstelle erster Ordnung tut das Gegenteil; ein Integrator 1/*s* ergibt −20 dB/Dek und −90°; eine Totzeit $e^{-Ls}$ ergibt 0 dB und die Phase −ω*L*.

![Bode-Diagramm eines PT1-Glieds mit seinen Asymptoten](fig/first-order.de.svg)

<a id="fig-first-order"></a>**Abbildung 11.4** Bode-Diagramm des PT1-Glieds 1/(*Ts*+1) mit seinen Asymptoten. An der Knickstelle ω = 1/*T* beträgt der wahre Betrag −3 dB (die größte Abweichung von der Asymptote) und die Phase −45°.

| Faktor | Asymptote des Betrags | Phase |
|---|---|---|
| *K* | 20 log<sub>10</sub>\|*K*\| dB (waagrecht) | 0° (−180° für *K* < 0) |
| 1/*s* | −20 dB/Dek, 0 dB bei ω = 1 | −90° |
| 1/(*Ts*+1) | 0 dB unterhalb 1/*T*, dann −20 dB/Dek | 0° → −90° |
| *Ts*+1 | 0 dB unterhalb 1/*T*, dann +20 dB/Dek | 0° → +90° |
| PT2-Glied (ω<sub>n</sub>, ζ) | 0 dB unterhalb ω<sub>n</sub>, dann −40 dB/Dek | 0° → −180° |
| $e^{-Ls}$ | 0 dB | −ω*L* (wächst unbegrenzt) |

<a id="tab-bode-plots-factors"></a>**Tabelle 11.4** Bode-Diagramme der Faktoren

- **Im Simulator**: **Asymptoten von L**, **Faktoren der Asymptoten** und der Reiter **Knickfrequenzen** des Bode-Diagramms (Abschnitt [5.7](#57-bode-diagramm), Abbildung [5.8](#fig-bode-asym)). Der Reiter **Sinuseingang** zeigt, dass Amplitudenverhältnis und Phasenverschiebung im eingeschwungenen Zustand gleich *G*(*j*ω) sind (Abbildung [5.9](#fig-bode-sine)).

### 11.5 Stabilitätsreserven und Empfindlichkeit

An der Phasendurchtrittsfrequenz ω<sub>pc</sub> (∠*L* = −180°) und der Durchtrittsfrequenz ω<sub>gc</sub> (\|*L*\| = 1) gilt [1]

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

Die Amplitudenreserve gibt an, um welchen Faktor die Verstärkung wachsen darf, bevor der Kreis instabil wird, die Phasenreserve, um wie viel Grad die Phase nacheilen darf (Abbildungen [11.5](#fig-bode-margins) und [11.6](#fig-nyquist-margins)).

![Stabilitätsreserven im Bode-Diagramm](fig/bode-margins.de.svg)

<a id="fig-bode-margins"></a>**Abbildung 11.5** Amplituden- und Phasenreserve im Bode-Diagramm (*L*(*s*) = 1/(*s*(*s*+1)(0.5*s*+1))). Bei ω<sub>pc</sub> = √2, wo die Phase −180° beträgt, ist der Betrag −9.5 dB, also GM = 9.5 dB (die dreifache Verstärkung erreicht die Stabilitätsgrenze); bei ω<sub>gc</sub> = 0.75, wo der Betrag 0 dB ist, ist die Phase −147.4°, also PM = 32.6°.

![Stabilitätsreserven im Nyquist-Diagramm](fig/nyquist-margins.de.svg)

<a id="fig-nyquist-margins"></a>**Abbildung 11.6** Das Nyquist-Diagramm desselben *L* wie in Abbildung [11.5](#fig-bode-margins). Der Schnitt mit der negativen reellen Achse bei −1/3 ergibt GM = 3 (9.5 dB), und der Winkel, unter dem die Kurve den Einheitskreis trifft, ergibt PM = 32.6°. Der violette Kreis um −1 hat den Radius 1/*M*<sub>s</sub>; die Kurve berührt ihn.

Die maximale Empfindlichkeit $M_s=\max_\omega\lvert S(j\omega)\rvert$ ist der Kehrwert des kürzesten Abstands 1/*M*<sub>s</sub> der Kurve im Nyquist-Diagramm von −1, und es gilt $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 ergibt GM ≥ 6 dB und PM ≥ 29°. Empfindlichkeit und komplementäre Empfindlichkeit erfüllen $S+T=1$; Grundlage des Entwurfs ist ein kleines \|*S*\| bei tiefen Frequenzen (Störunterdrückung, Folgen der Führungsgröße) und ein kleines \|*T*\| bei hohen Frequenzen (geringer Einfluss des Rauschens).

- **Im Simulator**: der Reiter **Stabilitätsreserven** des Bode-Diagramms, der 1/Ms-Kreis des Nyquist-Diagramms und die Entwurfsvorgaben (Abschnitt [7.1](#71-entwurfsvorgaben)). Der Reiter **Frequenz- und Zeitverhalten** zeigt, wie die Phasenreserve mit dem Überschwingen zusammenhängt (Abbildung [5.10](#fig-bode-freqtime)).

### 11.6 Das Nyquist-Stabilitätskriterium

Mit *P* als Anzahl der Pole von *L*(*s*) in der rechten Halbebene und *N* als Anzahl der Umläufe von *L*(*j*ω) um −1 im Uhrzeigersinn, während ω von −∞ bis ∞ läuft, ist die Anzahl der Pole des geschlossenen Kreises in der rechten Halbebene

$$
Z=N+P
$$

Der geschlossene Kreis ist stabil, wenn *Z* = 0 ist, also wenn *L*(*j*ω) den Punkt −1 so oft gegen den Uhrzeigersinn umläuft, wie der offene Kreis instabile Pole hat. Ist der offene Kreis stabil (*P* = 0), lautet die Bedingung, dass *L*(*j*ω) den Punkt −1 nicht umläuft (vereinfachtes Nyquist-Kriterium).

Beispiel: *L*(*s*) = *K*/(*s* − 1) (*P* = 1). *L*(*j*ω) beschreibt einen Kreis von −*K* bei ω = 0 bis 0 für ω → ±∞. Für *K* > 1 umläuft er −1 einmal gegen den Uhrzeigersinn (*N* = −1), also *Z* = 0 und der Kreis ist stabil; für *K* < 1 nicht (*N* = 0), also *Z* = 1 und der Kreis ist instabil. Das stimmt mit Abschnitt [10.4](#104-übung-4-eine-instabile-strecke-stabilisieren) überein (stabil für *K*<sub>P</sub> > 1).

- **Im Simulator**: die Reiter **Nyquist-Stabilitätskriterium** und **Abbildung der Kontur** des Nyquist-Diagramms (Abschnitt [5.8](#58-nyquist-diagramm), Abbildungen [5.12](#fig-nyq-crit) und [5.13](#fig-nyq-map)) und die Übung zur Selbstkontrolle **Nyquist-Stabilitätskriterium**.

### 11.7 Die Wurzelortskurve

Der Weg der Wurzeln von $1+kL(s)=0$, während *k* von 0 bis ∞ läuft, hat diese Eigenschaften:

- die Winkelbedingung $\angle L(s)=(2q+1)\cdot180^\circ$ und die Betragsbedingung $k=1/\lvert L(s)\rvert$;
- *n* Äste beginnen in den Polen des offenen Kreises, *m* enden in den Nullstellen, und *n* − *m* laufen entlang von Asymptoten mit den Winkeln $(2q+1)\cdot180^\circ/(n-m)$ vom Schwerpunkt $(\sum p_i-\sum z_i)/(n-m)$ ins Unendliche;
- auf der reellen Achse liegt die Kurve dort, wo rechts davon eine ungerade Anzahl reeller Pole und Nullstellen liegt; Verzweigungs- und Vereinigungspunkte sind die Wurzeln von $dk/ds=0$, die auf der Kurve liegen;
- die Schnittpunkte mit der imaginären Achse liegen bei dem *k*, bei dem eine Zeile der Routh-Tabelle null wird, an den Wurzeln der dann gültigen Hilfsgleichung (Beispiel 1 von Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele)).

Beispiel: *L*(*s*) = 1/(*s*+1)<sup>3</sup> (*n* = 3, *m* = 0). Die Asymptoten liegen bei 60°, 180° und −60° vom Schwerpunkt (−3)/3 = −1, und die Kurve schneidet die imaginäre Achse bei *k* = 8, *s* = ±*j*√3 (Abbildung [5.15](#fig-pz-rules) zeigt *k* = 4, weil *K*<sub>P</sub> = 2).

- **Im Simulator**: **Konstruktionsregeln der Wurzelortskurve** und der Reiter **WOK-Regeln** des Pol-Nullstellen-Diagramms (Abschnitt [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve)), die Übung zur Selbstkontrolle **Konstruktionsregeln der Wurzelortskurve** und **Lead-Glied (Wurzelortskurve)** (Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern)).

### 11.8 Minimalphasige Systeme und die Betrag-Phase-Beziehung von Bode

Ein System, dessen Nullstellen und Pole alle in der abgeschlossenen linken Halbebene liegen, ohne Totzeit und mit positiver statischer Verstärkung, heißt **minimalphasig**. Unter Systemen mit gleichem Betrag hat es die geringste Phasennacheilung, und seine Phase ist durch seinen Betrag festgelegt (Betrag-Phase-Beziehung von Bode): [11]

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Wo der Betrag über ein breites Band mit der Steigung *n*·20 dB/Dek fällt, ist die Phase etwa *n*·90° (Abbildung [11.7](#fig-gain-phase)). Ein Kreis, dessen Betrag nahe ω<sub>gc</sub> mit −20 dB/Dek fällt, hat also eine große Phasenreserve, einer mit −40 dB/Dek eine kleine.

![Die Steigung des Betrags und die Phase](fig/gain-phase.de.svg)

<a id="fig-gain-phase"></a>**Abbildung 11.7** Betrag und Phase des minimalphasigen Systems (*s*+1)/(*s*(10*s*+1)(0.1*s*+1)). Während die Steigung des Betrags −20 → −40 → −20 → −40 dB/Dek durchläuft, bewegt sich die Phase zwischen −90° und −180°. Die gestrichelte Linie ist 90° × Steigung/(20 dB/Dek); je breiter ein Band konstanter Steigung, desto näher kommt sie der Phase.

Eine Nullstelle in der rechten Halbebene bei *s* = *a* fügt eine Nacheilung von 2·arctan(ω/*a*) (bis 180°) hinzu, ohne den Betrag zu ändern, und eine Totzeit *L* eine Nacheilung von ω*L*. Beide verringern die Phasenreserve umso mehr, je schneller der Kreis gemacht wird (je höher ω<sub>gc</sub>), was die erreichbare Schnelligkeit begrenzt (Abschnitt [10.5](#105-übung-5-eine-nichtminimalphasige-strecke-und-die-grenze-der-schnelligkeit)).

- **Im Simulator**: der Reiter **Verstärkung und Phase** des Bode-Diagramms (Abschnitt [5.7](#57-bode-diagramm), Abbildung [5.11](#fig-bode-gainphase)) und das physikalische Modell **Nichtminimalphasig (inverses Verhalten)**.

### 11.9 Von Hand gelöste und im Simulator geprüfte Beispiele

Lehrbuchaufgaben, von Hand gelöst, mit den Rechenschritten und dem Weg, die Antwort im Simulator zu prüfen.

#### Beispiel 1: das Routh–Hurwitz-Kriterium

*P*(*s*) = 1/(*s*+1)<sup>3</sup>, *C*(*s*) = *K* (P-Regler). Die charakteristische Gleichung ist $(s+1)^3+K=s^3+3s^2+3s+(1+K)=0$, mit der Routh-Tabelle in Tabelle [11.5](#tab-routh-table-example-1).

| Zeile | Erste Spalte | Zweite Spalte |
|---|---|---|
| *s*<sup>3</sup> | 1 | 3 |
| *s*<sup>2</sup> | 3 | 1 + *K* |
| *s*<sup>1</sup> | (3·3 − 1·(1+*K*))/3 = (8 − *K*)/3 | 0 |
| *s*<sup>0</sup> | 1 + *K* | |

<a id="tab-routh-table-example-1"></a>**Tabelle 11.5** Die Routh-Tabelle von Beispiel 1

Die erste Spalte ist für −1 < *K* < 8 durchweg positiv, dem stabilen Bereich. Bei *K* = 8 wird die Zeile *s*<sup>1</sup> null, und die Hilfsgleichung $3s^2+9=0$ ergibt die Pole auf der imaginären Achse, $s=\pm j\sqrt3$.

Kontrolle: Wählen Sie die Strecke **PT3-Glied (gleiche Zeitkonstanten)** (*K* = 1, *T* = 1) und den **P-Regler** und zeigen Sie das Feld **Routh–Hurwitz-Kriterium** an. Mit *K*<sub>P</sub> = 2 ist die erste Spalte 1, 3, 2, 3 (Abbildung [5.6](#fig-routh)), und der Bereich des Verstärkungsfaktors 0 < *k* < 4, also *K*<sub>P</sub> < 8, wird angezeigt. Mit *K*<sub>P</sub> = 8 schwingt die Zeitantwort dauernd mit der Periode 2π/√3 ≈ 3.63 s.

#### Beispiel 2: bleibende Regelabweichung

*L*(*s*) = 2/(*s*(*s*+1)) hat einen Pol im Ursprung, ist also vom Typ 1, mit $K_v=\lim_{s\to0}s\cdot2/(s(s+1))=2$. Die Wurzeln der charakteristischen Gleichung des geschlossenen Kreises *s*<sup>2</sup> + *s* + 2 = 0 liegen in der linken Halbebene, der Kreis ist also stabil: Die bleibende Regelabweichung ist 0 für einen Einheitssprung und 1/*K*<sub>v</sub> = 0.5 für eine Einheitsrampe.

Kontrolle: Wählen Sie die Strecke **Integrator + PT1-Glied** (*K* = 1, *T* = 1) und den **P-Regler** (*K*<sub>P</sub> = 2) und zeigen Sie das Feld **Bleibende Regelabweichung** an (Abbildung [5.7](#fig-sse)). Mit einer Führungsgröße **Rampe (konstante Geschwindigkeit)** nähert sich auch die Regelabweichung der Zeitantwort 0.5 (Abbildung [11.3](#fig-ramp)).

#### Beispiel 3: Phasenreserve und die Antwort zweiter Ordnung

*L*(*s*) = 1/(*s*(*s*+1)). Die Durchtrittsfrequenz erfüllt \|*L*(*j*ω)\| = 1, also $\omega^2(\omega^2+1)=1$, daher $\omega^2=(\sqrt5-1)/2$ und ω<sub>gc</sub> = 0.786 rad/s. Die Phase ist $\angle L=-90^\circ-\arctan\omega$, also

$$
\mathrm{PM}=180^\circ-90^\circ-\arctan0.786=51.8^\circ
$$

Der geschlossene Kreis $1/(s^2+s+1)$ hat ω<sub>n</sub> = 1 und ζ = 0.5, also *M*<sub>p</sub> = 16.3 %, *t*<sub>p</sub> = π/√0.75 = 3.63 s und *t*<sub>s</sub> ≈ 4/(0.5·1) = 8 s (die Zeile ζ = 0.5 von Tabelle [11.2](#tab-damping-ratio-second-order)).

Kontrolle: Wählen Sie die Strecke **Integrator + PT1-Glied** (*K* = 1, *T* = 1) und den **P-Regler** (*K*<sub>P</sub> = 1); der Reiter **Stabilitätsreserven** des Bode-Diagramms zeigt die Phasenreserve von 51.8° bei ω<sub>gc</sub> = 0.786 rad/s, und der Reiter **Frequenz- und Zeitverhalten** Überschwingen und Ausregelzeit (Abbildung [5.10](#fig-bode-freqtime)).

#### Beispiel 4: Asymptoten des Bode-Diagramms und die Phasenreserve

*L*(*s*) = 10/((*s*+1)(0.1*s*+1)). Der Betrag bei tiefen Frequenzen ist 20 log<sub>10</sub>10 = 20 dB, er fällt ab der Knickstelle bei 1 rad/s mit −20 dB/Dek und ab der Knickstelle bei 10 rad/s mit −40 dB/Dek. Die Asymptote ergibt 20 − 20 = 0 dB bei ω = 10, der wahre Betrag ist aber

$$
\lvert L(j10)\rvert=\frac{10}{\sqrt{1+100}\sqrt{1+1}}=0.704\ (-3.05\ \mathrm{dB})
$$

was die Abweichung an einer Knickstelle zeigt. Die exakte Durchtrittsfrequenz aus $(1+\omega^2)(1+0.01\omega^2)=100$ ist ω<sub>gc</sub> = 7.82 rad/s, wo die Phase $-\arctan7.82-\arctan0.782=-120.7^\circ$ beträgt, also PM = 59.3°. Das System ist zweiter Ordnung, die Phase erreicht also nie −180°, und die Amplitudenreserve ist unendlich.

Kontrolle: Wählen Sie die Strecke **Übertragungsfunktion eingeben** mit dem Zähler `10`, dem Nenner `(s+1)(0.1s+1)` und der Totzeit 0, und den **P-Regler** (*K*<sub>P</sub> = 1); wählen Sie **Asymptoten von L** und **Faktoren der Asymptoten** im Bode-Diagramm (Abbildung [5.8](#fig-bode-asym)). Der Reiter **Stabilitätsreserven** zeigt die Phasenreserve von 59.3°.

#### Häufige Fehler

| Fehler | Tatsächlich |
|---|---|
| Die Stabilität nach den Polen des offenen Kreises *L* beurteilen | Die Stabilität bestimmen die Pole des geschlossenen Kreises (Wurzeln von 1 + *L* = 0); die Rückführung kann eine instabile Strecke stabilisieren (Abschnitt [10.4](#104-übung-4-eine-instabile-strecke-stabilisieren)) |
| Erwarten, dass eine höhere Verstärkung den Kreis immer schneller und genauer macht | Die Phasenreserve sinkt, die Antwort schwingt, und schließlich wird der Kreis instabil (Abschnitte [10.1](#101-übung-1-pid-regelung-einer-strecke-dritter-ordnung), [11.5](#115-stabilitätsreserven-und-empfindlichkeit)) |
| Die Formeln der bleibenden Regelabweichung für einen instabilen Kreis verwenden | Der Endwertsatz gilt nur, wenn der geschlossene Kreis stabil ist |
| Die Formeln zweiter Ordnung auf jedes System höherer Ordnung anwenden | Sie nähern es nur an, wenn die dominanten Pole bestimmend sind und keine Nullstelle in der Nähe liegt (Abbildung [5.3](#fig-time-so2)) |
| Die Phasenreserve abseits der Durchtrittsfrequenz ablesen | PM ist die Phase bei der Frequenz, bei der \|*L*\| = 1 (0 dB) |
| Eine Totzeit im Betrag des Bode-Diagramms suchen | Eine Totzeit ändert den Betrag nicht; sie lässt nur die Phase nacheilen (Tabelle [11.4](#tab-bode-plots-factors)) |

<a id="tab-common-mistakes"></a>**Tabelle 11.6** Häufige Fehler

## 12. Den Simulator im Unterricht einsetzen

### 12.1 In der Vorlesung

- Die Diagramme ändern sich, während ein Schieberegler bewegt wird; so lässt sich der Zusammenhang zwischen einem Parameter und der Antwort vor den Studierenden zeigen. Am Beamer zeigen Sie mit **Ansicht › Anordnung** nur die nötigen Diagramme, und zwar groß.
- **Aktuelle Antwort festhalten** bewahrt die frühere Antwort, um die Wirkung einer Änderung zu erklären.
- Der Simulator zeigt dieselben Größen wie die Theorie (Kapitel [11](#11-grundlagen-der-regelungstechnik-und-der-simulator)) — Phasenreserve, Fehlerkonstanten, Routh-Tabelle, *Z* = *N* + *P* —, sodass Rechnungen an der Tafel sofort geprüft werden können.

### 12.2 Übungen und Aufgaben stellen

- Speichern Sie die Einstellungen mit Aufgabe und Notiz als **Szenario** und verteilen Sie es als Link oder Datei (Abschnitt [9.2](#92-im-unterricht-verteilen)).
- **Übungen zur Selbstkontrolle** und die **Schätzübung** geben allen dieselbe Aufgabe über Art und Nummer; die Studierenden lernen mit **Prüfen** und **Lösungsschritte zeigen**.
- **Entwurfsaufgaben** unterscheiden sich je nach Nummer in Strecke und Vorgaben; weist man jedem Studierenden eine Nummer zu, hat jeder eine eigene Aufgabe. Der Simulator bewertet sie, und die Studierenden können ihr Ergebnis als Szenario speichern und abgeben.

### 12.3 Ein Kursplan

Tabelle [12.1](#tab-course-plan) schlägt für jede Woche eines Kurses in klassischer Regelungstechnik Funktionen vor.

| Woche | Thema | Funktionen |
|---|---|---|
| 1 | Die Idee der Rückführung | Blockschaltbild, Zeitantwort, Vergleich mit der Strecke allein |
| 2 | Übertragungsfunktionen und Blockschaltbilder | Eingabe von Übertragungsfunktionen, Übertragungsfunktionen des Kreises, physikalische Modelle, Übungen zur Übertragungsfunktion eines physikalischen Modells und zur Umformung von Blockschaltbildern |
| 3 | Antworten erster und zweiter Ordnung | PT1- und PT2-Glieder, Näherung 2. Ordnung, physikalische Modelle, Schätzübung (Sprungantwort) |
| 4 | Pole und Antwort | Pol-Nullstellen-Diagramm, Moden, Ziehen von Polen, Übungen zu Polen und Sprungantworten und zur Partialbruchzerlegung |
| 5 | Stabilitätskriterien | Routh–Hurwitz, Übung zur Routh-Tabelle, instabile Strecken (Übung 4; Magnetschwebe und inverses Pendel, Übungen 7 und 8) |
| 6 | Bleibende Regelabweichung | Feld der bleibenden Regelabweichung, Arten der Führungsgröße, Übung zur bleibenden Regelabweichung, eine Strecke vom Typ 1 (Gleichstrommotor, Übung 6) |
| 7 | Frequenzgang | Bode-Diagramm, Sinuseingang, Asymptoten, Übungen zur Sinusantwort und zu den Asymptoten, Schätzübung (Bode-Diagramm) |
| 8 | Nyquist-Kriterium | Nyquist-Diagramm, Abbildung der Kontur, Nyquist-Übung |
| 9 | Stabilitätsreserven | Stabilitätsreserven, Nichols-Diagramm, Frequenz- und Zeitverhalten, Übung zu den Reserven |
| 10 | Wurzelortskurve | Wurzelortskurve, Konstruktionsregeln, Parameter-Wurzelortskurve, Übungen zu den Konstruktionsregeln und zur Verstärkung auf der Kurve |
| 11 | PID-Regelung | PID, automatische Einstellung, Parametervariation (Übungen 1 und 2), Pol-Nullstellen-Kürzung (Wasserbehälter, Übung 9), Entwurfsaufgaben „Störunterdrückung“ und „Stabilisierung einer instabilen Strecke“ |
| 12 | Entwurf von Korrekturgliedern | Entwurf von Lead- und Lag-Gliedern (Frequenzgang und Wurzelortskurve), Entwurfsaufgabe „Lead- und Lag-Glied“ |
| 13 | Zwei Freiheitsgrade und Vorsteuerung | PID mit zwei Freiheitsgraden (Übung 3), Vorsteuerung und Kaskade, Entwurfsaufgabe „Regelung mit zwei Freiheitsgraden“ |
| 14 | Grenzen der Regelung | Totzeit, Nichtminimalphasigkeit, Verstärkung und Phase (Übung 5), Sättigung und Anti-Windup, Entwurfsaufgabe „Sättigung und Anti-Windup“ |
| 15 | Abschließende Entwurfsübung | Entwurfsaufgaben, Entwurfsvorgaben |

<a id="tab-course-plan"></a>**Tabelle 12.1** Ein Kursplan

## 13. Sprache, Smartphones, Tastatur und Daten

- **Sprache**: Wählen Sie oben rechts Japanisch, Englisch, Chinesisch, Koreanisch, Thailändisch, Französisch, Deutsch, Spanisch, Portugiesisch oder Russisch; die Wahl wird gespeichert.
- **Schmale Bildschirme**: Die Felder stehen in einer Spalte, und die Menüs verlieren ihre Symbole. Auf Smartphones wechselt die Leiste unten zwischen **Einstellungen** und **Diagramme**.
- **Tastatur**: Alle Menüs, Griffe und Schaltflächen lassen sich mit der Tastatur bedienen. In einem Menü bewegen <span class="kbd">↑</span> <span class="kbd">↓</span>, und <span class="kbd">Enter</span> wählt aus; <span class="kbd">Esc</span> schließt ein Menü oder das Handbuch.
- **Daten**: Die Berechnung läuft im Browser, und der Simulator sendet keine Einstellungen oder Ergebnisse irgendwohin. Gespeicherte Szenarien, Anordnung und Sprache werden nur in diesem Browser aufbewahrt. Beim Öffnen der Seite lädt der Browser Schriften von Google Fonts und MathJax (für die Formeln) von jsDelivr; wie bei jeder Webseite sehen diese Dienste und der Server der Seite die IP-Adresse und die Art des Browsers, aber nicht die Einstellungen. Ein mit **Link kopieren** erzeugter Link setzt die Einstellungen hinter `#` in die Adresse, einen Teil, den der Browser nicht an den Server sendet.

## 14. Numerische Genauigkeit

Die Ergebnisse stammen aus numerischer Berechnung und enthalten kleine Fehler. Verglichen mit exakten Lösungen oder mit auf anderem Weg weit genauer berechneten Werten bleiben die Fehler innerhalb dieser Grenzen.

- **Zeitantwort** (Zustandsraum, exakt diskretisiert mit der Matrixexponentialfunktion [15]): Ein linearer Regelkreis (ohne Totzeit, Sättigung und Rauschen; Sprung, Rampe, Parabel oder Sinus als Führungsgröße) wird exakt gelöst, nur mit Rundungsfehlern, und Überschwingen, Anstiegs- und Ausregelzeit werden exakt zwischen den aufgezeichneten Punkten bestimmt. Andere Regelkreise: etwa 0.3 % der Größe der Antwort (Überschwingen auf 0.1 Prozentpunkte, Anstiegs- und Ausregelzeit auf 0.5 % genau), bei schwach gedämpften Kreisen mit einem Zeitschritt proportional zu ζ verkleinert.
- **Bode- und Nyquist-Diagramm**: direkt aus der Übertragungsfunktion berechnet (Totzeit exakt). Phasen- und Amplitudenreserve und die Bandbreite werden exakt zwischen den Frequenzpunkten bestimmt (nur Rundungsfehler), Ms mit einem relativen Fehler unter 10<sup>−6</sup>. Die Ergebnisse stimmen mit python-control überein.
- **Pole und Nullstellen** (das Durand–Kerner-Verfahren [16]): auf 10<sup>−9</sup> genau, wenn sie verschieden sind. Ein Pol der Vielfachheit *k* lässt sich nur auf einige 10<sup>−16/*k*</sup> genau finden (2×10<sup>−5</sup> für einen dreifachen Pol), eine Grenze des Problems selbst, nicht des Verfahrens.
- **Totzeit**: Zeit- und Frequenzantwort verwenden die exakte Verzögerung. Pole und Wurzelortskurve verwenden die Padé-Näherung dritter Ordnung [34]; für *L*/*T* ≤ 3 liegen die Hauptpole auf etwa 10<sup>−3</sup> genau.
- **Analysen des Kreises**: der stabile Bereich von *k* (Routh–Hurwitz und Wurzelortskurve), bleibende Regelabweichungen, Nyquist-Umläufe, Asymptoten und die Konstruktionsregeln der Wurzelortskurve stimmen auf 10<sup>−9</sup> mit den exakten Werten überein (mit Totzeit verwendet der stabile Bereich von *k* die Padé-Näherung). Die Maxima von Mt und \|*G*<sub>yd</sub>\| sind auf 10<sup>−5</sup> und die Bandbreite auf 2×10<sup>−4</sup> genau (relativ).

Hinweis: Die Antwort wird an 4000 Punkten über die Simulationsdauer aufgezeichnet; Änderungen, die viel schneller als (Simulationsdauer)/4000 sind, gehen daher verloren; verkürzen Sie dann die Simulationsdauer. Auch das gezeichnete *u* wird an diesen Punkten genommen, sodass eine sehr kurze Spitze (etwa der D-Stoß, der in etwa 1/*N* abklingt) niedriger aussehen kann, als sie ist.

Verfahren und alle Ergebnisse stehen in [ACCURACY.md](https://github.com/m-koga/sigmaomega/blob/main/ACCURACY.md) auf GitHub.

## 15. Geschwindigkeit

Alle Berechnungen laufen bei jeder Änderung im Browser. Gemessen in Chrome auf einem gewöhnlichen Computer und mit 4-fach verlangsamtem Prozessor (etwa ein Smartphone):

- **Öffnen der Seite**: Nach dem Herunterladen (etwa 1.4 MB, beim ersten Mal zusätzlich 0.7 MB für die Formeln) erscheinen die Diagramme nach etwa 0.33 s (1.3 s verlangsamt), die Formeln etwas später.
- **Einen Wert ändern**: Alle Berechnungen und Zeichnungen neu auszuführen dauert 4–23 ms mit den anfangs gezeigten Diagrammen, 31–60 ms mit allen Diagrammen (0.16–0.28 s verlangsamt): Es wirkt unmittelbar.
- **Einen Schieberegler ziehen**: Die Diagramme folgen etwa 20–30-mal pro Sekunde (5–7 verlangsamt), jedes Mal mit vollständigen Ergebnissen.
- **Parametervariation**: Eine Änderung berechnet alle 8 Werte in 0.06–0.22 s (verlangsamt bis etwa 1 s).
- **Sprache wechseln**: schreibt alle Texte der Seite neu, in etwa 0.15 s (0.7 s verlangsamt).

Die Arbeit einer Änderung hat Obergrenzen (höchstens 400 000 Zeitschritte, 2400 Frequenzen und 8 Variationswerte), sodass die Seite nie lange stehen bleibt. Blenden Sie auf einem langsamen Gerät nicht genutzte Diagramme aus (das Pol-Nullstellen-Diagramm mit der Wurzelortskurve ist das aufwendigste) und schalten Sie die Parametervariation aus, während Sie Schieberegler bewegen.

Verfahren und alle Ergebnisse stehen in [PERFORMANCE.md](https://github.com/m-koga/sigmaomega/blob/main/PERFORMANCE.md) auf GitHub.

## 16. Fehlerbehebung

**Keine Kennwerte, und die Kurven laufen aus dem Diagramm**  
Der geschlossene Kreis ist instabil, und die Antwort divergiert. Senken Sie die Verstärkung oder prüfen Sie das Pol-Nullstellen-Diagramm und den stabilen Bereich von *k*.

**Nur ein Teil einer Kurve ist sichtbar**  
Das Diagramm ist vielleicht vergrößert: Drücken Sie **Einpassen** oder doppelklicken Sie darauf. Prüfen Sie beim Bode-Diagramm auch, ob der Frequenzbereich von Hand eingestellt wurde (**auto** stellt ihn zurück).

**Eine Übertragungsfunktion wird nicht angenommen**  
Lesen Sie die Meldung unter dem Feld. Eine Strecke muss streng proper sein, ein Regler proper. Schreiben Sie einen idealen D-Anteil *K*<sub>D</sub>*s* mit Filter, als *K*<sub>D</sub>*s*/(τ*s*+1).

**Es wird keine Ausregelzeit angezeigt**  
Die Antwort ist innerhalb der Simulationsdauer nicht in das ±2-%-Band eingetreten. Verlängern Sie sie im Reiter **Simulationsdauer** unter der Zeitantwort.

**Das Feld der bleibenden Regelabweichung und die Simulation stimmen nicht überein**  
Die Simulation ist vielleicht zu kurz, um den stationären Zustand zu erreichen. Das Feld lässt außerdem Störung, Rauschen und Sättigung außer Acht.

**Mit Totzeit weichen Pole und Wurzelortskurve etwas ab**  
Sie verwenden die Padé-Näherung dritter Ordnung der Totzeit; Zeit- und Frequenzantwort sind exakt (Kapitel [14](#14-numerische-genauigkeit)).

**Formeln werden nicht angezeigt**  
MathJax, das die Formeln darstellt, konnte nicht aus dem Internet geladen werden. Prüfen Sie die Verbindung und öffnen Sie die Seite erneut; Berechnung und Diagramme funktionieren ohne es.

**Dateien oder Bilder werden nicht gespeichert**  
Manche Umgebungen können nicht herunterladen. Der Simulator kopiert dann in die Zwischenablage (oder zeigt, falls das nicht geht, den Text markiert zum Kopieren von Hand).

**Die Anordnung ist durcheinander**  
Verwenden Sie **Ansicht › Anordnung zurücksetzen**; die Einstellungen bleiben erhalten.

**Zu den ursprünglichen Einstellungen zurückkehren**  
Verwenden Sie **Datei › Vergleichen und zurücksetzen › Auf Standardwerte zurücksetzen**; gespeicherte Szenarien bleiben erhalten.

## 17. Funktionsübersicht

Dieses Kapitel beschreibt alle Funktionen des Simulators nach Menü und Ort auf dem Bildschirm, in Tabellen gleicher Form. Die Spalten sind:

- **Funktion**: der Name auf dem Bildschirm (fett) und wo er steht; ①②… sind die Nummern in der Abbildung am Anfang jedes Abschnitts.
- **Was sie tut**: wozu die Funktion dient.
- **Bedienung**: die Schritte.
- **Worauf achten**: was man bei der Benutzung prüft, und der Lernpunkt, mit dem Abschnitt, der ihn ausführlich erklärt.

Um eine Funktion nach dem zu finden, was Sie tun möchten, verwenden Sie die Tabelle in Abschnitt [17.9](#179-eine-funktion-nach-dem-finden-was-man-tun-möchte).

### 17.1 Der Bildschirm und die Kopfzeile

![Der Bildschirm und die Kopfzeile](img/ref-header.de.webp)

<a id="fig-ref-header"></a>**Abbildung 17.1** Der Bildschirm mit dem geladenen Szenario „Übung: PID-Regelung einer Strecke dritter Ordnung“. Nummern: ① Sprache, ② Version, ③ Hilfe, ④ Einstellungsbereich, ⑤ Aufgabenbanner.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Sprache** (oben rechts) | Wählt die Sprache des Bildschirms unter 10 | Im Menü oben rechts wählen; die Wahl wird gespeichert | Auch praktisch, um einen Begriff auf Japanisch nachzusehen (Anhang [D](#anhang-d-glossar)) |
| ② **Version** (oben rechts) | Öffnet das Änderungsprotokoll | Die Versionsnummer drücken | Neue Funktionen und Korrekturen |
| ③ **Hilfe** (rechtes Ende der Menüleiste) | Öffnet das Benutzerhandbuch in der App | Drücken: ein Dialog mit Inhaltsverzeichnis öffnet sich; <span class="kbd">Esc</span> schließt ihn | Eine Kurzform dieses Handbuchs, mit den Schritten der vier Übungen |
| ④ **Einstellungen**-Bereich (links) | Zeigt die gewählte Karte | **≪** klappt ihn ein, **≫** öffnet ihn, **⇔** verbreitert ihn auf die halbe Fensterbreite; den rechten Rand ziehen, um die Größe zu ändern | Das Menü der Karte ist rot unterstrichen |
| ⑤ **Aufgabenbanner** (über den Diagrammen) | Zeigt Name und Aufgabe oder Notiz eines geladenen Szenarios | Erscheint beim Laden eines Szenarios; **×** schließt es | Die Bedingungen einer im Unterricht gestellten Aufgabe |
| **Schmale Bildschirme** (Smartphones) | Stellt die Felder in eine Spalte | Mit **Aufbau** und **Diagramme** in der Leiste unten umschalten | Einstellungen und Diagramme abwechselnd auf einem hohen Bildschirm |
| **Als App installieren** | Öffnet den Simulator vom Startbildschirm oder Desktop | Auf der GitHub-Pages-Seite „Zum Startbildschirm hinzufügen“ oder „Installieren“ des Browsers | Auch installiert wird die Seite aus dem Internet geöffnet; offline eine heruntergeladene `index.html` öffnen (Abschnitt [1.3](#13-voraussetzungen-und-öffnen-des-simulators)) |
| **Tastatur** | Funktioniert ohne Maus | Menüs mit <span class="kbd">↑</span> <span class="kbd">↓</span> und <span class="kbd">Enter</span>, Griffe mit den Pfeiltasten, <span class="kbd">Esc</span> schließt | Alle Menüs, Griffe und Schaltflächen |

<a id="tab-features-screen-header"></a>**Tabelle 17.1** Funktionen des Bildschirms und der Kopfzeile

### 17.2 Menü „Datei“

![Menü „Datei“](img/ref-file.de.webp)

<a id="fig-ref-file"></a>**Abbildung 17.2** Die Karte „Speichern und laden“ (Menü **Datei**). Nummern: ① Name und Aufgabe oder Notiz, ② In diesem Browser speichern, ③ Als Text kopieren, ④ Link kopieren, ⑤ In Datei speichern, ⑥ Auch die Anordnung speichern, ⑦ Listen der gespeicherten Szenarien und der Beispiele.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Speichern und laden › Name, Aufgabe oder Notiz** | Gibt einem Szenario einen Namen und einen Text, der beim Laden erscheint | Eingeben, dann eine Speichern-Schaltfläche drücken | Aufgabe oder Notiz erscheint über den Diagrammen (17.1) |
| ② **In diesem Browser speichern** | Speichert die aktuellen Einstellungen in diesem Browser als Szenario | Drücken: Das Szenario kommt in die Liste darunter; dort **Laden** oder löschen | Wird nicht in einen anderen Browser oder auf ein anderes Gerät übertragen |
| ③ **Als Text kopieren** / **Aus Text laden** | Gibt die Einstellungen als Text weiter | Den kopierten Text in eine Nachricht einfügen; der Empfänger fügt ihn in das Feld ein und drückt **Aus Text laden** | Praktisch für kurze Einstellungen (Abschnitt [9.2](#92-im-unterricht-verteilen)) |
| ④ **Link kopieren** | Erzeugt einen Link, der die Seite mit den Einstellungen öffnet | Drücken und den Link teilen | Die Einstellungen stehen hinter `#` in der Adresse und werden nicht an den Server gesendet |
| ⑤ **In Datei speichern** / **Aus Datei laden** | Bewahrt Szenarien als .json-Datei auf oder verteilt sie | Die gespeicherte Datei verteilen; mit **Aus Datei laden** laden | Mehrere Szenarien passen in eine Datei |
| ⑥ **Auch die Anordnung speichern** / **Beim Laden die im Szenario gespeicherte Anordnung übernehmen** | Nimmt die gezeigten Diagramme und ihre Anordnung in das Szenario auf | Vor dem Speichern ankreuzen; beim Laden wählen, ob sie übernommen wird | Um im Unterricht denselben Bildschirm zu verteilen |
| ⑦ Liste **Beispiele** | Lädt die vier Übungsszenarien | **Laden** drücken | Werden in den Schritten von Kapitel [10](#10-die-übungen-ausprobieren) verwendet |
| **Vergleichen und zurücksetzen › Aktuelle Antwort festhalten** | Behält die aktuelle Antwort als graue Linie (bis zu 4) | Drücken, dann eine Einstellung ändern | Vorher und nachher im selben Diagramm (Abschnitt [7.6](#76-antworten-vergleichen)) |
| **Festgehaltene löschen** | Entfernt die festgehaltenen Linien | Drücken | |
| **Auf Standardwerte zurücksetzen** | Setzt alle Einstellungen auf die ursprünglichen zurück | Drücken | Gespeicherte Szenarien bleiben erhalten |

<a id="tab-features-menu-file"></a>**Tabelle 17.2** Funktionen des Menüs „Datei“

### 17.3 Menü „Diagramme“

![Menü „Diagramme“](img/ref-panels.de.webp)

<a id="fig-ref-panels"></a>**Abbildung 17.3** Das geöffnete Menü **Diagramme**; ✓ kennzeichnet die gezeigten Felder. Nummern: ① Blockschaltbild, ② Zeitantwort, ③ Übertragungsfunktionen, ④ Übertragungsfunktionen des Regelkreises, ⑤ Pole und Nullstellen, ⑥ Bode-Diagramm, ⑦ Nyquist-Diagramm, ⑧ Nichols-Diagramm, ⑨ Pol-Nullstellen-Diagramm, ⑩ Alle.

Zeigt oder verbirgt die Felder; mehrere lassen sich nacheinander wählen, und ⑩ **Alle** zeigt jedes Feld der Liste.

| Feld | Was es tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Blockschaltbild** | Zeigt die Struktur des aktuellen Kreises | Oben rechts zwischen **Regelkreis** und **Strecke allein** umschalten | Sättigung, Störung und Rauschen werden nur gezeichnet, wenn sie verwendet werden (Abschnitt [5.1](#51-blockschaltbild)) |
| ② **Zeitantwort** (Ausgang und Führungsgröße, Stellgröße) | Zeigt *y*, *r*, *u* über der Zeit mit den Kennwerten der Antwort | Die Reiter darunter schalten zwischen Kennwerten, Näherung 2. Ordnung, Moden, Simulationsdauer und Anzeige um | Überschwingen und Ausregelzeit (Abschnitt [5.2](#52-zeitantwort)) |
| ③ **Übertragungsfunktionen P(s), C(s)** | Zeigt die Formeln von Strecke und Regler | **MATLAB** und **Python** kopieren sie als Code | In Parametern und mit ihren Werten |
| ④ **Übertragungsfunktionen des Regelkreises** | Zeigt die Formeln von *L*, *S*, *T*, *G*<sub>yr</sub>, *G*<sub>yd</sub> | Mit den Schaltflächen des Felds wählen | Der Nenner ist das charakteristische Polynom (Abschnitt [5.3](#53-übertragungsfunktionen-und-übertragungsfunktionen-des-regelkreises)) |
| ⑤ **Pole und Nullstellen** | Zeigt eine Tabelle der Pole und Nullstellen der gewählten Übertragungsfunktion | Mit den Schaltflächen des Felds wählen | Pole in der rechten Halbebene in Rot |
| **Routh–Hurwitz-Kriterium** | Zeigt die Routh-Tabelle und den stabilen Bereich von *k* | Wird unten im Menü **Analyse & Entwurf** eingeblendet | Die Vorzeichenwechsel der ersten Spalte (Abschnitt [5.5](#55-routhhurwitz-kriterium)) |
| **Bleibende Regelabweichung** | Zeigt Typ des Systems, Fehlerkonstanten und bleibende Regelabweichungen | Wird unten im Menü **Analyse & Entwurf** eingeblendet | Gilt nur für einen stabilen geschlossenen Kreis (Abschnitt [5.6](#56-bleibende-regelabweichung)) |
| ⑥ **Bode-Diagramm** | Zeigt Betrag, Phase und Stabilitätsreserven | Die Reiter darunter schalten zwischen Kurven, Reserven, Sinuseingang und mehr um | Phasen- und Amplitudenreserve (Abschnitt [5.7](#57-bode-diagramm)) |
| ⑦ **Nyquist-Diagramm** | Zeigt *L*(*j*ω) gegenüber −1 | Die Reiter darunter schalten zwischen dem Kriterium und der Abbildung der Kontur um | *Z* = *N* + *P* (Abschnitt [5.8](#58-nyquist-diagramm)) |
| ⑧ **Nichols-Diagramm** | Zeigt den Betrag über der Phase mit den M-Linien | Nahe −180° und 0 dB vergrößern | Die Resonanzüberhöhung *M*<sub>t</sub> (Abschnitt [5.9](#59-nichols-diagramm)) |
| ⑨ **Pol-Nullstellen-Diagramm** | Zeigt die Pole des geschlossenen Kreises und die Wurzelortskurve | Die Reiter darunter schalten zwischen Anzeigeelementen, Stabilität, WOK-Regeln und mehr um | Ob die Pole in der linken Halbebene liegen (Abschnitt [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve)) |

<a id="tab-panels"></a>**Tabelle 17.3** Die Felder

### 17.4 Menü „Systemaufbau“

![Menü „Systemaufbau“](img/ref-system.de.webp)

<a id="fig-ref-system"></a>**Abbildung 17.4** Das geöffnete Menü **Systemaufbau**; die Wahl eines Eintrags zeigt seine Karte im Einstellungsbereich. Nummern: ① Strecke, ② Regler, ③ Führungsgröße, ④ Störung, ⑤ Messrauschen, ⑥ Stellgrößenbegrenzung.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Regelstrecke P(s)** › Grundsysteme | Wählt ein PT1-Glied, PT2-Glied, PT3-Glied, PT1-Glied + Totzeit, Integrator + PT1-Glied oder ein instabiles System erster Ordnung | Im Menü wählen; die Parameter mit den Schiebereglern ändern | Formeln und Bereiche in Anhang [A](#anhang-a-regelstrecken) |
| ① **Regelstrecke P(s)** › **Physikalische Modelle** | Wählt Masse–Feder–Dämpfer, RLC-Schaltung, Gleichstrommotoren, Wasserbehälter, inverses Pendel, Magnetschwebe oder Nichtminimalphasigkeit | Aus der Gruppe unten im Menü wählen; die physikalischen Größen ändern | Abbildung, Gleichungen und Übertragungsfunktion in der Karte (Abbildung [4.2](#fig-plant-card)) |
| ① **Übertragungsfunktion eingeben** | Gibt beliebigen Zähler und Nenner ein | Als `(s+1)^2` oder `[1 3 2]` schreiben; eine Totzeit kann hinzugefügt werden | Pole, Nullstellen und Stabilität werden beim Tippen angezeigt (Abschnitt [4.2](#42-eine-übertragungsfunktion-schreiben)) |
| ② **Regler C(s)** › P, PI, PD, PID | Wählt einen Regler vom PID-Typ und seine Verstärkungen | Schieberegler oder Felder (<span class="kbd">Enter</span> nimmt auch Werte außerhalb des Bereichs an) | Der D-Anteil hat einen Filterkoeffizienten *N* (Tabelle [4.2](#tab-transfer-functions-controllers)) |
| ② **Regler C(s)** › Lead-, Lag-, Lead-Lag-Glieder | Wählt ein Korrekturglied und seine *K*<sub>c</sub>, *T*, α, β | Die Karte von Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern) kann sie auch mit **Auf den Regler anwenden** setzen | Wie ein Korrekturglied Phase hinzufügt (Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern)) |
| ② **Regler C(s)** › Übertragungsfunktion eingeben | Macht den Regler zu einer beliebigen Übertragungsfunktion | Zähler und Nenner eingeben; aus den aktuellen PID-Einstellungen umwandelbar | Er muss nur proper sein |
| ② **PI-D** | Lässt den D-Anteil nur auf den Ausgang *y* wirken | Ankreuzen (bei Reglern vom PID-Typ) | Ein Sprung der Führungsgröße erzeugt keinen D-Stoß mehr in der Stellgröße |
| ② **PID mit zwei Freiheitsgraden** | Ändert mit den Gewichten *b*, *c* nur die Antwort auf die Führungsgröße | Ankreuzen und *b*, *c* ändern | Stabilitätsreserven und Störverhalten ändern sich nicht (Abschnitt [10.3](#103-übung-3-sollwertgewichtung-pid-mit-zwei-freiheitsgraden)) |
| ③ **Führungsgröße r(t)** | Wählt Sprung, Rampe, Parabel, Trapez, Puls, Rechteck, Sinus oder Impuls | Die Art wählen und Höhe, Startzeit, Periode usw. einstellen | Formeln in Anhang [B](#anhang-b-führungssignale) |
| ④ **Störung d** › **Sprungförmige Störung hinzufügen (am Streckeneingang)** | Fügt ab einem gegebenen Zeitpunkt eine sprungförmige Störung *d* am Streckeneingang hinzu | Ankreuzen und Höhe und Zeitpunkt einstellen | Größte Abweichung und Erholzeit (Tabelle [5.1](#tab-response-metrics)) |
| ⑤ **Messrauschen n** | Fügt dem gemessenen Ausgang weißes Rauschen der Standardabweichung σ<sub>n</sub> hinzu | **Messrauschen hinzufügen (am gemessenen Ausgang)** ankreuzen und σ<sub>n</sub> einstellen | Dieselben Einstellungen ergeben jedes Mal dasselbe Rauschen |
| ⑥ **Stellgrößenbegrenzung** | Begrenzt die Stellgröße auf \|*u*\| ≤ *u*<sub>max</sub> | **Begrenzung aktivieren** ankreuzen und *u*<sub>max</sub> ändern | *u* flacht selbst bei großer Verstärkung ab |
| ⑥ **Anti-Windup** | Hält den Integrator während der Sättigung an | Die Antwort mit und ohne vergleichen | Bei Sättigung schwingt ein aufgeladener Integrator weit über |

<a id="tab-features-menu-system-setup"></a>**Tabelle 17.4** Funktionen des Menüs „Systemaufbau“

### 17.5 Menü „Analyse & Entwurf“

![Menü „Analyse & Entwurf“](img/ref-ana.de.webp)

<a id="fig-ref-ana"></a>**Abbildung 17.5** Das geöffnete Menü **Analyse & Entwurf**; die oberen fünf Einträge sind Karten, die unteren zwei blenden Felder ein oder aus. Nummern: ① Entwurfsvorgaben, ② Automatische Einstellung, ③ Entwurf von Lead- und Lag-Gliedern, ④ Vorsteuerung und Kaskadenregelung, ⑤ Parametervariation, ⑥ Routh–Hurwitz-Kriterium, ⑦ Bleibende Regelabweichung.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Entwurfsvorgaben** | Prüft Vorgaben zu Überschwingen, Ausregelzeit, Anstiegszeit, bleibender Regelabweichung, Phasenreserve, Amplitudenreserve, maximaler Empfindlichkeit und Dämpfungsgrad | Die gewünschten ankreuzen und ihre Werte eingeben; **Vorgaben in den Diagrammen anzeigen** zeichnet ihre Linien und Bereiche | Vorgaben im Zeitbereich werden nur für Sprung- und Trapez-Führungsgrößen geprüft; der Bereich im Pol-Nullstellen-Diagramm nutzt Näherungen zweiter Ordnung (Anhang [C](#anhang-c-entwurfsvorgaben)) |
| ② **Automatische Einstellung (Einstellregeln)** | Findet PID-Verstärkungen mit einer Einstellregel | Regel und Reglertyp wählen, dann **Auf den Regler anwenden** | Verschiedene Regeln ergeben sehr verschiedene Antworten (Tabelle [7.1](#tab-tuning-rules), Abschnitt [10.1](#101-übung-1-pid-regelung-einer-strecke-dritter-ordnung)) |
| ③ **Entwurf von Lead- und Lag-Gliedern** | Entwirft ein Korrekturglied über den Frequenzgang oder die Wurzelortskurve | Ziel-Phasenreserve, Verstärkung und Zuschlag (oder ζ und ω<sub>n</sub>) eingeben, die Schritte lesen, dann **Auf den Regler anwenden** | Ob die erreichte Phasenreserve das Ziel erreicht (Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern)) |
| ④ **Vorsteuerung und Kaskadenregelung** | Vergleicht eine geänderte Struktur mit der Rückführung allein | Die **Struktur** wählen und ihre Parameter ändern | Größte Abweichung, Erholzeit und IAE in der Tabelle (Abschnitt [7.4](#74-vorsteuerung-und-kaskadenregelung)) |
| ⑤ **Parametervariation** | Überlagert die Ergebnisse für bis zu 8 Werte eines Parameters | Ankreuzen und Parameter und Werte wählen; **Werte um die aktuelle Einstellung** füllt sie aus; eine Tabellenzeile drücken, um diesen Wert zu übernehmen | Überlagert in Zeitantwort, Bode- und Nyquist-Diagramm von *L* und den Polen des geschlossenen Kreises (Abschnitt [7.5](#75-parametervariation)) |
| ⑥ **Routh–Hurwitz-Kriterium** (Feld) | Bestimmt Stabilität und stabilen Bereich von *k* mit der Routh-Tabelle | Mit dem Eintrag unten im Menü eingeblendet | Beispiel 1 von Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) |
| ⑦ **Bleibende Regelabweichung** (Feld) | Bestimmt Typ des Systems und bleibende Regelabweichungen | Mit dem Eintrag unten im Menü eingeblendet | Beispiel 2 von Abschnitt [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) |

<a id="tab-features-menu-analysis-design"></a>**Tabelle 17.5** Funktionen des Menüs „Analyse & Entwurf“

### 17.6 Menü „Übungen“

![Menü „Übungen“](img/ref-exer.de.webp)

<a id="fig-ref-exer"></a>**Abbildung 17.6** Das geöffnete Menü **Übungen**: die Übungsarten nach Themen in der Reihenfolge des Lernens gruppiert, die Themen in Spalten nebeneinander (auf dem Smartphone eine Spalte, in der die Liste scrollt). Nummern: ① ein Thema, in der Reihenfolge des Lernens nummeriert, ② eine Art der Schätzübung, ③ eine Art der Übungen zur Selbstkontrolle, ④ eine Art der Entwurfsaufgaben.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① Themen (von 1. Übertragungsfunktionen und Blockschaltbilder bis 6. Reglerentwurf) | Ordnet die Übungen in der Reihenfolge, in der sie gelernt werden | Vom ersten Thema an abarbeiten | Der Kursplan in Tabelle [12.1](#tab-course-plan) |
| ② **Schätzübung** (die Strecke aus ihrer Sprungantwort oder ihrem Bode-Diagramm schätzen) | Schätzt die Parameter einer verborgenen Strecke, abgelesen aus einem Diagramm | Die **Nummer der Übung** wählen, die Schätzwerte eingeben und **Prüfen** drücken | ✓ innerhalb 10 %; wie man schätzt, in Abschnitt [8.1](#81-schätzübung) |
| ③ **Übungen zur Selbstkontrolle** (13 Arten) | Aufgaben zu physikalischen Modellen, Blockschaltbildern, Systemen zweiter Ordnung, Polen und Antworten, Partialbrüchen, Routh-Tabellen, bleibenden Regelabweichungen, Sinuseingängen, Bode-Asymptoten, Nyquist, Reserven, Wurzelortskurven und der Verstärkung auf der Kurve | Art und Nummer wählen, die Antworten eingeben und **Prüfen** drücken | **Lösungsschritte zeigen** gibt die Lösung Schritt für Schritt (Tabelle [8.2](#tab-kinds-self-check-exercise)) |
| ④ **Entwurfsaufgaben** (7 Arten) | Einen Regler für Strecke und Vorgaben einer Nummer entwerfen | **Aufgabe einrichten** → den Regler einstellen → **Bewerten** | **Beispielentwurf zeigen** gibt einen Referenzentwurf (Abschnitt [8.3](#83-entwurfsaufgaben)) |
| **Nummer der Übung**, **Neue Übung** | Legt die Aufgabe über eine Nummer fest | Eine Nummer eingeben oder mit **Neue Übung** zufällig wählen | Dieselbe Nummer gibt allen dieselbe Aufgabe |
| **Diese Strecke verwenden** | Macht das System der Übung zur Strecke des Simulators | Nach dem Prüfen drücken | Die Antwort lässt sich in den anderen Diagrammen prüfen |

<a id="tab-features-menu-exercises"></a>**Tabelle 17.6** Funktionen des Menüs „Übungen“

### 17.7 Menü „Ansicht“

![Menü „Ansicht“](img/ref-view.de.webp)

<a id="fig-ref-view"></a>**Abbildung 17.7** Das geöffnete Menü **Ansicht**; ✓ kennzeichnet die aktuelle Wahl. Nummern: ① eine Spalte (zwei Spalten und eine Zeile ebenso), ② Frei, ③ Zeilen, ④ Kennwerte, ⑤ Anordnung zurücksetzen.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① **Anordnung** › eine Spalte, zwei Spalten, eine Zeile | Das Blockschaltbild oben über die ganze Breite, die übrigen Felder darunter | Einfach wählen | Eine Spalte oder eine Zeile ist am Beamer gut lesbar |
| ② **Anordnung** › **Frei (ziehen ⠿)** | Ordnet die Felder frei in bis zu 4 Spalten an | Das **⠿** eines Felds oder seinen Titel ziehen | Zu vergleichende Diagramme nebeneinander stellen |
| ③ **Anordnung** › **Zeilen (ziehen ⠿)** | 1 bis 3 Felder nebeneinander in jeder Zeile | **⠿** in eine andere Zeile ziehen | Die Felder einer Zeile sind gleich hoch |
| ④ **Kennwerte** › **Karten**, **Tabelle** | Zeigt die Kennwerte der Antwort als Karten oder Tabelle | Einfach wählen | Eine Tabelle eignet sich, um viele Kennwerte auf einen Blick zu sehen |
| ⑤ **Anordnung zurücksetzen** | Setzt Anordnung und Größen der Diagramme auf die ursprünglichen zurück | Drücken | Die Einstellungen bleiben |

<a id="tab-features-menu-view-settings"></a>**Tabelle 17.7** Funktionen des Menüs „Ansicht“

### 17.8 Arbeiten in den Diagrammfeldern

![Arbeiten in den Diagrammfeldern](img/ref-plot.de.webp)

<a id="fig-ref-plot"></a>**Abbildung 17.8** Das Feld des Pol-Nullstellen-Diagramms mit dem Zeiger über dem Diagramm. Nummern: ① Zoom-, Einpassen- und PNG-Schaltflächen, ② Daten speichern (CSV), ③ ⠿ (verschiebt das Feld), ④ Reiter darunter, ⑤ Anzeigeelemente des Reiters „Anzeige“.

Die allen Diagrammen gemeinsamen Bedienungen sowie die Anzeigeelemente und Reiter jedes Felds.

| Funktion | Was sie tut | Bedienung | Worauf achten |
|---|---|---|---|
| ① Zoomen und verschieben | Einen Teil eines Diagramms genau ansehen | Mausrad (<span class="kbd">Umschalt</span>: nur horizontal, <span class="kbd">Alt</span>: nur vertikal), ziehen zum Verschieben, Doppelklick zum **Einpassen** | Die Schaltflächen **＋**, **−**, **Einpassen** und **PNG** erscheinen beim Überfahren |
| Werte ablesen | Liest den Wert einer Kurve ab | Mit dem Zeiger über die Kurve fahren | Dient zum Ablesen von Diagrammen in den Übungen |
| ② **Daten speichern (CSV)**, **PNG** | Speichert Daten und Bilder | Die Schaltflächen im Titel des Felds drücken | Wird in die Zwischenablage kopiert, wo keine Dateien gespeichert werden können |
| **MATLAB**, **Python** | Kopiert die Übertragungsfunktionen als Code | Die Schaltflächen der Felder mit Übertragungsfunktionen drücken | Für Berichte und andere Werkzeuge (Abschnitt [6.3](#63-daten-und-bilder-speichern)) |
| ③ **⠿**, **×**, unterer Rand | Verschiebt, verbirgt oder vergrößert ein Feld | Ziehen, **×**, den unteren Rand ziehen (Doppelklick: ursprüngliche Höhe) | Das letzte Feld lässt sich nicht verbergen |
| Reiter **Anzeige** der Zeitantwort | Überlagert die Antwort der Strecke allein auf *r*(*t*) | Ankreuzen | Die Wirkung der Rückführung (gegenüber dem offenen Kreis) |
| Reiter **Näherung 2. Ordnung**, **Moden** | Zeichnet die genäherte Antwort oder den Term jedes Pols | Das Kästchen im Reiter ankreuzen | Abbildungen [5.3](#fig-time-so2) und [5.4](#fig-time-modes) |
| Reiter **Kurven** des Bode-Diagramms | Zeichnet *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub>, *G*<sub>yr</sub>; überlagert **Asymptoten von L** und **Faktoren der Asymptoten** | Mit den Schaltflächen und Kästchen wählen | Abbildung [5.8](#fig-bode-asym) |
| **Frequenzbereich** des Bode-Diagramms | Stellt den Bereich der Frequenzachse von Hand ein | Die Werte eingeben; **auto** stellt zurück | Die Reserven verwenden immer den automatischen Bereich |
| Reiter **Optionen** des Nyquist-Diagramms | Zeichnet den 1/Ms-Kreis und die Schnitte mit der reellen Achse links von −1 | Ankreuzen | Die ▲ und ▼ der Schnitte ergeben zusammen *N* |
| ⑤ Reiter **Anzeige** des Pol-Nullstellen-Diagramms | Wählt Pole und Nullstellen von Strecke und Regler, Pole des geschlossenen Kreises, Wurzelortskurve, Konstruktionsregeln, Raster von ζ und ω<sub>n</sub>; **Parameter** wählt den Parameter der Kurve | Kästchen und Menü | Abbildungen [5.15](#fig-pz-rules) und [5.16](#fig-pz-param) |
| ④ Reiter des Pol-Nullstellen-Diagramms (Stabilität, Verstärkungsbereiche, WOK-Regeln, Polliste, Hinweis, Bedienung) | Zeigt die Stabilität, den stabilen Bereich von *k*, die Werte der Regeln und die Liste der Pole | Den Reiter wählen | Ein Klick auf die Wurzelortskurve überträgt dieses *k* auf den Regler |
| Pole und Nullstellen ziehen | Verschiebt die Pole und Nullstellen der Strecke | × oder ○ im Pol-Nullstellen-Diagramm ziehen | Wie die Lage eines Pols die Antwort ändert (Abschnitt [4.6](#46-pole-und-nullstellen-ziehen)) |

<a id="tab-working-plot-panels"></a>**Tabelle 17.8** Arbeiten in den Diagrammfeldern

### 17.9 Eine Funktion nach dem finden, was man tun möchte

| Sie möchten | Verwenden | Siehe |
|---|---|---|
| Sehen, wie sich die Antwort mit einer Verstärkung ändert | Ihren Schieberegler bewegen; um mehrere Werte zugleich zu vergleichen, **Parametervariation** | Kapitel [2](#2-schnellstart), Abschnitt [7.5](#75-parametervariation) |
| Vorher und nachher vergleichen | **Aktuelle Antwort festhalten** | Abschnitt [7.6](#76-antworten-vergleichen) |
| Wissen, ob der geschlossene Kreis stabil ist | **Pol-Nullstellen-Diagramm**, **Routh–Hurwitz-Kriterium**, **Nyquist-Diagramm** | Abschnitte [5.5](#55-routhhurwitz-kriterium), [5.8](#58-nyquist-diagramm), [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve) |
| Wissen, wie weit die Verstärkung gehen kann | Reiter **Verstärkungsbereiche** des Pol-Nullstellen-Diagramms, der Bereich von *k* der Routh-Tabelle | Abschnitte [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve), [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) |
| Die Vorgaben prüfen | **Entwurfsvorgaben** und **Vorgaben in den Diagrammen anzeigen** | Abschnitt [7.1](#71-entwurfsvorgaben) |
| PID-Verstärkungen wählen | Einen Startpunkt mit der **Automatische Einstellung (Einstellregeln)**, dann Feineinstellung mit der **Parametervariation** | Abschnitte [7.2](#72-einstellregeln), [10.1](#101-übung-1-pid-regelung-einer-strecke-dritter-ordnung) |
| Eine Ziel-Phasenreserve erreichen | **Entwurf von Lead- und Lag-Gliedern** | Abschnitt [7.3](#73-entwurf-von-lead--und-lag-gliedern) |
| Ein von Hand gezeichnetes Bode-Diagramm prüfen | **Asymptoten von L**, **Faktoren der Asymptoten**, Reiter **Knickfrequenzen** | Abschnitte [5.7](#57-bode-diagramm), [11.9](#119-von-hand-gelöste-und-im-simulator-geprüfte-beispiele) |
| Eine von Hand gezeichnete Wurzelortskurve prüfen | **Konstruktionsregeln der Wurzelortskurve** und der Reiter **WOK-Regeln** | Abschnitte [5.10](#510-pol-nullstellen-diagramm-und-wurzelortskurve), [11.7](#117-die-wurzelortskurve) |
| Ein Gefühl für den Frequenzgang bekommen | Reiter **Sinuseingang** des Bode-Diagramms | Abschnitt [5.7](#57-bode-diagramm) |
| Phasenreserve und Überschwingen verknüpfen | Reiter **Frequenz- und Zeitverhalten** | Abschnitt [5.7](#57-bode-diagramm), Tabelle [11.2](#tab-damping-ratio-second-order) |
| Die Wirkung einer Störung sehen | **Sprungförmige Störung hinzufügen (am Streckeneingang)**, *G*<sub>yd</sub>, **Vorsteuerung und Kaskadenregelung** | Abschnitte [4.4](#44-führungsgröße-störung-und-rauschen), [7.4](#74-vorsteuerung-und-kaskadenregelung) |
| Nur das Überschwingen auf die Führungsgröße verringern | Gewichte *b*, *c* des **PID mit zwei Freiheitsgraden** | Abschnitt [10.3](#103-übung-3-sollwertgewichtung-pid-mit-zwei-freiheitsgraden) |
| Mit einer instabilen Strecke arbeiten | **Instabiles PT1-Glied**, **inverses Pendel**, **Magnetschwebe** | Abschnitte [10.4](#104-übung-4-eine-instabile-strecke-stabilisieren), [10.7](#107-übung-7-eine-magnetschwebe-stabilisieren), [10.8](#108-übung-8-ein-inverses-pendel-stabilisieren) |
| Regelung an einem physikalischen Modell ausprobieren | **Physikalische Modelle** (Gleichstrommotor, Magnetschwebe, inverses Pendel, Wasserbehälter) | Abschnitte [4.1](#41-regelstrecke-ps), [10.6](#106-übung-6-winkelregelung-eines-gleichstrommotors) bis [10.9](#109-übung-9-füllstandsregelung-zweier-wasserbehälter) |
| Verstehen, warum ein Kreis nicht schneller werden kann | **Nichtminimalphasig (inverses Verhalten)**, Reiter **Verstärkung und Phase** | Abschnitte [10.5](#105-übung-5-eine-nichtminimalphasige-strecke-und-die-grenze-der-schnelligkeit), [11.8](#118-minimalphasige-systeme-und-die-betrag-phase-beziehung-von-bode) |
| Das eigene Verständnis prüfen | **Übungen zur Selbstkontrolle**, **Schätzübung** | Kapitel [8](#8-übungen-und-entwurfsaufgaben) |
| Einstellungen verteilen oder abgeben | **Link kopieren**, **In Datei speichern** | Kapitel [9](#9-speichern-und-teilen) |
| Diagramme in einem Bericht verwenden | **PNG**, **Daten speichern (CSV)**, **MATLAB**, **Python** | Abschnitt [6.3](#63-daten-und-bilder-speichern) |

<a id="tab-finding-feature-from-what"></a>**Tabelle 17.9** Eine Funktion nach dem finden, was man tun möchte

## Anhang A. Regelstrecken

<!-- BEGIN:plants -->
| Name | Übertragungsfunktion | Parameter (Vorgabe, Bereich des Schiebereglers) |
|---|---|---|
| PT1-Glied | $P(s)=\dfrac{K}{Ts+1}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante $T$ [s]: 1 (0.1–10) |
| PT2-Glied | $P(s)=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$ | Verstärkung $K$: 1 (0.1–5)<br>Dämpfungsgrad $\zeta$: 0.3 (0–2)<br>Kennkreisfrequenz $\omega_n$ [rad/s]: 1 (0.1–10) |
| PT3-Glied (gleiche Zeitkonstanten) | $P(s)=\dfrac{K}{(Ts+1)^3}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante $T$ [s]: 1 (0.1–10) |
| PT1-Glied + Totzeit | $P(s)=\dfrac{K}{Ts+1}e^{-Ls}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante $T$ [s]: 1 (0.1–10)<br>Totzeit $L$ [s]: 0.5 (0–5) |
| Integrator + PT1-Glied | $P(s)=\dfrac{K}{s(Ts+1)}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante $T$ [s]: 1 (0.1–10) |
| Instabiles PT1-Glied | $P(s)=\dfrac{K}{Ts-1}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante $T$ [s]: 1 (0.1–10) |
| Feder-Masse-Dämpfer-System (physikalisches Modell) | $P(s)=\dfrac{1}{ms^2+cs+k}$ | Masse $m$ [kg]: 1 (0.1–10)<br>Dämpfungskonstante $c$ [N·s/m]: 1 (0–10)<br>Federkonstante $k$ [N/m]: 2 (0–20) |
| RLC-Schaltung (physikalisches Modell) | $P(s)=\dfrac{1}{LCs^2+RCs+1}$ | Widerstand $R$ [Ω]: 1 (0–10)<br>Induktivität $L$ [H]: 0.5 (0.01–5)<br>Kapazität $C$ [F]: 0.5 (0.01–5) |
| Gleichstrommotor (Drehzahl) (physikalisches Modell) | $P(s)=\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}$ | Trägheitsmoment $J$ [kg·m²]: 0.1 (0.01–1)<br>Viskose Reibung $b$ [N·m·s/rad]: 0.05 (0–1)<br>Motorkonstante $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Ankerwiderstand $R_a$ [Ω]: 2 (0.1–10)<br>Ankerinduktivität $L_a$ [H]: 0.1 (0.001–1) |
| Gleichstrommotor (Winkel) (physikalisches Modell) | $P(s)=\dfrac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}$ | Trägheitsmoment $J$ [kg·m²]: 0.1 (0.01–1)<br>Viskose Reibung $b$ [N·m·s/rad]: 0.05 (0–1)<br>Motorkonstante $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Ankerwiderstand $R_a$ [Ω]: 2 (0.1–10)<br>Ankerinduktivität $L_a$ [H]: 0.1 (0.001–1) |
| Zwei Wasserbehälter in Reihe (physikalisches Modell) | $P(s)=\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}$ | Querschnitt von Behälter 1 $A_1$ [m²]: 1 (0.1–10)<br>Querschnitt von Behälter 2 $A_2$ [m²]: 2 (0.1–10)<br>Abflusswiderstand von Behälter 1 $R_1$ [s/m²]: 1 (0.1–10)<br>Abflusswiderstand von Behälter 2 $R_2$ [s/m²]: 1 (0.1–10) |
| Inverses Pendel auf einem Wagen (Winkel) (physikalisches Modell) | $P(s)=\dfrac{1}{Mls^2-(M+m)g}$ | Wagenmasse $M$ [kg]: 1 (0.1–5)<br>Pendelmasse $m$ [kg]: 0.1 (0–2)<br>Pendellänge $l$ [m]: 0.5 (0.05–2) |
| Magnetschwebe (Kugelhöhe) (physikalisches Modell) | $P(s)=\dfrac{2g/i_0}{s^2-2g/y_0}$ | Luftspalt im Arbeitspunkt $y_0$ [m]: 0.02 (0.002–0.05)<br>Strom im Arbeitspunkt $i_0$ [A]: 1 (0.1–5) |
| Nichtminimalphasig (inverses Verhalten) (physikalisches Modell) | $P(s)=\dfrac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}$ | Verstärkung $K$: 1 (0.1–5)<br>Zeitkonstante der Nullstelle in der rechten Halbebene $\tau$ [s]: 1 (0–5)<br>Zeitkonstante $T_1$ [s]: 2 (0.1–10)<br>Zeitkonstante $T_2$ [s]: 0.5 (0.1–10) |
| Übertragungsfunktion eingeben | Zähler und Nenner eingegeben (bis Grad 10, streng proper), mit einer Totzeit $L$ | Totzeit $L$ [s]: 0.5 (0–5) |
<!-- END:plants -->

## Anhang B. Führungssignale

<!-- BEGIN:refs -->
| Name | Signal | Parameter (Vorgabe, Bereich des Schiebereglers) |
|---|---|---|
| Sprung | $r(t)=r_0\quad(t\ge t_0)$ | Startzeit $t_0$ [s]: 0 (0–100) |
| Rampe (konstante Geschwindigkeit) | $r(t)=v\,(t-t_0)\quad(t\ge t_0)$ | Startzeit $t_0$ [s]: 0 (0–100) |
| Parabel (konstante Beschleunigung) | $r(t)=\tfrac{a}{2}(t-t_0)^2\quad(t\ge t_0)$ | Startzeit $t_0$ [s]: 0 (0–100) |
| Trapez (Rampe, dann konstant) | $r(t)=r_0\min\{(t-t_0)/T_w,\,1\}\quad(t\ge t_0)$ | Startzeit $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Rechteckimpuls (einzeln) | $r(t)=r_0\quad(t_0\le t<t_0+T_w)$ | Startzeit $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Rechtecksignal | $r(t)=\begin{cases}r_0&(0\le\tau<T_p/2)\\0&(T_p/2\le\tau<T_p)\end{cases},\ \tau=(t-t_0)\bmod T_p$ | Startzeit $t_0$ [s]: 0 (0–100)<br>Periode $T_p$ [s]: 5 (0.2–50) |
| Impuls | $r(t)=A\,\delta(t-t_0)$ | Startzeit $t_0$ [s]: 0 (0–100) |
| Sinussignal | $r(t)=A\sin\dfrac{2\pi(t-t_0)}{T_p}\quad(t\ge t_0)$ | Startzeit $t_0$ [s]: 0 (0–100)<br>Periode $T_p$ [s]: 5 (0.2–50) |
<!-- END:refs -->

## Anhang C. Entwurfsvorgaben

<!-- BEGIN:specs -->
| Anforderung | Vorgabe | Anfangs aktiv |
|---|---|---|
| Maximale Überschwingweite ≤ | 10 % | ✓ |
| Ausregelzeit (±2 %) ≤ | 10 s | ✓ |
| Anstiegszeit (10–90 %) ≤ | 2 s |  |
| Bleibende Regelabweichung \|e\| ≤ | 0.01 |  |
| Phasenreserve ≥ | 45 ° | ✓ |
| Amplitudenreserve ≥ | 6 dB | ✓ |
| Maximale Empfindlichkeit Ms ≤ | 2 |  |
| Dämpfungsgrad ζ der Pole des geschlossenen Kreises ≥ | 0.5 |  |
<!-- END:specs -->

## Anhang D. Glossar

| Begriff | Japanisch | Bedeutung |
|---|---|---|
| Regelstrecke | 制御対象 | das zu regelnde System, *P*(*s*) |
| Regler | 制御器 | das Glied, das die Stellgröße berechnet, *C*(*s*) |
| Führungsgröße | 目標値 | das Signal, dem der Ausgang folgen soll, *r* |
| Stellgröße | 操作量 | der Ausgang des Reglers, *u* |
| Störung | 外乱 | ein am Streckeneingang addiertes Signal, *d* |
| Übertragungsfunktion des offenen Kreises | 開ループ伝達関数（一巡伝達関数） | *L* = *CP* |
| Empfindlichkeitsfunktion | 感度関数 | *S* = 1/(1+*L*) |
| komplementäre Empfindlichkeitsfunktion | 相補感度関数 | *T* = *L*/(1+*L*) |
| Pol des geschlossenen Kreises | 閉ループ極 | eine Wurzel von 1 + *L*(*s*) = 0 |
| dominante Pole | 代表極 | die Pole nächst der imaginären Achse, die die Antwort bestimmen |
| Dämpfungsgrad | 減衰係数 | ζ |
| Eigenkreisfrequenz | 固有角周波数 | ω<sub>n</sub> |
| Überschwingen | オーバーシュート（最大行き過ぎ量） | die größte Überschreitung des Endwerts |
| Ausregelzeit | 整定時間 | die Zeit, ab der die Antwort innerhalb ±2 % des Endwerts bleibt |
| Anstiegszeit | 立ち上がり時間 | die Zeit von 10 % bis 90 % |
| bleibende Regelabweichung | 定常偏差 | *r* − *y* nach langer Zeit |
| Typ des Systems | 系の型 | die Anzahl der Pole von *L* im Ursprung |
| Amplitudenreserve | ゲイン余裕 | GM |
| Phasenreserve | 位相余裕 | PM |
| Durchtrittsfrequenz | ゲイン交差周波数 | ω<sub>gc</sub>, wo \|*L*\| = 1 |
| Phasendurchtrittsfrequenz | 位相交差周波数 | ω<sub>pc</sub>, wo ∠*L* = −180° |
| maximale Empfindlichkeit | 最大感度 | *M*<sub>s</sub> = max \|*S*\| |
| Bandbreite | 帯域幅 | ω<sub>BW</sub> |
| Knickfrequenz | 折れ点周波数 | wo sich die Steigung der Asymptote ändert |
| Wurzelortskurve | 根軌跡 | der Weg der Pole des geschlossenen Kreises bei Änderung der Verstärkung |
| minimalphasiges System | 最小位相系 | ein System ohne Nullstellen und Pole in der rechten Halbebene und ohne Totzeit |
| Totzeit | むだ時間 | die Verzögerung *L*, bevor sich ein Eingang am Ausgang zeigt |
| Padé-Näherung | パデ近似 | eine rationale Näherung einer Totzeit |
| Anti-Windup | アンチワインドアップ | das Anhalten des Integrators während der Sättigung |
| Regelung mit zwei Freiheitsgraden | 2自由度制御 | eine Struktur, die Führungsverhalten und Rückführung getrennt einstellt |

## Anhang E. Vergleich mit anderen Werkzeugen

Viele andere Werkzeuge analysieren und entwerfen Regelkreise. SigmaOmega ist ein Simulator, der sich auf das Lernen der klassischen Regelungstechnik beschränkt (zeitkontinuierliche Systeme mit einem Ein- und einem Ausgang): Er läuft ohne Installation im Browser, und jedes Diagramm wird sofort neu gezeichnet, wenn sich ein Wert ändert. Tabelle [E.1](#tab-tools-similar-purpose-related) vergleicht ihn mit Werkzeugen ähnlichen Zwecks und verwandten Werkzeugen, Tabelle [E.2](#tab-main-points-compared) die wichtigsten Punkte (nach den Angaben der Werkzeuge, Stand Dezember 2026; die Werkzeuge, Artikel und Webseiten sind [17]–[33]).

| Werkzeug | Art | Bedienung | Kosten und Lizenz | Stärken |
|---|---|---|---|---|
| **SigmaOmega** | Simulator im Browser | die Bedienelemente der Seite (Formeln lassen sich eingeben) | kostenlos (Apache License 2.0) | Lernen der klassischen Regelungstechnik: verknüpfte Diagramme, bewertete Übungen, 10 Sprachen |
| **MATLAB** mit Control System Toolbox [21] | numerische Umgebung und ihre Regelungstechnik-Toolbox | Befehle, Skripte und GUI-Apps (Control System Designer, PID Tuner, …) | kommerziell (oft eine Campuslizenz; das eingeschränkte MATLAB Online (basic) ist 20 Stunden im Monat kostenlos [22]) | der Standard in Forschung und Industrie: Mehrgrößensysteme, Zustandsraum, zeitdiskret, robuste Regelung, Simulink |
| **GNU Octave** mit dem Paket control [24][25] | numerische Umgebung mit nahezu der Syntax von MATLAB | Befehle und Skripte | kostenlos (GPL) | Ersatz für MATLAB in Lehrveranstaltungen; Funktionen auf Basis von SLICOT [26] |
| **Python** mit python-control [18][27] | Python-Bibliothek | Skripte (Jupyter-Notebooks, …) | kostenlos (BSD) | mit dem übrigen Python kombinierbar; Einstellung an der Wurzelortskurve per Klick in `sisotool` |
| **Julia** mit ControlSystems.jl [19][28] | Julia-Bibliothek | Skripte | kostenlos (MIT) | schnelle Berechnung, kombiniert mit Optimierung und automatischem Differenzieren |
| **Scilab**/Xcos [29] | numerische Umgebung und Blockschaltbild-Simulator | Skripte und Blockschaltbilder | kostenlos (GPL) | Modellierung und Simulation als Blockschaltbild |
| **Wolfram Language** (Mathematica) [30] | symbolische und numerische Umgebung | Notebooks | kommerziell (Demonstrationen laufen im kostenlosen Wolfram Player) | symbolisches Rechnen, interaktive Diagramme mit `Manipulate` (Wolfram Demonstrations [31]) |
| **Interaktive Lehrwerkzeuge** (die Sysquake-Module [32] von Guzmán, Åström u. a., …) [17][20] | kleine interaktive Programme, eines je Thema | Bedienelemente auf dem Bildschirm | kostenlose ausführbare Dateien | ein Thema, etwa PID-Regelung, durch Bewegen der Diagramme vertieft |
| **Control Tutorials for MATLAB and Simulink** (CTMS) [33] | Lehrmaterial im Web | neben MATLAB lesen und seinen Code ausführen | das Material ist kostenlos (zum Ausführen wird MATLAB benötigt) | Analyse und Entwurf an durchgerechneten Beispielen (Tempomat, inverses Pendel, …) |

<a id="tab-tools-similar-purpose-related"></a>**Tabelle E.1** Werkzeuge ähnlichen Zwecks und verwandte Werkzeuge

| Punkt | SigmaOmega | MATLAB, Octave, Python, Julia, Scilab | Interaktive Lehrwerkzeuge |
|---|---|---|---|
| Einstieg | im Browser öffnen (auch auf dem Smartphone) | Installation oder Online-Umgebung; eine Lizenz (MATLAB) | eine ausführbare Datei herunterladen |
| Bedienung | Schieberegler und Felder; alle Diagramme ändern sich gemeinsam | Befehle schreiben, um Diagramme zu zeichnen (interaktiv in den Apps) | Schieberegler und Ziehen in den Diagrammen |
| Systeme | zeitkontinuierliche lineare Systeme mit einem Ein- und Ausgang (Totzeit, Sättigung, Störung, Rauschen) | auch Mehrgrößensysteme, Zustandsraum, zeitdiskret, nichtlinear | ein Thema je Werkzeug |
| Diagramme | Zeitantwort, Bode, Nyquist, Nichols, Pol-Nullstellen-Diagramm mit Wurzelortskurve, Blockschaltbild, alle zugleich | eine Funktion je Diagramm; selbst zu kombinieren | die Diagramme des jeweiligen Werkzeugs |
| Entwurfshilfen | geprüfte Entwurfsvorgaben, Einstellregeln, Entwurf von Lead- und Lag-Gliedern, Parametervariation | viele (Einstellung durch Optimierung, Loop Shaping, …) | je nach Thema |
| Übungen | Schätzübungen, Übungen zur Selbstkontrolle und Entwurfsaufgaben (22 Arten, dieselbe Aufgabe über die Nummer, Lösungsschritte) | ein anderes System nötig (MATLAB Grader [23], …) | — |
| Sprachen | 10 Sprachen, darunter Japanisch und Englisch | hauptsächlich Englisch | hauptsächlich Englisch |
| Nutzung der Ergebnisse | CSV und PNG, Kopieren als MATLAB- und Python-Code (Abschnitt [6.3](#63-daten-und-bilder-speichern)), Szenarien und Links zum Teilen (Kapitel [9](#9-speichern-und-teilen)) | als Skripte erhalten, wiederholbar und erweiterbar | Bildschirmfotos |

<a id="tab-main-points-compared"></a>**Tabelle E.2** Die wichtigsten Punkte im Vergleich

**Wann was verwenden**

- **Beim Erlernen der Begriffe** passt ein Werkzeug wie SigmaOmega am besten, in dem eine Wertänderung ihre Wirkung sofort in den Diagrammen zeigt; seine Übungen prüfen das Verständnis.
- **Für größere Probleme** (Mehrgrößensysteme, Entwurf im Zustandsraum, zeitdiskrete Regler, Identifikation aus Daten, Codeerzeugung) werden allgemeine Werkzeuge wie MATLAB oder Python benötigt. SigmaOmega leistet das nicht.
- Beide ergänzen sich: Ein in SigmaOmega untersuchtes System wird mit den Schaltflächen **MATLAB** und **Python** zu einfügbarem Code (Abschnitt [6.3](#63-daten-und-bilder-speichern)). Tabelle [E.3](#tab-features-sigmaomega-functions-matlab) stellt die wichtigsten Funktionen den Funktionen von MATLAB (Control System Toolbox [21]; Octave nahezu gleich [25]) und Python (python-control [27]) gegenüber.

| SigmaOmega | MATLAB | Python (python-control) |
|---|---|---|
| Eingabe einer Übertragungsfunktion | `tf(num, den)` | `control.tf(num, den)` |
| Schließen des Kreises | `feedback(C*P, 1)` | `control.feedback(C*P, 1)` |
| Zeitantwort (Sprung) | `step` | `control.step_response` |
| Bode-Diagramm | `bode` | `control.bode_plot` |
| Nyquist-Diagramm | `nyquist` | `control.nyquist_plot` |
| Nichols-Diagramm | `nichols` | `control.nichols_plot` |
| Wurzelortskurve | `rlocus` | `control.root_locus` |
| Stabilitätsreserven | `margin` | `control.margin` |
| Pole und Nullstellen | `pole`, `zero` | `control.poles`, `control.zeros` |
| automatische Einstellung | `pidtune`, PID Tuner | — |
| interaktiver Entwurf | Control System Designer | `control.sisotool` |

<a id="tab-features-sigmaomega-functions-matlab"></a>**Tabelle E.3** Die Funktionen von SigmaOmega und die Funktionen von MATLAB und Python

## Anhang F. Literatur

Die im Text genannten Werke und Bücher zur Vertiefung; der Text verweist auf sie mit [Nummer]. Die Lehrbücher [1]–[4] behandeln die klassische Regelungstechnik als Ganzes, [5] die PID-Regelung ausführlich. [21]–[33] sind die Produkte, Artikel und Webseiten der in Anhang [E](#anhang-e-vergleich-mit-anderen-werkzeugen) verglichenen Werkzeuge, [34]–[36] die Quellen der Padé-Näherung der Totzeit, des Nichols-Diagramms und des PID-Reglers mit zwei Freiheitsgraden.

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
21. MathWorks, *Control System Toolbox*, <https://www.mathworks.com/products/control.html> (abgerufen am 2. Dezember 2026).
22. MathWorks, *MATLAB Online Versions*, <https://www.mathworks.com/products/matlab-online/matlab-online-versions.html> (abgerufen am 2. Dezember 2026).
23. MathWorks, *MATLAB Grader*, <https://www.mathworks.com/products/matlab-grader.html> (abgerufen am 2. Dezember 2026).
24. GNU Octave project, *GNU Octave*, <https://octave.org> (abgerufen am 2. Dezember 2026).
25. GNU Octave project, *Control package for GNU Octave*, <https://gnu-octave.github.io/pkg-control/> (abgerufen am 2. Dezember 2026).
26. P. Benner, V. Mehrmann, V. Sima, S. Van Huffel and A. Varga, "SLICOT — A subroutine library in systems and control theory," in *Applied and Computational Control, Signals, and Circuits*, vol. 1, pp. 505–546, Birkhäuser, 1999.
27. python-control developers, *Python Control Systems Library*, <https://python-control.org> (abgerufen am 2. Dezember 2026).
28. JuliaControl, *ControlSystems.jl Manual*, <https://juliacontrol.github.io/ControlSystems.jl/> (abgerufen am 2. Dezember 2026).
29. Dassault Systèmes, *Scilab and Xcos*, <https://www.scilab.org> (abgerufen am 2. Dezember 2026).
30. Wolfram Research, *Wolfram Control Systems*, <https://www.wolfram.com/language/core-areas/controls/> (abgerufen am 2. Dezember 2026).
31. Wolfram Research, *Wolfram Demonstrations Project*, <https://demonstrations.wolfram.com> (abgerufen am 2. Dezember 2026).
32. Calerga, *Sysquake*, <https://calerga.com> (abgerufen am 2. Dezember 2026).
33. B. Messner, D. Tilbury and R. Hill, *Control Tutorials for MATLAB and Simulink*, <https://ctms.engin.umich.edu/CTMS/> (abgerufen am 2. Dezember 2026).
34. H. Padé, "Sur la représentation approchée d'une fonction par des fractions rationnelles," *Annales scientifiques de l'École Normale Supérieure*, sér. 3, vol. 9, suppl., pp. 3–93, 1892.
35. H. M. James, N. B. Nichols and R. S. Phillips (eds.), *Theory of Servomechanisms*, MIT Radiation Laboratory Series, vol. 25, McGraw-Hill, 1947.
36. M. Araki and H. Taguchi, "Two-degree-of-freedom PID controllers," *International Journal of Control, Automation, and Systems*, vol. 1, no. 4, pp. 401–411, 2003.
