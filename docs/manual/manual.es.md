# Manual de usuario de SigmaOmega

Simulador de control clásico

<!-- BEGIN:version -->
**Versión 1.148.0** (2027-01-02)
<!-- END:version -->

Masanobu Koga, Kyushu Institute of Technology

<!-- BEGIN:langs -->
[日本語](manual.ja.md) | [English](manual.en.md) | [中文（简体）](manual.zh.md) | [한국어](manual.ko.md) | [ไทย](manual.th.md) | [Français](manual.fr.md) | [Deutsch](manual.de.md) | Español | [Português](manual.pt.md) | [Русский](manual.ru.md) · PDF: [SigmaOmega-manual.es.pdf](https://github.com/m-koga/sigmaomega/releases/latest/download/SigmaOmega-manual.es.pdf)
<!-- END:langs -->

> Este manual amplía el manual de usuario que abre el menú **Ayuda** del simulador: añade procedimientos paso a paso, cómo leer las gráficas, los fundamentos de la ingeniería de control, cómo usar el simulador en clase y tablas de referencia. Los nombres de la pantalla son los de la interfaz en español. El PDF se genera a partir de este Markdown con `npm run manual`.

## Índice

<!-- BEGIN:toc -->
- [1. Introducción](#1-introducción)
  - [1.1 Qué es SigmaOmega](#11-qué-es-sigmaomega)
  - [1.2 Cómo leer este manual](#12-cómo-leer-este-manual)
  - [1.3 Requisitos y cómo abrir el simulador](#13-requisitos-y-cómo-abrir-el-simulador)
  - [1.4 Cómo se escriben los nombres](#14-cómo-se-escriben-los-nombres)
- [2. Inicio rápido](#2-inicio-rápido)
- [3. La pantalla](#3-la-pantalla)
  - [3.1 Vista general](#31-vista-general)
  - [3.2 La barra de menús](#32-la-barra-de-menús)
  - [3.3 El panel de ajustes](#33-el-panel-de-ajustes)
  - [3.4 Paneles de gráficas y pestañas](#34-paneles-de-gráficas-y-pestañas)
- [4. Configurar el sistema](#4-configurar-el-sistema)
  - [4.1 Planta P(s)](#41-planta-ps)
  - [4.2 Escribir una función de transferencia](#42-escribir-una-función-de-transferencia)
  - [4.3 Controlador C(s)](#43-controlador-cs)
  - [4.4 Referencia, perturbación y ruido](#44-referencia-perturbación-y-ruido)
  - [4.5 Saturación y tiempo de simulación](#45-saturación-y-tiempo-de-simulación)
  - [4.6 Arrastrar polos y ceros](#46-arrastrar-polos-y-ceros)
- [5. Leer las gráficas](#5-leer-las-gráficas)
  - [5.1 Diagrama de bloques](#51-diagrama-de-bloques)
  - [5.2 Respuesta temporal](#52-respuesta-temporal)
  - [5.3 Funciones de transferencia y funciones de transferencia del lazo](#53-funciones-de-transferencia-y-funciones-de-transferencia-del-lazo)
  - [5.4 Polos y ceros](#54-polos-y-ceros)
  - [5.5 Criterio de Routh–Hurwitz](#55-criterio-de-routhhurwitz)
  - [5.6 Error en estado estacionario](#56-error-en-estado-estacionario)
  - [5.7 Diagrama de Bode](#57-diagrama-de-bode)
  - [5.8 Diagrama de Nyquist](#58-diagrama-de-nyquist)
  - [5.9 Diagrama de Nichols](#59-diagrama-de-nichols)
  - [5.10 Mapa de polos y ceros y lugar de las raíces](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces)
- [6. Trabajar con las gráficas](#6-trabajar-con-las-gráficas)
  - [6.1 Ampliar y mover](#61-ampliar-y-mover)
  - [6.2 Disposición y tamaño](#62-disposición-y-tamaño)
  - [6.3 Guardar datos e imágenes](#63-guardar-datos-e-imágenes)
- [7. Ayudas al diseño](#7-ayudas-al-diseño)
  - [7.1 Especificaciones de diseño](#71-especificaciones-de-diseño)
  - [7.2 Reglas de sintonía automática](#72-reglas-de-sintonía-automática)
  - [7.3 Diseño de compensadores de adelanto y atraso](#73-diseño-de-compensadores-de-adelanto-y-atraso)
  - [7.4 Prealimentación y control en cascada](#74-prealimentación-y-control-en-cascada)
  - [7.5 Barrido de parámetro](#75-barrido-de-parámetro)
  - [7.6 Comparar respuestas](#76-comparar-respuestas)
- [8. Ejercicios y tareas de diseño](#8-ejercicios-y-tareas-de-diseño)
  - [8.1 Ejercicio de estimación](#81-ejercicio-de-estimación)
  - [8.2 Ejercicios de autoevaluación](#82-ejercicios-de-autoevaluación)
  - [8.3 Tareas de diseño](#83-tareas-de-diseño)
- [9. Guardar y compartir](#9-guardar-y-compartir)
  - [9.1 Guardar un escenario](#91-guardar-un-escenario)
  - [9.2 Repartir en clase](#92-repartir-en-clase)
- [10. Probar los ejercicios](#10-probar-los-ejercicios)
  - [10.1 Ejercicio 1: control PID de una planta de tercer orden](#101-ejercicio-1-control-pid-de-una-planta-de-tercer-orden)
  - [10.2 Ejercicio 2: control PI de una planta con tiempo muerto](#102-ejercicio-2-control-pi-de-una-planta-con-tiempo-muerto)
  - [10.3 Ejercicio 3: ponderación de la referencia (PID de 2 grados de libertad)](#103-ejercicio-3-ponderación-de-la-referencia-pid-de-2-grados-de-libertad)
  - [10.4 Ejercicio 4: estabilizar una planta inestable](#104-ejercicio-4-estabilizar-una-planta-inestable)
  - [10.5 Ejercicio 5: una planta de fase no mínima y el límite de rapidez](#105-ejercicio-5-una-planta-de-fase-no-mínima-y-el-límite-de-rapidez)
  - [10.6 Ejercicio 6: control de ángulo de un motor de corriente continua](#106-ejercicio-6-control-de-ángulo-de-un-motor-de-corriente-continua)
  - [10.7 Ejercicio 7: estabilizar una levitación magnética](#107-ejercicio-7-estabilizar-una-levitación-magnética)
  - [10.8 Ejercicio 8: estabilizar un péndulo invertido](#108-ejercicio-8-estabilizar-un-péndulo-invertido)
  - [10.9 Ejercicio 9: control de nivel de dos tanques de agua](#109-ejercicio-9-control-de-nivel-de-dos-tanques-de-agua)
- [11. Lo esencial de la ingeniería de control y el simulador](#11-lo-esencial-de-la-ingeniería-de-control-y-el-simulador)
  - [11.1 Funciones de transferencia, polos y estabilidad](#111-funciones-de-transferencia-polos-y-estabilidad)
  - [11.2 Indicadores del transitorio y sistemas de segundo orden](#112-indicadores-del-transitorio-y-sistemas-de-segundo-orden)
  - [11.3 Error en estado estacionario](#113-error-en-estado-estacionario)
  - [11.4 Respuesta en frecuencia y diagrama de Bode](#114-respuesta-en-frecuencia-y-diagrama-de-bode)
  - [11.5 Márgenes de estabilidad y sensibilidad](#115-márgenes-de-estabilidad-y-sensibilidad)
  - [11.6 El criterio de estabilidad de Nyquist](#116-el-criterio-de-estabilidad-de-nyquist)
  - [11.7 El lugar de las raíces](#117-el-lugar-de-las-raíces)
  - [11.8 Sistemas de fase mínima y la relación ganancia-fase de Bode](#118-sistemas-de-fase-mínima-y-la-relación-ganancia-fase-de-bode)
  - [11.9 Ejemplos resueltos a mano y comprobados en el simulador](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador)
- [12. Usar el simulador en clase](#12-usar-el-simulador-en-clase)
  - [12.1 En las clases teóricas](#121-en-las-clases-teóricas)
  - [12.2 Poner ejercicios y tareas](#122-poner-ejercicios-y-tareas)
  - [12.3 Un plan de curso](#123-un-plan-de-curso)
- [13. Idioma, teléfonos, teclado y datos](#13-idioma-teléfonos-teclado-y-datos)
- [14. Precisión numérica](#14-precisión-numérica)
- [15. Velocidad](#15-velocidad)
- [16. Solución de problemas](#16-solución-de-problemas)
- [17. Referencia de funciones](#17-referencia-de-funciones)
  - [17.1 La pantalla y la cabecera](#171-la-pantalla-y-la-cabecera)
  - [17.2 Menú «Archivo»](#172-menú-archivo)
  - [17.3 Menú «Gráficas»](#173-menú-gráficas)
  - [17.4 Menú «Sistema»](#174-menú-sistema)
  - [17.5 Menú «Análisis y diseño»](#175-menú-análisis-y-diseño)
  - [17.6 Menú «Ejercicios»](#176-menú-ejercicios)
  - [17.7 Menú «Visualización»](#177-menú-visualización)
  - [17.8 Trabajar en los paneles de gráficas](#178-trabajar-en-los-paneles-de-gráficas)
  - [17.9 Encontrar una función según lo que quiere hacer](#179-encontrar-una-función-según-lo-que-quiere-hacer)
- [Apéndice A. Plantas](#apéndice-a-plantas)
- [Apéndice B. Señales de referencia](#apéndice-b-señales-de-referencia)
- [Apéndice C. Especificaciones de diseño](#apéndice-c-especificaciones-de-diseño)
- [Apéndice D. Glosario](#apéndice-d-glosario)
- [Apéndice E. Comparación con otras herramientas](#apéndice-e-comparación-con-otras-herramientas)
- [Apéndice F. Referencias](#apéndice-f-referencias)
<!-- END:toc -->

## 1. Introducción

### 1.1 Qué es SigmaOmega

**SigmaOmega** (simulador de control clásico) permite analizar y diseñar sistemas de control realimentado en el navegador. Elija una planta y un controlador y cambie sus valores: la respuesta temporal, el diagrama de Bode, el diagrama de Nyquist, el diagrama de Nichols y el mapa de polos y ceros se vuelven a dibujar al instante. Todo el cálculo se hace en el navegador; el simulador no envía ajustes ni resultados a ninguna parte (lo que la página carga de Internet se indica en el capítulo [13](#13-idioma-teléfonos-teclado-y-datos)).

El nombre viene de la variable compleja de la transformada de Laplace, $s=\sigma+j\omega$. La parte real σ de un polo fija la rapidez con que la respuesta decae (o crece), y la respuesta en frecuencia se toma sobre el eje imaginario, $s=j\omega$. El simulador muestra juntos todo el plano *s* y estos dos puntos de vista.

Simula un solo lazo: la referencia *r* entra en el controlador *C*(*s*), cuya salida (la señal de control) *u* actúa sobre la planta *P*(*s*), que da la salida *y*. Se puede añadir una perturbación *d* a la entrada de la planta y un ruido *n* a la salida medida.

$$
L(s)=C(s)P(s),\qquad S(s)=\frac{1}{1+L(s)},\qquad T(s)=\frac{L(s)}{1+L(s)}
$$

*L* es la función de transferencia en lazo abierto, *S* la función de sensibilidad y *T* la función de sensibilidad complementaria. La función de transferencia de la referencia a la salida es *G*<sub>yr</sub> = *T* (con ponderación de la referencia, $C_r P/(1+L)$), y la de la perturbación a la salida, *G*<sub>yd</sub> = *P*/(1+*L*).

![El sistema de control realimentado](fig/loop.es.svg)

<a id="fig-loop"></a>**Figura 1.1** El sistema de control realimentado del simulador. El controlador calcula la señal de control *u* a partir del error *e* = *r* − *y* (medido); se suma una perturbación *d* a la entrada de la planta y un ruido *n* a la medida.

La ingeniería de control en sí se enseña en libros de texto como [1]–[4] (las referencias están en el apéndice [F](#apéndice-f-referencias)). En qué se diferencia SigmaOmega de otras herramientas como MATLAB y Python, y cuándo usar cada una, se explica en el apéndice [E](#apéndice-e-comparación-con-otras-herramientas).

### 1.2 Cómo leer este manual

| Si quiere | Lea |
|---|---|
| Probarlo primero | Capítulo [2](#2-inicio-rápido), Inicio rápido |
| Saber dónde está cada cosa en la pantalla | Capítulos [3](#3-la-pantalla) y [6](#6-trabajar-con-las-gráficas) |
| Ajustar la planta, el controlador y la referencia | Capítulo [4](#4-configurar-el-sistema), apéndices [A](#apéndice-a-plantas) y [B](#apéndice-b-señales-de-referencia) |
| Entender las gráficas y las tablas | Capítulos [5](#5-leer-las-gráficas) y [11](#11-lo-esencial-de-la-ingeniería-de-control-y-el-simulador) |
| Diseñar un controlador | Capítulos [7](#7-ayudas-al-diseño) y [10](#10-probar-los-ejercicios) |
| Hacer ejercicios y tareas (estudiantes) | Capítulos [8](#8-ejercicios-y-tareas-de-diseño) y [10](#10-probar-los-ejercicios) |
| Usarlo en clase (profesores) | Capítulos [9](#9-guardar-y-compartir) y [12](#12-usar-el-simulador-en-clase) |
| Saber qué tan preciso y rápido es | Capítulos [14](#14-precisión-numérica) y [15](#15-velocidad) |
| Arreglar algo que no funciona | Capítulo [16](#16-solución-de-problemas) |
| Ver todas las funciones en una lista, o encontrar una función a partir de lo que quiere hacer | Capítulo [17](#17-referencia-de-funciones) |

Términos: un **panel** es el marco de una gráfica o tabla, una **tarjeta** es un grupo de campos del panel de ajustes, una **pestaña** cambia lo que muestra el área bajo un panel, y un **escenario** es el conjunto de todos los ajustes guardado con un nombre.

### 1.3 Requisitos y cómo abrir el simulador

- **Navegador**: un Chrome, Edge, Firefox o Safari reciente (ordenador, tableta o teléfono). No hay que instalar nada.
- **En línea**: abra <https://m-koga.github.io/sigmaomega/>. En teléfonos y ordenadores se puede instalar como aplicación (añadir a la pantalla de inicio, o «Instalar» en el menú del navegador). En clase, también puede abrirlo desde un enlace que comparta su profesor.
- **Descarga**: guarde `index.html` desde una [versión publicada en GitHub](https://github.com/m-koga/sigmaomega/releases) y ábralo en el navegador. Todo el simulador está en este único archivo. Para mostrar fórmulas, la primera vez carga MathJax de Internet (el cálculo y las gráficas funcionan sin él).

### 1.4 Cómo se escriben los nombres

Este manual escribe los elementos de menú como **Menú › Elemento**: **Sistema › Planta P(s)** significa abrir el menú **Sistema** de la barra de menús y elegir **Planta P(s)**. Las teclas se muestran como <span class="kbd">Enter</span>.

## 2. Inicio rápido

La figura [2.1](#fig-overview) muestra la pantalla al abrirla: el panel de ajustes a la izquierda y los paneles de gráficas a la derecha.

![La pantalla al abrirla](img/overview.es.webp)

<a id="fig-overview"></a>**Figura 2.1** La pantalla al abrirla: la tarjeta de la planta en el panel de ajustes a la izquierda; el diagrama de bloques, la respuesta temporal y las funciones de transferencia a la derecha. Números: ① barra de menús, ② panel de ajustes (la tarjeta elegida), ③ diagrama de bloques, ④ respuesta temporal, ⑤ funciones de transferencia, ⑥ versión (abre el historial de cambios), ⑦ idioma.

Empiece desde la pantalla tal como se abre, con los paneles **Diagrama de bloques**, **Respuesta temporal** y **Funciones de transferencia P(s), C(s)** (capítulo [3](#3-la-pantalla)). Si hay otras gráficas o estas están ocultas, pulse **Visualización › Restablecer la disposición** (los ajustes se conservan); para empezar también con los ajustes iniciales, pulse **Archivo › Comparar y restablecer › Restablecer valores predeterminados**.

Siga estos pasos para ver qué hace el control PID.

1. En **Sistema › Planta P(s)**, elija **Tercer orden (constantes de tiempo iguales)**: *P*(*s*) = *K*/(*Ts*+1)<sup>3</sup>.
2. En **Sistema › Controlador C(s)**, elija **Control PID**.
3. Mueva el deslizador de *K*<sub>P</sub>. La respuesta al escalón y los indicadores bajo la gráfica (tiempo de subida, sobreimpulso, tiempo de establecimiento, error en estado estacionario) cambian mientras arrastra.
4. Ponga *K*<sub>I</sub> a 0: queda un error en estado estacionario; cualquier *K*<sub>I</sub> > 0 lo elimina (sección [11.3](#113-error-en-estado-estacionario)).
5. Elija **Gráficas › Diagrama de Bode**. La pestaña **Márgenes de estabilidad** debajo muestra los márgenes de ganancia y de fase. Aumente *K*<sub>P</sub>: el margen de fase baja y el sobreimpulso crece.
6. Elija **Gráficas › Mapa de polos y ceros**. Se dibujan los polos en lazo cerrado (●) y el lugar de las raíces (morado). Al hacer clic en un punto del lugar, su ganancia se aplica al controlador.
7. En **Análisis y diseño › Especificaciones de diseño**, introduzca límites para el sobreimpulso y el tiempo de establecimiento y elija **Mostrar las especificaciones en las gráficas**. Los indicadores reciben ✓ o ✗.
8. Pulse **Archivo › Comparar y restablecer › Conservar la respuesta actual** antes de cambiar un valor: la respuesta anterior queda como una línea gris para comparar.
9. En **Análisis y diseño › Sintonía automática (reglas de sintonía)**, elija una regla y pulse **Aplicar al controlador** para ver la respuesta con las ganancias de la regla.
10. Guarde un ajuste que le guste como escenario con **Archivo › Guardar y cargar** (capítulo [9](#9-guardar-y-compartir)).

Hay ejemplos resueltos en el capítulo [10](#10-probar-los-ejercicios), **Probar los ejercicios**.

## 3. La pantalla

### 3.1 Vista general

De arriba abajo: la **cabecera** (título, idioma, número de versión), la **barra de menús** y, debajo, el **panel de ajustes** (izquierda) junto a los **paneles de gráficas** (derecha). El número de versión arriba a la derecha abre el historial de cambios.

### 3.2 La barra de menús

La tabla [3.1](#tab-menus-menu-bar) enumera los menús de la barra de menús.

| Menú | Qué hace |
|---|---|
| Archivo | Tarjetas **Guardar y cargar** y **Comparar y restablecer** |
| Gráficas | Muestra u oculta los paneles (varios a la vez; **Todas** muestra todos los paneles de la lista) |
| Sistema | Tarjetas de la planta, el controlador, la referencia, la perturbación y el ruido, y la saturación del actuador |
| Análisis y diseño | Tarjetas **Especificaciones de diseño**, **Sintonía automática (reglas de sintonía)**, **Diseño de compensadores de adelanto y atraso**, **Prealimentación y control en cascada**, **Barrido de parámetro**; debajo se muestran u ocultan los paneles **Criterio de Routh–Hurwitz** y **Error en estado estacionario** |
| Ejercicios | Todas las clases de **Ejercicio de estimación** (dos clases), **Ejercicios de autoevaluación** (13 clases) y **Tareas de diseño** (siete clases), agrupadas en seis temas en el orden de aprendizaje (de 1. Funciones de transferencia y diagramas de bloques a 6. Diseño del controlador); al elegir una se muestra su tarjeta |
| Visualización | **Disposición**: cómo se disponen los paneles (capítulo [6](#6-trabajar-con-las-gráficas)); **Indicadores**: indicadores como tarjetas o como tabla |
| Ayuda | El manual de usuario dentro de la aplicación (el campo de arriba a la izquierda busca en él: cada lugar se marca y se lista, Intro pasa al siguiente) |

<a id="tab-menus-menu-bar"></a>**Tabla 3.1** Los menús de la barra de menús

### 3.3 El panel de ajustes

- El panel de ajustes muestra una tarjeta a la vez, la elegida en un menú; ese menú aparece subrayado en rojo.
- Arrastre el borde derecho del panel para cambiar su ancho (hasta la ventana menos el espacio de las gráficas), ensánchelo a media ventana con **⇔** (otra vez: ancho predeterminado) y use **≪** para plegarlo en una franja estrecha.
- Cambie un valor con su deslizador o escríbalo en el campo de al lado. En el campo, <span class="kbd">Enter</span> acepta también valores fuera del rango del deslizador.

### 3.4 Paneles de gráficas y pestañas

- Elija los paneles en **Gráficas**. La **×** a la derecha de un título también oculta un panel (el último se queda).
- Bajo la respuesta temporal, el diagrama de Bode, el diagrama de Nyquist y el mapa de polos y ceros, unas **pestañas** cambian entre detalles (indicadores de respuesta, márgenes de estabilidad, entrada senoidal, reglas del lugar, etc.). El capítulo [5](#5-leer-las-gráficas) las describe.
- El tirador del borde inferior de un panel cambia su altura; el de un área de pestañas la escala o la oculta.

## 4. Configurar el sistema

La forma más rápida de abrir una tarjeta de **Sistema** es el diagrama de bloques: un clic en un bloque o una señal, *P*(*s*), *C*(*s*), *r*, *d*, *n*, saturación, abre su tarjeta (figura [4.1](#fig-diag-links)). Es más claro que buscar la tarjeta en el menú, porque el diagrama muestra dónde actúa cada parte en el lazo. La perturbación *d*, el ruido de medida *n* y la saturación solo se dibujan cuando están activados; mientras no se dibujen, abra **Sistema › Perturbación d**, **Sistema › Ruido de medida n** o **Sistema › Saturación del actuador** desde el menú y actívelos allí. También se puede llegar a un bloque con <span class="kbd">Tab</span> y abrirlo con <span class="kbd">Enter</span>.

![Diagrama de bloques](img/diag-links.es.webp)

<a id="fig-diag-links"></a>**Figura 4.1** El diagrama de bloques con la perturbación, el ruido y la saturación activados. Un clic en una parte numerada abre su tarjeta. Números: ① *r* → **Sistema › Referencia r(t)**, ② *C*(*s*) → **Sistema › Controlador C(s)**, ③ saturación → **Sistema › Saturación del actuador**, ④ *d* → **Sistema › Perturbación d**, ⑤ *P*(*s*) → **Sistema › Planta P(s)**, ⑥ *n* → **Sistema › Ruido de medida n**.

### 4.1 Planta P(s)

Elija la planta en **Sistema › Planta P(s)**. El apéndice [A](#apéndice-a-plantas) enumera las plantas con sus funciones de transferencia y parámetros.

- **Plantas básicas**: primer orden, segundo orden, tercer orden (constantes de tiempo iguales), tiempo muerto + primer orden, integrador + primer orden, primer orden inestable.
- **Modelos físicos**: el grupo **Modelos físicos** al final del menú contiene el sistema masa–resorte–amortiguador, el circuito RLC, el motor de corriente continua (velocidad), el motor de corriente continua (ángulo), dos tanques de agua en serie, el péndulo invertido sobre carro (ángulo), la levitación magnética (altura de la bola) y el sistema de fase no mínima (respuesta inversa). Sus parámetros son magnitudes físicas (masa, resistencia, momento de inercia, …); la tarjeta muestra una figura del modelo (la entrada *u* y la salida *y* con los colores de sus curvas), sus ecuaciones, la función de transferencia obtenida por la transformada de Laplace en función de los parámetros físicos, y lo que significa (ganancia, ω<sub>n</sub> y ζ, o constantes de tiempo) (figura [4.2](#fig-plant-card)).
- **Introducir función de transferencia**: escriba el numerador y el denominador (sección [4.2](#42-escribir-una-función-de-transferencia)), con un tiempo muerto *L* si se desea.

![La tarjeta del péndulo invertido](img/plant-card.es.webp)

<a id="fig-plant-card"></a>**Figura 4.2** La tarjeta del modelo físico «Péndulo invertido sobre carro (ángulo)»: la figura, las ecuaciones y la función de transferencia, y los deslizadores de los parámetros físicos. Números: ① elección de la planta, ② descripción del modelo, ③ figura del modelo (entrada u, salida y), ④ función de transferencia a partir de las ecuaciones, ⑤ deslizadores de los parámetros físicos.

El panel de funciones de transferencia muestra *P*(*s*) tanto en función de sus parámetros como con sus valores.

### 4.2 Escribir una función de transferencia

Escriba un polinomio en *s*, o sus coeficientes en potencias decrecientes (tabla [4.1](#tab-how-write-transfer-function)).

| Forma | Ejemplo | Significado |
|---|---|---|
| Polinomio | `2*s + 1`, `2s+1` | 2*s* + 1 (se puede omitir `*`) |
| Productos y potencias | `(s+1)^2(0.5s+1)` | (*s*+1)<sup>2</sup>(0.5*s*+1) |
| Coeficientes (decrecientes) | `[1 3 2]` | *s*<sup>2</sup> + 3*s* + 2 |
| Decimales y exponentes | `1e-3 s + 1` | 0.001*s* + 1 |

<a id="tab-how-write-transfer-function"></a>**Tabla 4.1** Cómo escribir una función de transferencia

- El denominador de una planta tiene grado 10 como máximo, y el numerador un grado menor (estrictamente propia). Un controlador solo necesita ser propio (grado del numerador no mayor que el del denominador).
- Mientras escribe se muestran los polos, los ceros, la ganancia estática y la estabilidad, y se explica cualquier error.
- No se puede introducir una derivada ideal *K*<sub>D</sub>*s*: añádale un filtro y escriba el numerador y el denominador, por ejemplo `0.5s/(0.05s+1)`.

### 4.3 Controlador C(s)

Elija el controlador en **Sistema › Controlador C(s)**. La tabla [4.2](#tab-transfer-functions-controllers) da las funciones de transferencia.

| Controlador | Función de transferencia *C*(*s*) | Parámetros |
|---|---|---|
| Control P | $K_P$ | *K*<sub>P</sub> |
| Control PI | $K_P+\dfrac{K_I}{s}$ | *K*<sub>P</sub>, *K*<sub>I</sub> |
| Control PD | $K_P+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>D</sub>, coeficiente de filtro *N* |
| Control PID | $K_P+\dfrac{K_I}{s}+\dfrac{K_D N s}{s+N}$ | *K*<sub>P</sub>, *K*<sub>I</sub>, *K*<sub>D</sub>, *N* |
| Compensador de adelanto | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\ (\alpha<1)$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α |
| Compensador de atraso | $K_c\dfrac{T_2 s+1}{\beta T_2 s+1}\ (\beta>1)$ | *K*<sub>c</sub>, *T*<sub>2</sub>, β |
| Compensador de adelanto-atraso | $K_c\dfrac{T_1 s+1}{\alpha T_1 s+1}\cdot\dfrac{T_2 s+1}{\beta T_2 s+1}$ | *K*<sub>c</sub>, *T*<sub>1</sub>, α, *T*<sub>2</sub>, β |
| Introducir función de transferencia | numerador / denominador (propia) | se puede convertir desde los ajustes PID actuales |

<a id="tab-transfer-functions-controllers"></a>**Tabla 4.2** Las funciones de transferencia de los controladores

Los controladores de tipo PID ofrecen además:

- **PI-D** (derivada sobre la medida): el término D actúa solo sobre *y*, de modo que un escalón de la referencia no provoca un golpe en la señal de control.
- **PID de 2 grados de libertad**: pesos de referencia *b* (proporcional) y *c* (derivativo), $u=K_P(br-y)+\dfrac{K_I}{s}(r-y)+\dfrac{K_D N s}{s+N}(cr-y)$. El diagrama de bloques pasa a la forma $u=C_r(s)r-C(s)y$. Los pesos solo cambian la respuesta a la referencia, no la realimentación (márgenes de estabilidad, respuesta a la perturbación) (sección [10.3](#103-ejercicio-3-ponderación-de-la-referencia-pid-de-2-grados-de-libertad)) [5], [36].
- **Antiwindup**: el integrador se detiene mientras la señal de control está saturada (integración condicional).

### 4.4 Referencia, perturbación y ruido

- **Referencia**: escalón, rampa, parábola, trapecio, pulso (único), onda cuadrada, senoide o impulso, con su instante de inicio, tamaño, periodo, etc. (fórmulas en el apéndice [B](#apéndice-b-señales-de-referencia)).
- **Perturbación**: una perturbación escalón *d* a la entrada de la planta desde un instante dado. Los indicadores incluyen entonces la mayor desviación que causa y el tiempo de recuperación.
- **Ruido de medida**: ruido blanco de desviación típica σ<sub>n</sub> sumado a la salida medida. Los mismos ajustes dan siempre el mismo ruido, así que toda una clase ve el mismo resultado.

### 4.5 Saturación y tiempo de simulación

- **Saturación**: limita la señal de control a \|*u*\| ≤ *u*<sub>max</sub>; el diagrama de bloques incluye un bloque de saturación. Compare la respuesta con y sin antiwindup [5].
- **Tiempo de simulación**: de 0.01 a 10000 s, en la pestaña **Tiempo de simulación** bajo la respuesta temporal. La respuesta se registra en 4000 puntos (capítulo [14](#14-precisión-numérica)).

### 4.6 Arrastrar polos y ceros

En el **Mapa de polos y ceros**, arrastre un polo (×) o un cero (○) de la planta; un par complejo se mueve junto. La planta pasa a **Introducir función de transferencia** con los nuevos factores (se conserva la ganancia en *s* = 0), y todas las gráficas cambian. Así se ve cómo la posición de un polo cambia la respuesta.

## 5. Leer las gráficas

Hay 11 paneles. Este capítulo describe cada panel y las pestañas que tiene debajo, con capturas de pantalla.

> **Consejo**: observe un mismo cambio en varias gráficas a la vez. Al aumentar *K*<sub>P</sub>, por ejemplo, cambian juntos el sobreimpulso de la respuesta temporal, el margen de fase del diagrama de Bode, la distancia del diagrama de Nyquist a −1 y la posición de los polos en lazo cerrado en el mapa de polos y ceros. Muestre de 2 a 4 paneles lado a lado con **Gráficas** y pruébelo.

### 5.1 Diagrama de bloques

La estructura del lazo actual (las señales se nombran en la figura [1.1](#fig-loop)); la saturación, la perturbación y el ruido solo se dibujan si se usan. Arriba a la derecha se cambia entre **Sistema realimentado** (predeterminado) y **Planta sola**. Con la planta sola, la respuesta temporal muestra la respuesta de *P*(*s*) a la entrada ajustada como referencia (*u* → *P*(*s*) → *y*), con los indicadores de esa respuesta. El diagrama de bloques se puede ampliar, mover y guardar como PNG.

### 5.2 Respuesta temporal

Dibuja *r*, *y* y *u*, con los indicadores de respuesta bajo la gráfica. La tabla [5.1](#tab-response-metrics) y la figura [5.1](#fig-step-metrics) los definen.

| Indicador | Definición |
|---|---|
| Tiempo de subida | tiempo que tarda *y* en pasar del 10 % al 90 % de su valor final |
| Sobreimpulso | mayor exceso sobre el valor final (% del valor final) |
| Tiempo de establecimiento | primer instante a partir del cual *y* permanece dentro de ±2 % de su valor final |
| Error en estado estacionario | *r* − *y* al final de la simulación |
| Desviación y recuperación ante la perturbación | mayor desviación de *y* tras la perturbación y el tiempo que tarda en volver |
| Relación de amplitudes y desfase | de *y* en régimen permanente para una referencia senoidal |

<a id="tab-response-metrics"></a>**Tabla 5.1** Indicadores de respuesta

![Definiciones de los indicadores de respuesta](fig/step-metrics.es.svg)

<a id="fig-step-metrics"></a>**Figura 5.1** Los indicadores sobre la respuesta al escalón de un sistema de segundo orden (ζ = 0.4, ω<sub>n</sub> = 1 rad/s): tiempo de subida *t*<sub>r</sub>, sobreimpulso *M*<sub>p</sub> con el tiempo de pico *t*<sub>p</sub>, la banda de ±2 % y el tiempo de establecimiento *t*<sub>s</sub>.

![La respuesta temporal y sus indicadores](img/time-metrics.es.webp)

<a id="fig-time-metrics"></a>**Figura 5.2** Los ajustes del ejercicio 1 (tercer orden, PID: *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4, *K*<sub>D</sub> = 0.5). Arriba: salida *y* y referencia *r*; abajo: señal de control *u*. La línea roja discontinua es el límite de sobreimpulso del 12 %, las líneas verdes punteadas la banda de establecimiento. El tiempo de establecimiento de 8.44 s recibe ✓. Números: ① salida y, ② límite de sobreimpulso (especificación), ③ señal de control u, ④ pestañas bajo la gráfica, ⑤ valor y comprobación del tiempo de establecimiento.

Cuando la respuesta diverge, no se muestran indicadores y el panel lo indica. Las pestañas bajo la gráfica:

- **Indicadores de respuesta**: los valores de la tabla [5.1](#tab-response-metrics), con ✓ o ✗ cuando se usan especificaciones de diseño.
- **Aproximación de segundo orden**: el sobreimpulso, el tiempo de pico, el tiempo de establecimiento y el tiempo de subida según las fórmulas de los libros para los polos dominantes en lazo cerrado (ζ, ω<sub>n</sub>), junto a los valores simulados (relativos al valor final), y si la aproximación es válida (el siguiente polo suficientemente lejos, ningún cero cerca) (figura [5.3](#fig-time-so2)). También se puede dibujar la respuesta aproximada.
- **Modos**: para una referencia escalón, rampa, de aceleración constante, impulso o senoide, *y*(*t*) como suma de los términos de $Y(s)=G_{yr}(s)R(s)$ para cada polo (fracciones parciales) con sus constantes de tiempo; cada término se puede dibujar (figura [5.4](#fig-time-modes)).
- **Tiempo de simulación**: sección [4.5](#45-saturación-y-tiempo-de-simulación).
- **Visualización**: superpone la respuesta de la planta sola a *r*(*t*) (lazo abierto: sin controlador ni realimentación; la referencia entra directamente en *P*(*s*)) para compararla con el lazo cerrado.

![Pestaña «Aproximación de segundo orden»](img/time-so2.es.webp)

<a id="fig-time-so2"></a>**Figura 5.3** La pestaña «Aproximación de segundo orden» para el sistema de la figura [5.2](#fig-time-metrics). El polo dominante es real (−0.3876), así que se aproxima como un sistema de primer orden (constante de tiempo τ = 2.58 s): el tiempo de establecimiento 4τ = 10.3 s y el tiempo de subida 2.2τ = 5.68 s se comparan con la simulación (8.44 s, 3.75 s). El siguiente polo está cerca y hay ceros próximos, así que una nota advierte que la aproximación es burda.

![Pestaña «Modos»](img/time-modes.es.webp)

<a id="fig-time-modes"></a>**Figura 5.4** La pestaña «Modos» para el sistema de la figura [5.2](#fig-time-metrics): *y*(*t*) dividida en un término por polo, como fórmula y como tabla. El término con constante de tiempo 2.58 s (polo −0.3876) es el más lento y determina en gran parte el tiempo de establecimiento.

> **Punto clave**: una respuesta es una suma de términos, uno por polo. El término de un polo *p* = σ + *j*ω se extingue como $e^{\sigma t}$, así que el polo más cercano al eje imaginario (el polo dominante) dura más, y el tiempo de establecimiento es aproximadamente $4/\lvert\sigma\rvert$. Sin embargo, un término con coeficiente pequeño importa menos (vea los coeficientes en la tabla de la figura [5.4](#fig-time-modes)).

### 5.3 Funciones de transferencia y funciones de transferencia del lazo

- **Funciones de transferencia P(s), C(s)**: las fórmulas de *P*(*s*), *C*(*s*) (y *C*<sub>r</sub>(*s*)).
- **Funciones de transferencia del lazo**: las de *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) elegidas con los botones del panel (figura [5.5](#fig-loop-tf)): cada definición y la función racional con números (el tiempo muerto se mantiene como e<sup>−*Ls*</sup>; los factores comunes se mantienen, y la forma reducida aparece en la línea siguiente cuando se cancelan).

Con *P* = *N*<sub>p</sub>/*D*<sub>p</sub> y *C* = *N*<sub>c</sub>/*D*<sub>c</sub>,

$$
L=\frac{N_pN_c}{D_pD_c},\qquad G_{yr}=\frac{N_pN_c}{D_pD_c+N_pN_c},\qquad G_{yd}=\frac{N_pD_c}{D_pD_c+N_pN_c}
$$

El denominador en lazo cerrado $D_pD_c+N_pN_c$ es el polinomio característico; sus raíces son los polos en lazo cerrado.

![Funciones de transferencia del lazo](img/loop-tf.es.webp)

<a id="fig-loop-tf"></a>**Figura 5.5** *L*(*s*) y *G*<sub>yr</sub>(*s*) del ejercicio 1. El denominador de quinto grado *s*<sup>5</sup> + 23*s*<sup>4</sup> + … es el polinomio característico.

> **Punto clave**: los factores comunes no se cancelan para que las cancelaciones polo-cero sigan siendo visibles. Un polo inestable cancelado por un cero del controlador desaparece de *G*<sub>yr</sub> pero permanece en *G*<sub>yd</sub>, y el lazo es inestable frente a perturbaciones.

### 5.4 Polos y ceros

Una tabla de los polos y ceros de las funciones elegidas con los botones entre *P*(*s*), *C*(*s*), *L*(*s*), *S*(*s*), *T*(*s*), *G*<sub>yr</sub>(*s*), *G*<sub>yd</sub>(*s*) (sin cancelar factores comunes). Los polos del semiplano derecho aparecen en rojo. Con tiempo muerto, los polos en lazo cerrado son los de la aproximación de Padé de tercer orden. La sección [11.1](#111-funciones-de-transferencia-polos-y-estabilidad) relaciona la posición de un polo con la respuesta.

### 5.5 Criterio de Routh–Hurwitz

La ecuación característica 1 + *L*(*s*) = 0 y su tabla de Routh para los ajustes actuales (figura [5.6](#fig-routh)): la primera columna en negrita, los valores negativos en rojo; el número de cambios de signo es el número de polos en lazo cerrado en el semiplano derecho. Un cero en la primera columna se sustituye por ε, y una fila de ceros por la derivada del polinomio auxiliar. Debajo, la primera columna con el controlador multiplicado por un factor de ganancia *k* se da como expresiones en *k*, y el rango de *k* en que todas son positivas (para el control P también el rango de *K*<sub>P</sub>) se compara con el rango obtenido del lugar de las raíces (con la aproximación de Padé de tercer orden si hay tiempo muerto) [13], [14].

![La tabla de Routh](img/routh.es.webp)

<a id="fig-routh"></a>**Figura 5.6** Control P (*K*<sub>P</sub> = 2) del tercer orden 1/(*s*+1)<sup>3</sup>. La ecuación característica es *s*<sup>3</sup> + 3*s*<sup>2</sup> + 3*s* + 3 = 0; la primera columna 1, 3, 2, 3 es toda positiva, así que el lazo es estable. La sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) lo resuelve a mano. Números: ① tabla de Routh, ② veredicto, ③ primera columna como expresiones en k, ④ rango estable de k.

### 5.6 Error en estado estacionario

El tipo de *L*(*s*) (número de polos en el origen) y las constantes de error de posición, velocidad y aceleración *K*<sub>p</sub>, *K*<sub>v</sub>, *K*<sub>a</sub> (figura [5.7](#fig-sse)). Los errores en estado estacionario para una referencia escalón, rampa y parábola (unitarias y tal como están ajustadas) y para una perturbación escalón a la entrada de la planta, junto al error al final de la simulación. Con pesos de referencia se calculan a partir de 1 − *G*<sub>yr</sub>(*s*), con los valores de los libros en letra pequeña. Los valores solo son válidos si el lazo cerrado es estable (sección [11.3](#113-error-en-estado-estacionario)).

![El panel del error en estado estacionario](img/sse.es.webp)

<a id="fig-sse"></a>**Figura 5.7** Control P (*K*<sub>P</sub> = 2) del integrador + primer orden 1/(*s*(*s*+1)). *L*(*s*) = 2/(*s*(*s*+1)) es de tipo 1 con *K*<sub>v</sub> = 2: el error en estado estacionario es 0 para un escalón y 1/*K*<sub>v</sub> = 0.5 para una rampa unitaria. Números: ① tipo del sistema, ② constantes de error, ③ errores en estado estacionario respecto a la referencia, ④ error en estado estacionario respecto a una perturbación.

### 5.7 Diagrama de Bode

Ganancia y fase de *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub> y *G*<sub>yr</sub> [11]. Las pestañas bajo la gráfica:

- **Curvas**: botones de las funciones de transferencia dibujadas. **Asíntotas de L** añade las aproximaciones asintóticas de la ganancia y la fase de *L* con las frecuencias de corte (○); **Factores de las asíntotas** dibuja la recta de cada factor (*K*/*s*<sup>*q*</sup>, cada polo y cero, el tiempo muerto), cuya suma es la asíntota (figura [5.8](#fig-bode-asym)).
- **Márgenes de estabilidad**: margen de ganancia, margen de fase, Ms, Mt, ancho de banda y ganancia máxima de la perturbación (sección [11.5](#115-márgenes-de-estabilidad-y-sensibilidad)).
- **Entrada senoidal**: aplica una senoide de ω elegida al sistema elegido en el panel del diagrama de bloques (figura [5.9](#fig-bode-sine)). Elija ω dentro del rango de frecuencias de la gráfica con el deslizador o los botones − y + (en pasos de 0.1 por debajo de 1 y de 0.01 por debajo de 0.1). **Aplicar una senoide con esta ω** convierte esa senoide en la referencia; la relación de amplitudes, el retardo y el desfase del régimen permanente simulado se comparan con *P*(*j*ω) para la planta sola o con *G*<sub>yr</sub>(*j*ω) para el sistema realimentado, y se marcan en ω sobre la gráfica (× simulación, ○ *P* o *G*<sub>yr</sub>).
- **Frecuencia y tiempo**: sitúa el lazo sobre la curva sobreimpulso–margen de fase del lazo de segundo orden $\omega_n^2/(s(s+2\zeta\omega_n))$ y compara el sobreimpulso, el tiempo de establecimiento y el tiempo de subida predichos a partir del margen de fase, ω<sub>gc</sub> y ω<sub>BW</sub> con la simulación (figura [5.10](#fig-bode-freqtime)).
- **Ganancia y fase**: para la planta *P* o el lazo abierto *L*, dibuja la fase junto a la del sistema de fase mínima con la misma ganancia (todos los ceros y polos reflejados al semiplano izquierdo, sin tiempo muerto) y la fase 90° × pendiente/(20 dB/déc) de la relación ganancia-fase de Bode; enumera lo que hace al sistema de fase no mínima (ceros y polos en el semiplano derecho, tiempo muerto, ganancia estática negativa) y da el retraso de fase adicional en ω<sub>gc</sub> (figura [5.11](#fig-bode-gainphase), sección [11.8](#118-sistemas-de-fase-mínima-y-la-relación-ganancia-fase-de-bode)).
- **Frecuencias de corte**: cada frecuencia de corte con sus polos y ceros, la pendiente, la diferencia con la ganancia real y el cambio de fase.
- **Nota**: el rango de frecuencias de los márgenes y cómo se construye la aproximación asintótica (para comprobar un diagrama de Bode dibujado a mano).

![Asíntotas y sus factores](img/bode-asym.es.webp)

<a id="fig-bode-asym"></a>**Figura 5.8** Las asíntotas (rojo discontinuo) y sus factores para *L*(*s*) = 10/((*s*+1)(0.1*s*+1)) (función de transferencia introducida, control P *K*<sub>P</sub> = 1). La ganancia es 20 dB a bajas frecuencias y su pendiente cambia en −20 dB/déc en los cortes 1 rad/s y 10 rad/s. La tabla de abajo es la pestaña «Frecuencias de corte». La sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) lo resuelve a mano. Números: ① asíntota de la ganancia, ② asíntota de la fase, ③ tabla de las frecuencias de corte.

![Entrada senoidal](img/bode-sine.es.webp)

<a id="fig-bode-sine"></a>**Figura 5.9** Una senoide de ω = 1 rad/s en el control PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.5) de un segundo orden (ζ = 0.3). La relación de amplitudes simulada 1.389 (2.85 dB) y el desfase −56.3° coinciden con \|*G*<sub>yr</sub>(*j*1)\| = 2.84 dB y ∠*G*<sub>yr</sub>(*j*1) = −56.3° del diagrama de Bode. Números: ① frecuencia angular ω, ② «Aplicar una senoide con esta ω», ③ deslizador de ω, ④ simulación comparada con el diagrama de Bode.

![Frecuencia y tiempo](img/bode-freqtime.es.webp)

<a id="fig-bode-freqtime"></a>**Figura 5.10** Control P (*K*<sub>P</sub> = 1) del integrador + primer orden 1/(*s*(*s*+1)). El margen de fase de 51.8° corresponde a un sistema de segundo orden con ζ = 0.5; el sobreimpulso predicho de 16.3 % y el tiempo de establecimiento de 8.0 s casi coinciden con los simulados, 16.4 % y 8.09 s.

![El diagrama de Bode con la pestaña «Ganancia y fase»](img/bode-gainphase.es.webp)

<a id="fig-bode-gainphase"></a>**Figura 5.11** Control PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5) de la planta de fase no mínima *K*(1 − τ*s*)/((*T*<sub>1</sub>*s*+1)(*T*<sub>2</sub>*s*+1)), con el lazo abierto *L* elegido en la pestaña «Ganancia y fase». La fase (azul) se retrasa respecto a la del sistema de fase mínima con la misma ganancia (naranja) en el retraso del cero del semiplano derecho. Números: ① elección del sistema (P(s) o L(s)), ② ganancia (la misma para ambos), ③ fase de L(s), ④ fase del sistema de fase mínima con la misma ganancia, ⑤ causas y retraso adicional.

El rango de frecuencias se fija automáticamente a partir de los polos, los ceros, el tiempo muerto y el tiempo de simulación. Escriba valores en **Rango de frecuencias** bajo la gráfica para fijarlo a mano; **auto** vuelve al rango automático, igual que un cambio de los polos, los ceros, el tiempo muerto o el tiempo de simulación. Los márgenes de estabilidad usan siempre el rango automático.

> **Punto clave**: el eje de frecuencias de un diagrama de Bode es logarítmico, así que una división (una década) es un factor 10. Una pendiente de ganancia de −20 dB/déc significa «diez veces la frecuencia, una décima parte de la ganancia».

### 5.8 Diagrama de Nyquist

*L*(*j*ω) alrededor del punto −1 (continuo para ω > 0, discontinuo para ω < 0). Se puede mostrar un círculo de radio 1/Ms [10].

- **Criterio de estabilidad de Nyquist**: el número *P* de polos en lazo abierto en el semiplano derecho, el número *N* de rodeos de −1 en sentido horario (la suma de los cruces del eje real a la izquierda de −1, contados uno a uno) y el número *Z* = *N* + *P* de polos en lazo cerrado en el semiplano derecho (figura [5.12](#fig-nyq-crit)). El elemento de visualización «Cruces del eje real a la izquierda de −1» marca los cruces (▲ +1, ▼ −1).
- **Imagen del contorno**: siga el contorno de Nyquist en el plano *s* con el deslizador o **▶ Reproducir** (figura [5.13](#fig-nyq-map)). El punto del contorno, su imagen *L*(*s*) en la gráfica y la flecha desde −1 se mueven juntos; las vueltas de la flecha en sentido horario suman *N*.

![El diagrama de Nyquist y el criterio](img/nyq-crit.es.webp)

<a id="fig-nyq-crit"></a>**Figura 5.12** Control PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 1) de la planta inestable *K*/(*Ts* − 1): *P* = 1 y *N* = −1 (una vez en sentido antihorario), así que *Z* = 0 y el lazo cerrado es estable. Números: ① el punto −1, ② tabla del criterio (P, N, Z y cómo se cuenta N).

![Imagen del contorno](img/nyq-map.es.webp)

<a id="fig-nyq-map"></a>**Figura 5.13** La pestaña «Imagen del contorno» para el sistema de la figura [5.12](#fig-nyq-crit). Un punto sigue el contorno de Nyquist en el plano *s* abajo a la izquierda (evitando el polo en el origen con un pequeño semicírculo), y su imagen *L*(*s*) con la flecha desde −1 se mueve en la gráfica de arriba.

### 5.9 Diagrama de Nichols

La ganancia [dB] de *L*(*j*ω) frente a su fase [grados], sobre los contornos M donde \|*T*(*j*ω)\| en lazo cerrado es constante (etiquetados en dB), con el punto crítico (−180°, 0 dB) (figura [5.14](#fig-nichols)). El mayor M que toca la curva es el pico de resonancia *M*<sub>t</sub>; los márgenes de estabilidad se leen donde la curva cruza −180° y 0 dB [2], [35].

![El diagrama de Nichols](img/nichols.es.webp)

<a id="fig-nichols"></a>**Figura 5.14** El diagrama de Nichols de *L*(*j*ω) del ejercicio 1. La × roja es el punto crítico (−180°, 0 dB). Donde la curva cruza −180° su ganancia está por debajo de 0 dB (pasa por debajo del punto crítico), así que hay margen de ganancia.

### 5.10 Mapa de polos y ceros y lugar de las raíces

Los polos en lazo cerrado (●), los polos y ceros de la planta y del controlador, el lugar de las raíces, una rejilla de ζ y ω<sub>n</sub>, la estabilidad, el rango estable de *k* y una lista de los polos [12].

- El **lugar de las raíces** es el camino de los polos en lazo cerrado cuando la ganancia del lazo se multiplica por *k* (de 0 a ∞). Al pasar el puntero se muestran ahí *k*, el polo, ζ y ω<sub>n</sub>; al hacer clic ese *k* se aplica a la ganancia del controlador. El tiempo muerto se trata con la aproximación de Padé de tercer orden; la saturación no se incluye.
- **Reglas de construcción del lugar de las raíces** dibuja el lugar sobre el eje real, las asíntotas y su centro, los puntos de ruptura y de llegada, los cruces con el eje imaginario y los ángulos de salida y de llegada, y la pestaña **Reglas del lugar** indica cómo se obtienen y sus valores (figura [5.15](#fig-pz-rules)). Úselo para comprobar un lugar de las raíces dibujado a mano.
- **Parámetro** (junto al lugar de las raíces) dibuja en su lugar el lugar cuando un parámetro de la planta o del controlador (*K*<sub>I</sub>, *T*, ζ, …) va de 1/1000 a 1000 veces su valor (lugar de las raíces paramétrico) (figura [5.16](#fig-pz-param)). Al pasar el puntero se muestra el valor y al hacer clic se aplica; el rango del parámetro con lazo cerrado estable se muestra bajo la gráfica.
- Los polos y ceros de la planta se pueden arrastrar (sección [4.6](#46-arrastrar-polos-y-ceros)).

![Las reglas de construcción del lugar de las raíces](img/pz-rules.es.webp)

<a id="fig-pz-rules"></a>**Figura 5.15** Lugar de las raíces del control P del tercer orden con sus reglas de construcción: asíntotas (60°, 180°, −60°, centro −1), cruces con el eje imaginario (*s* = ±*j*1.732, *k* = 4) y ángulos de salida. Números: ① asíntota, ② cruce con el eje imaginario, ③ tabla de las reglas de construcción.

![El lugar de las raíces paramétrico](img/pz-param.es.webp)

<a id="fig-pz-param"></a>**Figura 5.16** El lugar de las raíces paramétrico en *K*<sub>I</sub> para el control PI (*K*<sub>P</sub> = 1) del tercer orden. La pestaña «Rangos de ganancia» da el rango estable 0 < *K*<sub>I</sub> < 1.558.

> **Punto clave**: cuanto más se acercan los polos en lazo cerrado al eje imaginario en el lugar de las raíces, más oscilatoria es la respuesta y más tarda en establecerse. La rejilla de ζ (semirrectas desde el origen) son líneas de igual coeficiente de amortiguamiento: los polos arriba a la izquierda de una semirrecta tienen mayor ζ y, por tanto, menor sobreimpulso.

## 6. Trabajar con las gráficas

### 6.1 Ampliar y mover

- Gire la **rueda** sobre una gráfica para ampliar (<span class="kbd">Shift</span>: solo horizontal, <span class="kbd">Alt</span>: solo vertical), **arrastre** para mover y haga **doble clic** para ajustar. Al pasar el puntero aparecen los botones **＋**, **−**, **Ajustar** y **PNG**. El diagrama de bloques se amplía igual.
- Al pasar el puntero sobre una curva se muestra su valor en ese punto.

### 6.2 Disposición y tamaño

Elija la disposición en **Visualización › Disposición** (tabla [6.1](#tab-choices-plot-arrangement)).

| Disposición | Distribución |
|---|---|
| 1 columna, 2 columnas, una fila | El diagrama de bloques arriba a todo lo ancho, los demás paneles debajo |
| Libre (arrastrar ⠿) | Hasta 4 columnas; arrastre el **⠿** de un panel (o su título) a otro lugar, otra columna o una columna nueva |
| Filas (arrastrar ⠿) | De 1 a 3 paneles lado a lado en cada fila; arrastre **⠿** a otra fila o a una fila nueva |

<a id="tab-choices-plot-arrangement"></a>**Tabla 6.1** Las opciones de disposición

- Arrastre el borde inferior de un panel o el límite entre columnas para cambiar el tamaño; el doble clic vuelve al tamaño original y <span class="kbd">Esc</span> durante el arrastre lo cancela. Los tiradores también funcionan con las teclas de flecha.
- El botón **⧉** en el título de un panel, o arriba a la derecha de una tarjeta del panel de ajustes, lo abre en una ventana aparte del navegador, donde funciona como en la página (un panel sigue los ajustes; una tarjeta cambia el sistema). **↩** o cerrar la ventana lo devuelve. Mientras una tarjeta está en su ventana, elegirla en el panel de ajustes muestra una nota con botones para mostrar su ventana o devolverla. Si el navegador bloquea las ventanas emergentes, un mensaje lo indica.
- El manual de usuario también tiene **⧉**. Las ventanas se cierran con la página; tras recargarla, **Visualización › Volver a abrir las ventanas aparte** abre las que estaban abiertas, en su lugar (una ventana cerrada a mano no se vuelve a abrir). Un navegador que abre solo una ventana por clic muestra las demás en una barra, que se abren de una en una con **Abrir la siguiente**.
- Las áreas bajo las gráficas (indicadores, elementos de visualización, notas) se cambian con pestañas; sus tiradores las escalan o las ocultan.
- El navegador recuerda la disposición. **Visualización › Restablecer la disposición** vuelve a la inicial.

Los botones de arriba a la derecha del panel de ajustes, de sus tarjetas, de los paneles y de las áreas bajo los gráficos (figura [6.1](#fig-corner)) hacen lo que indica la tabla [6.2](#tab-buttons-top-right).

![Los botones de arriba a la derecha](img/corner.es.webp)

<a id="fig-corner"></a>**Figura 6.1** Los botones de arriba a la derecha. Números: ① ⇔ del panel de ajustes, ② ⧉ de una tarjeta, ③ Guardar datos (CSV), ④ MATLAB (y Python al lado), ⑤ Sistema realimentado y Planta sola, ⑥ ⇤, ⑦ ⧉, ⑧ ×, ⑨ ▴ del área bajo el gráfico.

| Botón | Dónde | Qué hace |
|---|---|---|
| ① ⇔ | Panel de ajustes | Ensancha el panel de ajustes a la mitad de la ventana; de nuevo, ancho predeterminado (**≪** arriba a la izquierda lo pliega) |
| ② ⧉ / ↩ | Cada tarjeta del panel de ajustes | Abre la tarjeta en una ventana aparte del navegador, donde cambia el sistema como en la página; ↩ (en la ventana) o cerrar la ventana la devuelve |
| ③ **Guardar datos (CSV)** | Título de cada panel | Guarda los datos del gráfico o de la tabla en un archivo CSV |
| ④ **MATLAB**, **Python** | Título de los paneles de funciones de transferencia | Copian las funciones de transferencia como código para pegar en MATLAB o Python |
| ⑤ **Sistema realimentado**, **Planta sola** | Título del diagrama de bloques | Muestra el lazo, o la planta sola (la respuesta temporal muestra entonces la de la planta) |
| ⑥ ⇤ / ⇥ | Título de cada panel | Coloca el panel bajo el panel de ajustes, con su ancho; ⇥ (mostrado allí) lo devuelve al área de gráficos |
| ⑦ ⧉ / ↩ | Título de cada panel | Abre el panel en una ventana aparte, actualizada con los ajustes; ↩ (en la ventana) o cerrar la ventana lo devuelve |
| ⑧ × | Extremo derecho del título de cada panel | Oculta el panel; se vuelve a mostrar desde **Gráficas** (o **Análisis y diseño**). El último panel mostrado no se puede ocultar |
| ⑨ ▴ / ▾ | A la derecha de las pestañas bajo un gráfico | Minimiza el área bajo el gráfico a sus pestañas; ▾ o una pestaña la muestra de nuevo |

<a id="tab-buttons-top-right"></a>**Tabla 6.2** Los botones de arriba a la derecha

### 6.3 Guardar datos e imágenes

- **Guardar datos (CSV)** en el título de un panel guarda sus datos, y **PNG** su imagen. Donde no se pueden guardar archivos, se copian al portapapeles.
- Los paneles **Funciones de transferencia P(s), C(s)** y **Funciones de transferencia del lazo** guardan los coeficientes del numerador y del denominador (la potencia más alta de *s* primero) con el tiempo muerto.
- Los botones **MATLAB** y **Python** copian las funciones de transferencia como código para pegar en MATLAB (Control System Toolbox, con el tiempo muerto) o en Python (python-control, tiempo muerto por una aproximación de Padé), de modo que un sistema estudiado en el simulador puede pasar a un informe o a otra herramienta.

## 7. Ayudas al diseño

### 7.1 Especificaciones de diseño

En **Análisis y diseño › Especificaciones de diseño**, elija las especificaciones que se usarán y sus valores (apéndice [C](#apéndice-c-especificaciones-de-diseño)). Cada una se juzga ✓ o ✗. **Mostrar las especificaciones en las gráficas** dibuja sus líneas en las gráficas y, en el mapa de polos y ceros, la región donde deben estar los polos y el rango de *k* del lugar de las raíces que los mantiene allí.

### 7.2 Reglas de sintonía automática

En **Análisis y diseño › Sintonía automática (reglas de sintonía)**, elija una regla y el tipo de controlador (P, PI, PID): se muestran el modelo obtenido de la planta y las ganancias calculadas. **Aplicar al controlador** las pasa al controlador. Cuando una regla no se puede usar (por ejemplo, con una planta inestable), se indica el motivo [6]–[9].

Las reglas de respuesta al escalón [6], CHR [7], IMC [8] y SIMC [9] usan un modelo de primer orden + tiempo muerto $Ke^{-Ls}/(Ts+1)$ de la respuesta al escalón (*R* = *K*/*T* es la pendiente de la tangente); la regla de la ganancia última [6] usa la ganancia *K*<sub>u</sub> con la que el control P alcanza el límite de estabilidad y el periodo *P*<sub>u</sub> de la oscilación. Las ganancias del PID son $K_I=K_P/T_i$ y $K_D=K_P T_d$ (tabla [7.1](#tab-tuning-rules)).

| Regla | P: *K*<sub>P</sub> | PI: *K*<sub>P</sub>, *T*<sub>i</sub> | PID: *K*<sub>P</sub>, *T*<sub>i</sub>, *T*<sub>d</sub> |
|---|---|---|---|
| Ziegler–Nichols (respuesta al escalón) | 1/(*RL*) | 0.9/(*RL*), 3.33*L* | 1.2/(*RL*), 2*L*, 0.5*L* |
| Ziegler–Nichols (ganancia última) | 0.5*K*<sub>u</sub> | 0.45*K*<sub>u</sub>, *P*<sub>u</sub>/1.2 | 0.6*K*<sub>u</sub>, *P*<sub>u</sub>/2, *P*<sub>u</sub>/8 |
| CHR (referencia, 0 % de sobreimpulso) | 0.3/(*RL*) | 0.35/(*RL*), 1.2*T* | 0.6/(*RL*), *T*, 0.5*L* |
| CHR (referencia, 20 % de sobreimpulso) | 0.7/(*RL*) | 0.6/(*RL*), *T* | 0.95/(*RL*), 1.4*T*, 0.47*L* |
| CHR (perturbación, 0 % de sobreimpulso) | 0.3/(*RL*) | 0.6/(*RL*), 4*L* | 0.95/(*RL*), 2.4*L*, 0.42*L* |
| CHR (perturbación, 20 % de sobreimpulso) | 0.7/(*RL*) | 0.7/(*RL*), 2.3*L* | 1.2/(*RL*), 2*L*, 0.42*L* |
| IMC (modelo de primer orden + tiempo muerto) | — | (2*T*+*L*)/(2*K*λ), *T*+*L*/2 | (2*T*+*L*)/(*K*(2λ+*L*)), *T*+*L*/2, *TL*/(2*T*+*L*) |
| SIMC (Skogestad) | — | 1/(*R*(τ<sub>c</sub>+*L*)), min(*T*, 4(τ<sub>c</sub>+*L*)) | la forma serie *K*<sub>c</sub> = τ<sub>1</sub>/(*k*(τ<sub>c</sub>+θ)), τ<sub>I</sub> = min(τ<sub>1</sub>, 4(τ<sub>c</sub>+θ)), τ<sub>D</sub> = τ<sub>2</sub> convertida a la forma ideal |

<a id="tab-tuning-rules"></a>**Tabla 7.1** Reglas de sintonía (la constante de tiempo del filtro IMC λ, salvo que se indique, es max(1.7*L*, 0.25*T*) para PI y max(0.8*L*, 0.25*T*) para PID; la constante de tiempo en lazo cerrado τ<sub>c</sub> de SIMC [9], salvo que se indique, es *L*, y con un integrador *T*<sub>i</sub> = 4(τ<sub>c</sub>+*L*); el PID de SIMC usa el modelo de segundo orden + tiempo muerto *k*, τ<sub>1</sub>, τ<sub>2</sub>, θ construido a partir de la función de transferencia con la regla de la mitad: de las constantes de tiempo de los polos reales, la mayor primero, τ<sub>2</sub> recibe la mitad de la tercera, y θ es el tiempo muerto más las constantes de tiempo de los ceros en el semiplano derecho, la mitad de la tercera y todas las menores; cuando los polos son un único par complejo, *K*<sub>P</sub> = 2τ<sub>0</sub>ζ/(*k*(τ<sub>c</sub>+θ)), *T*<sub>i</sub> = 2τ<sub>0</sub>ζ, *T*<sub>d</sub> = τ<sub>0</sub>/(2ζ))

![La tarjeta de sintonía automática](img/tune-card.es.webp)

<a id="fig-tune-card"></a>**Figura 7.1** La tarjeta con el PID de CHR (referencia, 0 % de sobreimpulso) para la planta del ejercicio 1 (tercer orden): el modelo *K* = 1, *T* = 3.695, *L* = 0.8055 obtenido de la respuesta al escalón, y las ganancias *K*<sub>P</sub> = 2.752, *K*<sub>I</sub> = 0.7449, *K*<sub>D</sub> = 1.108 según las fórmulas de la tabla [7.1](#tab-tuning-rules). Números: ① regla de sintonía, ② tipo de controlador, ③ modelo y ganancias, ④ Aplicar al controlador.

> **Punto clave**: las reglas de sintonía son reglas empíricas para un modelo que aproxima la planta como primer orden + tiempo muerto. Cuando la aproximación es burda, la respuesta puede no ser la que busca la regla (por eso las tres reglas de la sección [10.1](#101-ejercicio-1-control-pid-de-una-planta-de-tercer-orden) dan resultados tan distintos). Tome el resultado de una regla como punto de partida y ajústelo según las especificaciones.


### 7.3 Diseño de compensadores de adelanto y atraso

En **Análisis y diseño › Diseño de compensadores de adelanto y atraso**, elija un compensador de adelanto o de atraso e introduzca el margen de fase objetivo PM\*, la ganancia *K*<sub>c</sub> (fijada por el error en estado estacionario) y un margen adicional θ. A partir de la respuesta en frecuencia de *K*<sub>c</sub>*P*(*s*), la tarjeta muestra cada paso del procedimiento clásico: [2], [3]

- **Adelanto**: la fase que hay que añadir φ<sub>m</sub>, $\alpha=(1-\sin\varphi_m)/(1+\sin\varphi_m)$, la nueva frecuencia de cruce ω<sub>m</sub> donde \|*K*<sub>c</sub>*P*\| = √α, y $T_1=1/(\omega_m\sqrt{\alpha})$.
- **Atraso**: la nueva frecuencia de cruce ω donde la fase es −180° + PM\* + θ, β a partir de la ganancia allí, y *T*<sub>2</sub> = 10/ω.
- **Adelanto-atraso**: la nueva frecuencia de cruce ω<sub>c</sub> (la frecuencia de cruce de fase de *K*<sub>c</sub>*P*, o un valor introducido), la fase φ<sub>m</sub> que hay que añadir allí, α, $T_1=1/(\omega_c\sqrt{\alpha})$, β = \|*K*<sub>c</sub>*P*(*j*ω<sub>c</sub>)\|/√α y *T*<sub>2</sub> = 10/ω<sub>c</sub>.

El margen de fase resultante se muestra al final, y **Aplicar al controlador** fija el compensador. Si el margen no llega al objetivo (en un compensador de adelanto, cuando el cruce se desplaza a donde la fase cae rápido), aumente θ.

La fase que añade un compensador de adelanto $K_c(T_1s+1)/(\alpha T_1s+1)$ es máxima en ω<sub>m</sub> = 1/(*T*<sub>1</sub>√α), donde vale

$$
\varphi_m=\arcsin\frac{1-\alpha}{1+\alpha}
$$

Allí la ganancia se multiplica por 1/√α (−10 log<sub>10</sub>α dB), así que elegir como nuevo cruce la frecuencia donde la ganancia sin compensar es √α añade la fase de la forma más eficiente (figura [7.2](#fig-comp-card)).

![La tarjeta de diseño de un compensador de adelanto](img/comp-card.es.webp)

<a id="fig-comp-card"></a>**Figura 7.2** La tarjeta diseñando un compensador de adelanto para el integrador + primer orden 1/(*s*(*s*+1)) con PM\* = 50°, *K*<sub>c</sub> = 10 y θ = 5°. Añade 37.04° al margen de fase sin compensar de 17.96° (cruce en 3.084 rad/s), lo que da un margen de fase de 49.77° con el cruce en 4.425 rad/s. Números: ① tipo de compensador, ② pasos del diseño, ③ Aplicar al controlador.


**Compensador de adelanto (lugar de las raíces)** toma el coeficiente de amortiguamiento ζ y la frecuencia natural ω<sub>n</sub> de los polos dominantes $s_d=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$ que se quieren situar. La tarjeta sigue el método del lugar de las raíces: la fase φ que debe añadir el compensador en *s*<sub>d</sub> según la condición de ángulo, el cero y el polo por el método de la bisectriz, y la ganancia según la condición de módulo. Después muestra los polos en lazo cerrado compensados y avisa cuando *s*<sub>d</sub> no es dominante.

### 7.4 Prealimentación y control en cascada

En **Análisis y diseño › Prealimentación y control en cascada**: Elija **Prealimentación de la referencia**, **Prealimentación de la perturbación** o **Control en cascada**; la tarjeta muestra la estructura como diagrama de bloques con sus parámetros. Con **Aplicar** marcado, el panel **Respuesta temporal** dibuja la estructura simulada con la planta y el controlador actuales junto a solo realimentación (a trazos), en lugar de la salida de los ajustes, y debajo una tabla en lugar de las tarjetas de indicadores (sobreimpulso, tiempo de establecimiento y de subida, o la mayor desviación por la perturbación escalón y el tiempo de recuperación, e IAE). Un cambio en la tarjeta se refleja al instante. Mientras se aplica, el panel **Diagrama de bloques** muestra la estructura (un clic en r, C(s), P(s) o d abre su tarjeta; un clic en un bloque de la propia estructura, K_ff, K_d/(T_m s + 1), C1(s) o P1(s), abre esta tarjeta). La perturbación escalón de la prealimentación de la perturbación y de la cascada es la de **Sistema › Perturbación d** (magnitud e instante); aplicar la activa.

- Un *K*<sub>ff</sub> vacío significa 1/*P*(0).
- La prealimentación de la perturbación resta *K*<sub>d</sub>*d* medida a través de una constante de tiempo *T*<sub>m</sub>.
- El control en cascada añade un actuador *K*<sub>1</sub>/(*T*<sub>1</sub>*s* + 1) y un lazo interno *C*<sub>1</sub>(*s*) = *K*<sub>c</sub>(1 + 1/(*T*<sub>i</sub>*s*)).

Las demás gráficas mantienen el lazo único.

![La tarjeta de prealimentación](img/ff-card.es.webp)

<a id="fig-ff-card"></a>**Figura 7.3** Prealimentación de la perturbación (*K*<sub>d</sub> = 1, *T*<sub>m</sub> = 0) añadida al control PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.4) del tercer orden. La mayor desviación causada por la perturbación *d* = 0.5 en *t* = 10 s baja de 0.2547 a 0, y el IAE de 3.65 a 2.60. La perturbación se mide y se cancela a la entrada de la planta, así que actúa antes de que la realimentación note un error. Números: ① Aplicar, ② Estructura, ③ Diagrama de bloques, ④ las dos respuestas, ⑤ la tabla de sus indicadores.

### 7.5 Barrido de parámetro

En **Análisis y diseño › Barrido de parámetro**, elija un parámetro de la planta o del controlador e introduzca hasta 8 valores separados por comas. Los resultados de todos los valores se superponen en colores distintos en cada gráfica, y una tabla da el sobreimpulso, el tiempo de establecimiento, los márgenes de estabilidad, la estabilidad y la comprobación de las especificaciones. Al hacer clic en una fila se usa ese valor. Muestra de un vistazo la tendencia al cambiar un parámetro (sección [10.2](#102-ejercicio-2-control-pi-de-una-planta-con-tiempo-muerto)).

![Barrido de parámetro](img/sweep.es.webp)

<a id="fig-sweep"></a>**Figura 7.4** La respuesta temporal del controlador del ejercicio 1 con *K*<sub>P</sub> barrido en 0.5, 1, 2 y 4. Cuanto mayor es *K*<sub>P</sub>, más rápida es la respuesta, pero mayores son el sobreimpulso y el pico de la señal de control.


### 7.6 Comparar respuestas

**Archivo › Comparar y restablecer › Conservar la respuesta actual** guarda la respuesta actual como una línea gris (hasta 4) para compararla con la respuesta tras un cambio. **Borrar las conservadas** las elimina; **Restablecer valores predeterminados** restaura los ajustes iniciales. Las líneas grises se dibujan en y(t) y en u(t). Una etiqueta escrita en **Etiqueta de la respuesta a retener** antes de retener (por ejemplo K_P = 1) da nombre a la línea en las leyendas; las etiquetas de las respuestas retenidas se cambian en la lista bajo los botones (vacía: Conservada n).

## 8. Ejercicios y tareas de diseño

El menú **Ejercicios** abre tres tarjetas para que los estudiantes trabajen por su cuenta: [17], [20]

- **Ejercicio de estimación** (dos clases): estimar los parámetros de una planta oculta a partir de una gráfica (sección [8.1](#81-ejercicio-de-estimación)).
- **Ejercicios de autoevaluación** (13 clases): introducir las respuestas para que se comprueben y ver la solución paso a paso (sección [8.2](#82-ejercicios-de-autoevaluación)).
- **Tareas de diseño** (siete clases): ajustar uno mismo un controlador y que se califique según especificaciones (sección [8.3](#83-tareas-de-diseño)).

En lugar de por tarjeta, el menú enumera todas las clases bajo seis temas en el orden de aprendizaje (tabla [8.1](#tab-exercises-topic); en una pantalla ancha los temas se colocan uno junto a otro en columnas, sección [17.6](#176-menú-ejercicios)), para que los estudiantes lo recorran a lo largo del curso (tabla [12.1](#tab-course-plan)).

| Tema | Ejercicio de estimación | Ejercicios de autoevaluación | Tareas de diseño |
|---|---|---|---|
| 1. Funciones de transferencia y diagramas de bloques | | Función de transferencia de un modelo físico, Reducción de diagramas de bloques | |
| 2. Respuesta transitoria | Estimar la planta a partir de su respuesta al escalón | Respuesta transitoria de un sistema de segundo orden, Polos y respuestas al escalón, Fracciones parciales y respuesta al escalón | |
| 3. Estabilidad y error en estado estacionario | | Tabla de Routh, Error en estado estacionario | |
| 4. Respuesta en frecuencia | Estimar la planta a partir de su diagrama de Bode | Respuesta estacionaria a una entrada senoidal, Asíntotas del diagrama de Bode, Criterio de estabilidad de Nyquist, Márgenes de estabilidad en el diagrama de Bode | |
| 5. Lugar de las raíces | | Reglas de construcción del lugar de las raíces, Ganancia sobre el lugar de las raíces | |
| 6. Diseño del controlador | | | Especificaciones de la respuesta al escalón, Márgenes de estabilidad y tiempo de establecimiento, Compensador de adelanto y atraso, Rechazo de perturbaciones, Control de dos grados de libertad, Estabilización de una planta inestable, Saturación y antiwindup |

<a id="tab-exercises-topic"></a>**Tabla 8.1** Los ejercicios por tema (el orden del menú **Ejercicios**)

Cada tarjeta genera su enunciado a partir del **Número de ejercicio** con un generador aleatorio, de modo que el mismo número da el mismo enunciado: un profesor puede dar a todos el mismo enunciado por su número y guardarlo en un escenario (capítulo [9](#9-guardar-y-compartir)). **Nuevo ejercicio** elige un número al azar.

### 8.1 Ejercicio de estimación

La tarjeta **Ejercicio de estimación** pide los parámetros de una planta oculta, leídos en una gráfica de su respuesta. Introduzca las estimaciones y pulse **Comprobar**: la respuesta de las estimaciones se superpone a la verdadera, y las estimaciones dentro del 10 % reciben ✓. **Mostrar la solución** da los valores verdaderos, y **Usar esta planta** pone esa planta en el simulador.

#### Estimar la planta a partir de su respuesta al escalón

- **Enunciado**: la respuesta al escalón unitario de una planta oculta $P(s)=Ke^{-Ls}/(Ts+1)$ (*K* = 0.5–3, *T* = 0.5–5 s, *L* = 0.1 s hasta *T*); al pasar el puntero se leen *t* e *y*.
- **Respuestas**: *K*, *T* y *L*.
- **Cómo**: *K* es el valor final (la respuesta a un escalón unitario tiende a *K*), *L* el instante en que la respuesta empieza a moverse, y *T* el instante en que alcanza el 63.2 % del valor final menos *L*.
- **Comprobación**: compare la respuesta superpuesta de las estimaciones con la verdadera; donde se separan se ve qué valor está mal.

<!-- BEGIN:exe_step -->
**Ejemplo** (ejercicio número 5)

La planta oculta es $P(s)=\dfrac{2.26}{4s+1}e^{-0.7s}$. La respuesta empieza a moverse en *t* = 0.7 s (*L* = 0.7 s) y se estabiliza en 2.26 (*K* = 2.26). Alcanza el 63.2 % del valor final (*y* = 1.428) en *t* = 4.7 s, así que *T* = 4.7 − 0.7 = 4 s.
<!-- END:exe_step -->

![Ejercicio de estimación (respuesta al escalón)](img/ex-step.es.webp)

<a id="fig-ex-step"></a>**Figura 8.1** La gráfica del ejercicio de estimación «Respuesta al escalón» (ejercicio número 5). Números: ① la respuesta empieza a moverse en *t* = 0.7 s (*L*), ② alcanza el 63.2 % del valor final (*y* = 1.43) en *t* = 4.7 s (*L* + *T*), ③ el valor final 2.26 (*K*).

#### Estimar la planta a partir de su diagrama de Bode

- **Enunciado**: la ganancia y la fase de una planta oculta; al pasar el puntero se leen ω, la ganancia y la fase. El número de ejercicio elige una de tres plantas, y los campos llevan sus nombres:
  - $K/((T_1s+1)(T_2s+1))$ (*T*<sub>2</sub> es de 1/5 a 1/20 de *T*<sub>1</sub>)
  - $Ke^{-Ls}/(Ts+1)$
  - $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ (ζ = 0.1–0.7)
- **Respuestas**: *K*, *T*<sub>1</sub>, *T*<sub>2</sub> (en cualquier orden); o *K*, *T*, *L*; o *K*, ω<sub>n</sub>, ζ.
- **Cómo**: lea *K* en la ganancia a bajas frecuencias 20 log<sub>10</sub>*K*. La *T* de un primer orden se lee en la frecuencia de corte 1/*T*, donde la ganancia ha bajado 3 dB y la fase vale −45°. El tiempo muerto *L* sale del retraso de fase adicional ω*L* que el primer orden solo no explica. En un sistema de segundo orden ω<sub>n</sub> está donde la fase vale −90°, y ζ se lee en la altura del pico de resonancia (más alto cuanto menor es ζ).

### 8.2 Ejercicios de autoevaluación

La tarjeta **Ejercicios de autoevaluación** propone enunciados que comprueban sus propias respuestas. La tabla [8.2](#tab-kinds-self-check-exercise) enumera las clases en el orden de los temas. Todas funcionan igual:

- **Comprobar** marca cada respuesta con ✓ o ✗; la tolerancia se indica en el texto de la tarjeta (casi siempre 2 %).
- **Mostrar la solución** da todos los valores.
- **Mostrar los pasos** muestra la solución paso a paso con los números del enunciado (el botón pasa a ser **Paso siguiente**).
- **Usar esta planta**, tras la solución o el último paso, convierte el sistema del enunciado en la planta, para comprobar la respuesta en el diagrama de Bode, la tabla de Routh, el mapa de polos y ceros, etc., del simulador.
- Una respuesta de varios valores (frecuencias de corte, ángulos de las asíntotas, …) se introduce con comas entre ellos, en cualquier orden.

<!-- BEGIN:exe_bodedead -->
**Ejemplo** (ejercicio número 1)

La planta oculta es $Ke^{-Ls}/(Ts+1)$. La ganancia a bajas frecuencias, 8.53 dB, da *K* = 2.67, y el quiebre donde la ganancia ha bajado 3 dB, en ω = 0.2941 rad/s, da *T* = 3.4 s. Allí la fase sería −45° para el retardo de primer orden solo, pero es -55.95°: el atraso adicional ω*L* da *L* = 0.65 s.
<!-- END:exe_bodedead -->

![Ejercicio de estimación (diagrama de Bode)](img/ex-bode.es.webp)

<a id="fig-ex-bode"></a>**Figura 8.2** Las gráficas del ejercicio de estimación «Diagrama de Bode» (ejercicio número 1). Números: ① la ganancia a bajas frecuencias 8.53 dB (*K* = 2.67), ② el corte donde la ganancia ha bajado 3 dB, ω = 0.294 rad/s (*T* = 3.4 s), ③ la fase allí, −56.0° (−45° para el primer orden solo; la diferencia es el retraso del tiempo muerto *L* = 0.65 s).

<!-- BEGIN:exe_bodelags -->
**Ejemplo** (ejercicio número 2)

La planta oculta es $K/((T_1s+1)(T_2s+1))$. La ganancia a bajas frecuencias, 11.43 dB, da *K* = 10<sup>11.43/20</sup> = 3.73. El primer quiebre, donde la ganancia empieza a caer (fase cerca de −45°), en ω = 0.1111 rad/s da *T*<sub>1</sub> = 1/0.1111 = 9 s, y el segundo, donde la pendiente pasa a −40 dB/déc, en ω = 1.111 rad/s da *T*<sub>2</sub> = 0.9 s.
<!-- END:exe_bodelags -->

![Estimación a partir del diagrama de Bode (dos primeros órdenes)](img/ex-bode-lags.es.webp)

<a id="fig-ex-bode-lags"></a>**Figura 8.3** La ganancia del ejercicio de estimación «Diagrama de Bode» (ejercicio número 2, $K/((T_1s+1)(T_2s+1))$). Números: ① la ganancia a bajas frecuencias 11.4 dB (*K* = 3.73), ② el primer corte ω = 0.111 rad/s (la ganancia baja 3 dB; *T*<sub>1</sub> = 9 s), ③ el segundo corte ω = 1.11 rad/s (la pendiente pasa a −40 dB/déc; *T*<sub>2</sub> = 0.9 s).

<!-- BEGIN:exe_bodesecond -->
**Ejemplo** (ejercicio número 5)

La planta oculta es $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$. La ganancia a bajas frecuencias, -4.152 dB, da *K* = 0.62, y ω<sub>n</sub> es donde la fase vale −90°: ω = 6.9 rad/s. La ganancia en ω<sub>n</sub> menos la de bajas frecuencias, -0.8279 dB, es igual a 20 log<sub>10</sub>(1/(2ζ)), lo que da ζ = 0.55 (para ζ menor que 0.5 la diferencia es positiva: un pico de resonancia).
<!-- END:exe_bodesecond -->

![Estimación a partir del diagrama de Bode (segundo orden)](img/ex-bode-second.es.webp)

<a id="fig-ex-bode-second"></a>**Figura 8.4** El ejercicio de estimación «Diagrama de Bode» (ejercicio número 5, $K\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$). Números: ① la ganancia a bajas frecuencias −4.15 dB (*K* = 0.62), ② la ganancia −4.98 dB en ω<sub>n</sub> = 6.9 rad/s (la diferencia −0.83 dB = 20 log<sub>10</sub>(1/(2ζ)) da ζ = 0.55), ③ la fase −90° en ω = 6.9 rad/s (ω<sub>n</sub>).

| Tema | Clase | Qué responde |
|---|---|---|
| 1 | Función de transferencia de un modelo físico | *P*(*s*) de un sistema masa–resorte–amortiguador, un circuito RLC, dos tanques de agua o un motor de corriente continua a partir de su figura, ecuaciones y parámetros: la ganancia estática con ω<sub>n</sub> y ζ, las constantes de tiempo, o los coeficientes del denominador |
| 1 | Reducción de diagramas de bloques | el numerador y el denominador de *Y*(*s*)/*R*(*s*) de un diagrama de bloques |
| 2 | Respuesta transitoria de un sistema de segundo orden | ζ y ω<sub>n</sub> de un lazo cerrado dado, el sobreimpulso, el tiempo de pico y el tiempo de establecimiento 4/(ζω<sub>n</sub>) |
| 2 | Polos y respuestas al escalón | cuál de cuatro respuestas al escalón corresponde a los polos dibujados |
| 2 | Fracciones parciales y respuesta al escalón | los coeficientes *A*<sub>0</sub>, *A*<sub>1</sub>, *A*<sub>2</sub> de *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup> para un *G*(*s*) dado, e *y*(1) |
| 3 | Tabla de Routh | la primera columna de la tabla de Routh para un *K* dado, sus cambios de signo y el mayor *K* estable |
| 3 | Error en estado estacionario | el tipo de un *L*(*s*) dado y los errores ante un escalón, una rampa y una parábola unitarios (∞ si no está acotado) |
| 4 | Respuesta estacionaria a una entrada senoidal | la relación de amplitudes \|*G*(*j*ω)\|, la amplitud de salida y el desfase para *u*(*t*) = *A* sin ω*t* |
| 4 | Asíntotas del diagrama de Bode | las pendientes a bajas y altas frecuencias, la ganancia de la asíntota de baja frecuencia en ω = 1 rad/s y las frecuencias de corte de un *L*(*s*) dado |
| 4 | Criterio de estabilidad de Nyquist | *P*, los rodeos *N* de −1 en sentido horario de un diagrama de Nyquist dibujado y *Z* = *N* + *P* |
| 4 | Márgenes de estabilidad en el diagrama de Bode | los márgenes de ganancia y de fase y sus frecuencias de cruce, leídos en el diagrama de Bode de un lazo oculto (pase el puntero para leer valores) |
| 5 | Reglas de construcción del lugar de las raíces | el centro y los ángulos de las asíntotas, los puntos de ruptura y de llegada, los cruces con el eje imaginario de un lugar dibujado |
| 5 | Ganancia sobre el lugar de las raíces | el polo en lazo cerrado σ + *j*ω<sub>d</sub> donde un lugar de las raíces dibujado corta la recta de un ζ dado, y su ganancia *K* |

<a id="tab-kinds-self-check-exercise"></a>**Tabla 8.2** Las clases de ejercicios de autoevaluación (en el orden de los temas)

A continuación se presenta cada clase en el orden de los temas: su enunciado, qué se responde, cómo se resuelve y cómo se comprueba la respuesta.

#### Función de transferencia de un modelo físico

- **Enunciado**: la figura y las ecuaciones de la tarjeta del modelo físico (sección [4.1](#41-planta-ps)) con valores numéricos de los parámetros: un sistema masa–resorte–amortiguador, un circuito RLC, dos tanques de agua en serie o un motor de corriente continua (velocidad).
- **Respuestas**: para el sistema masa–resorte–amortiguador y el circuito RLC, la ganancia estática *P*(0), ω<sub>n</sub> y ζ; para los tanques, *P*(0) y las dos constantes de tiempo; para el motor, los coeficientes *a*<sub>2</sub>, *a*<sub>1</sub>, *a*<sub>0</sub> del denominador y *P*(0). Todo con un 2 % de margen.
- **Cómo**: tome la transformada de Laplace de las ecuaciones con condiciones iniciales nulas y obtenga *P*(*s*) = *Y*(*s*)/*U*(*s*). Compare el denominador con las formas estándar *s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup> o (*T*<sub>1</sub>*s* + 1)(*T*<sub>2</sub>*s* + 1) para leer cada magnitud.
- **Comprobación**: **Usar esta planta** ajusta el modelo con esos parámetros; compare con las fórmulas de su tarjeta.

<!-- BEGIN:exq_physical -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

Masa–resorte–amortiguador: Masa $m$ [kg] = 1, Constante del resorte $k$ [N/m] = 4, Coeficiente de amortiguamiento $c$ [N·s/m] = 1.6

**Paso 1.** Función de transferencia a partir de las ecuaciones (transformada de Laplace con valores iniciales nulos):

$$\begin{gathered}(ms^2+cs+k)\,Y(s)=U(s)\\P(s)=\dfrac{Y(s)}{U(s)}=\dfrac{1}{ms^2+cs+k}\\=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}\\K=\dfrac{1}{k},\quad \omega_n=\sqrt{\dfrac{k}{m}},\quad \zeta=\dfrac{c}{2\sqrt{mk}}\end{gathered}$$

**Paso 2.** Con los valores de los parámetros:

$$P(s)=\dfrac{1}{s^{2} + 1.6s + 4}$$

**Paso 3.** Leer las magnitudes pedidas en la función de transferencia:

$$K=\dfrac{1}{k}=0.25,\quad \omega_n=\sqrt{\dfrac{k}{m}}=2,\quad \zeta=\dfrac{c}{2\sqrt{mk}}=0.4$$

**Respuestas** Ganancia estática K = P(0) = 0.25, Frecuencia natural ωn [rad/s] = 2, Coeficiente de amortiguamiento ζ = 0.4
<!-- END:exq_physical -->

![El ejercicio sobre la función de transferencia de un modelo físico](img/quiz-physical.es.webp)

<a id="fig-quiz-physical"></a>**Figura 8.5** El enunciado del ejercicio de autoevaluación «Función de transferencia de un modelo físico» (ejercicio número 1). Números: ① la figura y la ecuación del modelo, ② los valores de los parámetros.

#### Reducción de diagramas de bloques

- **Enunciado**: uno de cinco diagramas de bloques con conexiones en serie, en paralelo y en realimentación, lazos internos y caminos directos, y sus bloques *G*<sub>1</sub>(*s*), *G*<sub>2</sub>(*s*), … (figura [8.6](#fig-quiz-blocks)).
- **Respuestas**: el numerador y el denominador de *Y*(*s*)/*R*(*s*), como polinomios en *s* escritos como en una función de transferencia (por ejemplo `(s+1)(s+2)+3` o `[1 3 5]`). Cualquier forma equivalente es correcta; no hace falta cancelar nada.
- **Cómo**: reduzca desde dentro con las reglas *G*<sub>1</sub>*G*<sub>2</sub> (serie), *G*<sub>1</sub> + *G*<sub>2</sub> (paralelo) y *G*/(1 + *GH*) (realimentación); mueva un punto de suma antes de reducir un camino directo.
- **Comprobación**: los pasos muestran el orden de la reducción y cada fórmula (**Usar esta planta** no se ofrece para esta clase).

<!-- BEGIN:exq_blocks -->
**Ejemplo** (ejercicio número 3)

**Enunciado**

Los bloques (el diagrama está en la figura de abajo): $G_1(s)=\dfrac{3}{s + 5}$, $H_1(s)=1$, $G_2(s)=\dfrac{1}{s}$, $H_2(s)=5$

**Paso 1.** Reduzca cada lazo con la regla de realimentación G/(1 + GH):

$$\dfrac{G_1}{1+G_1H_1},\quad \dfrac{G_2}{1+G_2H_2}$$

**Paso 2.** Multiplique los dos bloques reducidos, en serie:

$$\dfrac{Y(s)}{R(s)}=\dfrac{G_1G_2}{(1+G_1H_1)(1+G_2H_2)}$$

**Paso 3.** Sustituya los bloques y elimine las fracciones internas:

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Paso 4.** Cancele los factores comunes, si los hay (también un factor común de todos los coeficientes):

$$\dfrac{Y(s)}{R(s)}=\dfrac{3}{s^{2} + 13s + 40}$$

**Respuestas** Numerador de Y(s)/R(s) = $3$, Denominador de Y(s)/R(s) = $s^{2} + 13s + 40$
<!-- END:exq_blocks -->

![El ejercicio de reducción de diagramas de bloques](img/quiz-blocks.es.webp)

<a id="fig-quiz-blocks"></a>**Figura 8.6** El enunciado del ejercicio de autoevaluación «Reducción de diagramas de bloques» (ejercicio número 3). Números: ① los bloques, ② el diagrama de bloques (dos lazos en serie: *G*<sub>1</sub> con *H*<sub>1</sub>, *G*<sub>2</sub> con *H*<sub>2</sub>).

#### Respuesta transitoria de un sistema de segundo orden

- **Enunciado**: un lazo cerrado *T*(*s*) = ω<sub>n</sub><sup>2</sup>/(*s*<sup>2</sup> + 2ζω<sub>n</sub>*s* + ω<sub>n</sub><sup>2</sup>) con números (ζ = 0.1–0.8, ω<sub>n</sub> = 1–10 rad/s).
- **Respuestas**: ζ, ω<sub>n</sub>, el sobreimpulso máximo [%], el tiempo de pico y el tiempo de establecimiento 4/(ζω<sub>n</sub>).
- **Cómo**: compare el denominador con la forma estándar para obtener ω<sub>n</sub> y ζ, y luego use 100e<sup>−πζ/√(1−ζ²)</sup> %, π/(ω<sub>n</sub>√(1−ζ²)) y 4/(ζω<sub>n</sub>).
- **Comprobación**: **Usar esta planta** cierra el lazo ω<sub>n</sub><sup>2</sup>/(*s*(*s* + 2ζω<sub>n</sub>)) con control P (*K*<sub>P</sub> = 1), de modo que el lazo cerrado es *T*(*s*); compare con los indicadores de respuesta (la fórmula del tiempo de establecimiento es una estimación) (figura [8.7](#fig-quiz-second)).

<!-- BEGIN:exq_second -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$T(s)=\dfrac{16}{s^{2} + 3.2s + 16}$$

**Paso 1.** Compare el denominador con s² + 2ζωn s + ωn²:

$$\omega_n^2=16\ \Rightarrow\ \omega_n=4,\qquad 2\zeta\omega_n=3.2\ \Rightarrow\ \zeta=0.4$$

**Paso 2.** El sobreimpulso máximo:

$$100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}=25.38\ \%$$

**Paso 3.** El tiempo de pico:

$$t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.8569\ {\rm s}$$

**Paso 4.** El tiempo de establecimiento (2 %):

$$t_s\approx\dfrac{4}{\zeta\omega_n}=2.5\ {\rm s}$$

**Respuestas** Coeficiente de amortiguamiento ζ = 0.4, Frecuencia natural ωn [rad/s] = 4, Sobreimpulso máximo [%] = 25.38, Tiempo de pico [s] = 0.8569, Tiempo de establecimiento 4/(ζωn) [s] = 2.5
<!-- END:exq_second -->

![Comprobación de la respuesta transitoria de segundo orden](img/quiz-second.es.webp)

<a id="fig-quiz-second"></a>**Figura 8.7** La respuesta temporal tras **Usar esta planta** en «Respuesta transitoria de un sistema de segundo orden» (ejercicio número 1). Números: ① el pico 1.25 en *t* = 0.857 s (el tiempo de pico de la fórmula), ② el sobreimpulso máximo 25.6 % (25.4 % según la fórmula), ③ el tiempo de establecimiento (±2 %) 2.10 s (la fórmula 4/(ζω<sub>n</sub>) = 2.5 s es una estimación).

#### Polos y respuestas al escalón

- **Enunciado**: los polos de un sistema de segundo orden y las respuestas al escalón unitario de cuatro sistemas con ζ y ω<sub>n</sub> distintos, numeradas del 1 al 4.
- **Respuestas**: el número de la respuesta del sistema cuyos polos están dibujados.
- **Cómo**: el tamaño de la parte real ζω<sub>n</sub> indica la rapidez con que decae la respuesta, la parte imaginaria ω<sub>d</sub> la rapidez con que oscila, y el ángulo desde el origen el coeficiente de amortiguamiento. Dos polos sobre el eje real dan una respuesta sin oscilación.

<!-- BEGIN:exq_poles -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

(ζ, ω<sub>n</sub>) de los cuatro sistemas: 1: (0.15, 1), 2: (1.5, 1), 3: (0.4, 1), 4: (1.5, 3). Polos dibujados: $s=-0.15+j0.9887,\ -0.15-j0.9887$

**Paso 1.** Los polos son -0.15 ± j0.9887: su distancia al origen es ωn = 1 y cos θ = ζ = 0.15 (θ desde el semieje real negativo).

**Paso 2.** El sobreimpulso es del 62.09 % y la respuesta se establece en unos 4/(ζωn) = 26.67 s.

**Paso 3.** La respuesta 1 tiene este sobreimpulso y esta rapidez.

**Respuestas** Número de la respuesta al escalón correspondiente = 1
<!-- END:exq_poles -->

![El ejercicio sobre polos y respuestas al escalón](img/quiz-poles.es.webp)

<a id="fig-quiz-poles"></a>**Figura 8.8** Las gráficas del ejercicio de autoevaluación «Polos y respuestas al escalón» (ejercicio número 1). Números: ① los polos dibujados, −0.15 ± *j*0.989, ② la respuesta de su sistema, 1 (un sobreimpulso del 62 %, una oscilación que decae lentamente).

#### Fracciones parciales y respuesta al escalón

- **Enunciado**: *G*(*s*) = *K*/((*s* + *a*)(*s* + *b*)) o *K*(*s* + *z*)/((*s* + *a*)(*s* + *b*)).
- **Respuestas**: los coeficientes de la respuesta al escalón unitario *y*(*t*) = *A*<sub>0</sub> + *A*<sub>1</sub>e<sup>−*at*</sup> + *A*<sub>2</sub>e<sup>−*bt*</sup>, y su valor *y*(1) en *t* = 1 s.
- **Cómo**: desarrolle *Y*(*s*) = *G*(*s*)/*s* = *A*<sub>0</sub>/*s* + *A*<sub>1</sub>/(*s* + *a*) + *A*<sub>2</sub>/(*s* + *b*); cada coeficiente es *Y*(*s*) por su factor, evaluado en ese polo (el residuo). *A*<sub>0</sub> es el valor final *G*(0), y *A*<sub>0</sub> + *A*<sub>1</sub> + *A*<sub>2</sub> = *y*(0) = 0 comprueba el resultado.
- **Comprobación**: **Usar esta planta** dibuja la respuesta al escalón unitario de la planta sola en la respuesta temporal, donde se pueden leer *y*(1) y el valor final (la pestaña **Modos** muestra los términos del lazo cerrado, no los de este enunciado) (figura [8.9](#fig-quiz-pfrac)).

<!-- BEGIN:exq_pfrac -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$G(s)=\dfrac{12(s+3)}{(s+1)(s+4)}$$

Forma de la respuesta: $y(t)=A_0+A_1e^{-1t}+A_2e^{-4t}$

**Paso 1.** La respuesta al escalón es Y(s) = G(s)/s; se descompone en fracciones parciales:

$$\begin{aligned}Y(s)&=\dfrac{12s + 36}{s(s+1)(s+4)}\\&=\dfrac{A_0}{s}+\dfrac{A_1}{s+1}+\dfrac{A_2}{s+4}\end{aligned}$$

**Paso 2.** Cada coeficiente: multiplicar Y(s) por su factor y evaluar en ese polo (método de los residuos).

$$\begin{aligned}A_0&=\left.\dfrac{12s + 36}{(s+1)(s+4)}\right|_{s=0}=9\\A_1&=\left.\dfrac{12s + 36}{s(s+4)}\right|_{s=-1}=-8\\A_2&=\left.\dfrac{12s + 36}{s(s+1)}\right|_{s=-4}=-1\end{aligned}$$

**Paso 3.** La transformada inversa de Laplace de cada término (1/s → 1, 1/(s + a) → e^(−at)):

$$y(t)=9-8e^{-t}-e^{-4t}$$

**Paso 4.** En t = 1 s:

$$y(1)=9-8e^{-1}-e^{-4}=6.039$$

**Respuestas** A0 = y(∞) = 9, A1 (coeficiente de e^(−at)) = -8, A2 (coeficiente de e^(−bt)) = -1, y(1) = 6.039
<!-- END:exq_pfrac -->

![Comprobación de las fracciones parciales](img/quiz-pfrac.es.webp)

<a id="fig-quiz-pfrac"></a>**Figura 8.9** La respuesta temporal tras **Usar esta planta** en «Fracciones parciales y respuesta al escalón» (ejercicio número 1): la respuesta al escalón unitario de la planta sola *G*(*s*) = 12(*s*+3)/((*s*+1)(*s*+4)). Números: ① *y*(1) = 6.04, ② el valor final *A*<sub>0</sub> = *G*(0) = 9.

#### Tabla de Routh

- **Enunciado**: la ecuación característica 1 + *K*/*D*(*s*) = 0 (*D*(*s*) de orden 3 o 4) y su polinomio para un *K* dado.
- **Respuestas**: la primera columna de la tabla de Routh para ese *K*, sus cambios de signo (los polos en lazo cerrado en el semiplano derecho) y el mayor *K* con lazo cerrado estable.
- **Cómo**: construya la tabla de Routh y cuente los cambios de signo de la primera columna. Para el límite, escriba la primera columna en función de *K* y busque dónde es toda positiva.
- **Comprobación**: **Usar esta planta** ajusta ese *K*; compare con la tabla del panel **Criterio de Routh–Hurwitz**.

<!-- BEGIN:exq_routh -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$1+\dfrac{K}{D(s)}=0,\quad D(s)=s(s+1)(s+2),\quad K=9.7:\ s^{3} + 3s^{2} + 2s + 9.7=0$$

**Paso 1.** La ecuación característica con K = 9.7:

$$s^{3} + 3s^{2} + 2s + 9.7=0$$

**Paso 2.** Las dos primeras filas son sus coeficientes tomados de forma alterna; cada elemento siguiente se obtiene de las dos filas de encima.

$$b_1=\dfrac{a_1a_2-a_0a_3}{a_1},\quad b_2=\dfrac{a_1a_4-a_0a_5}{a_1},\ \ldots$$

**Paso 3.** La tabla de Routh:

$$\begin{array}{l|rr}s^{3} & 1 & 2\\s^{2} & 3 & 9.7\\s^{1} & -1.233 & 0\\s^{0} & 9.7 & 0\end{array}$$

**Paso 4.** La primera columna es 1, 3, -1.233, 9.7: cambia de signo 2 veces, así que hay 2 polos del lazo cerrado en el semiplano derecho.

**Paso 5.** Con K como variable, la primera columna solo es positiva para 0 < K < 6; en K = 6 una fila se anula y el lazo cerrado tiene polos en el eje imaginario.

**Respuestas** Primera columna, fila s³ = 1, Primera columna, fila s² = 3, Primera columna, fila s¹ = -1.233, Primera columna, fila s⁰ = 9.7, Número de cambios de signo = 2, Estable para 0 < K < = 6
<!-- END:exq_routh -->

#### Error en estado estacionario

- **Enunciado**: el lazo *L*(*s*) de un sistema con realimentación unitaria (de tipo 0, 1 o 2; el lazo cerrado es estable).
- **Respuestas**: el tipo y los errores ante un escalón, una rampa y una parábola unitarios de la referencia; introduzca ∞ para un error que crece sin límite.
- **Cómo**: el tipo es el número de polos en el origen. A partir de las constantes de error *K*<sub>p</sub> = *L*(0), *K*<sub>v</sub> = lim *sL*(*s*) y *K*<sub>a</sub> = lim *s*<sup>2</sup>*L*(*s*), los errores son 1/(1 + *K*<sub>p</sub>), 1/*K*<sub>v</sub> y 1/*K*<sub>a</sub>.
- **Comprobación**: tras **Usar esta planta**, compare con el panel **Error en estado estacionario**.

<!-- BEGIN:exq_sse -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Paso 1.** L(s) tiene 0 polo(s) en el origen, así que el sistema es de tipo 0.

$$L(s)=\dfrac{50}{(s+2)(s+5)}$$

**Paso 2.** Las constantes de error:

$$K_p=\lim_{s\to0}L(s)=5,\quad K_v=\lim_{s\to0}sL(s)=0,\quad K_a=\lim_{s\to0}s^2L(s)=0$$

**Paso 3.** Los errores en estado estacionario:

$$e_{\rm step}=\dfrac{1}{1+K_p}=0.1667,\quad e_{\rm ramp}=\dfrac{1}{K_v}=\infty,\quad e_{\rm parabola}=\dfrac{1}{K_a}=\infty$$

**Respuestas** Tipo del sistema = 0, Error en estado estacionario ante un escalón unitario = 0.1667, Error en estado estacionario ante una rampa unitaria = ∞, Error en estado estacionario ante una parábola unitaria = ∞
<!-- END:exq_sse -->

#### Respuesta estacionaria a una entrada senoidal

- **Enunciado**: un *G*(*s*) estable (un primer orden, dos primeros órdenes o un segundo orden) y la entrada *u*(*t*) = *A* sin ω*t*.
- **Respuestas**: la relación de amplitudes \|*G*(*j*ω)\|, la amplitud de la salida y el desfase ∠*G*(*j*ω) [°] (negativo para un retraso).
- **Cómo**: en régimen permanente la salida es *A*\|*G*(*j*ω)\| sin(ω*t* + ∠*G*(*j*ω)). Ponga *s* = *j*ω, multiplique los módulos de los factores y sume sus fases; un primer orden 1/(*Ts* + 1) tiene módulo 1/√(1 + (ω*T*)<sup>2</sup>) y fase −arctan ω*T*.
- **Comprobación**: **Usar esta planta** convierte *A* sin ω*t* en la referencia de la planta sola y abre la pestaña **Entrada senoidal** bajo el diagrama de Bode, donde la relación de amplitudes y el desfase simulados aparecen junto a las respuestas (figura [8.10](#fig-quiz-sine)).

<!-- BEGIN:exq_sine -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$G(s)=\dfrac{5}{(s+1)(0.1s+1)},\quad u(t)=2\sin 0.5t$$

**Paso 1.** En estado estacionario la salida de un sistema estable es una senoide de la misma frecuencia, multiplicada por \|G(jω)\| y desfasada ∠G(jω):

$$y(t)=A\,|G(j\omega)|\sin\bigl(\omega t+\angle G(j\omega)\bigr)$$

**Paso 2.** Sustituir s = jω con ω = 0.5 rad/s:

$$|G(j\omega)|=\dfrac{5}{\sqrt{1+(0.5/1)^2}\sqrt{1+(0.5/10)^2}}=4.467$$

**Paso 3.** La fase:

$$\angle G(j\omega)=-\arctan\dfrac{0.5}{1}-\arctan\dfrac{0.5}{10}=-29.43^\circ$$

**Paso 4.** La salida:

$$y(t)=2\cdot4.467\,\sin(0.5t-0.5136)=8.933\sin(0.5t-0.5136)$$

**Respuestas** Relación de amplitudes \|G(jω)\| = 4.467, Amplitud de la salida = 8.933, Desfase ∠G(jω) [°] = -29.43
<!-- END:exq_sine -->

![Comprobación de la respuesta estacionaria a la senoide](img/quiz-sine.es.webp)

<a id="fig-quiz-sine"></a>**Figura 8.10** El diagrama de Bode y la pestaña **Entrada senoidal** tras **Usar esta planta** en «Respuesta estacionaria a una entrada senoidal» (ejercicio número 1; *G*(*s*) = 5/((*s*+1)(0.1*s*+1)), *u* = 2 sin 0.5*t*). Números: ① la ganancia 13.0 dB en ω = 0.5 rad/s (\|*G*(*j*ω)\| = 4.47), ② la fase −29.4°, ③ la relación de amplitudes y el desfase simulados (como en el diagrama de Bode).

#### Asíntotas del diagrama de Bode

- **Enunciado**: *L*(*s*) = *K*/*s*<sup>*m*</sup> (*m* = 0 o 1) multiplicado por dos primeros órdenes y, la mitad de las veces, un adelanto de primer orden.
- **Respuestas**: la pendiente a bajas frecuencias, la ganancia [dB] de la asíntota de baja frecuencia en ω = 1 rad/s, las frecuencias de corte (separadas por comas) y la pendiente a altas frecuencias.
- **Cómo**: escriba cada factor como (*s*/ω<sub>b</sub> + 1): ω<sub>b</sub> es su frecuencia de corte. La asíntota de baja frecuencia es *K*/ω<sup>*m*</sup>, con pendiente −20*m* dB/déc y ganancia 20 log<sub>10</sub>*K* en ω = 1. En cada corte la pendiente cambia en −20 dB/déc para un polo y en +20 dB/déc para un cero.
- **Comprobación**: tras **Usar esta planta**, compare con las asíntotas dibujadas en el diagrama de Bode y la pestaña **Frecuencias de corte** debajo (figura [8.11](#fig-quiz-asym)).

<!-- BEGIN:exq_asym -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Paso 1.** Escribir cada factor como (s/ωb + 1) = (Ts + 1) con T = 1/ωb: las frecuencias de corte son 0.1, 1, 5 rad/s.

$$L(s)=\dfrac{100(s+1)}{s(10s+1)(0.2s+1)}$$

**Paso 2.** Por debajo de la frecuencia de corte más baja, L(jω) ≈ K/(jω)^m: la asíntota baja 20m = 20 dB/déc y pasa por 20 log₁₀ K = 40 dB en ω = 1 rad/s.

**Paso 3.** En cada frecuencia de corte la pendiente cambia −20 dB/déc por un polo y +20 dB/déc por un cero. La pendiente después de cada una [dB/déc]:

$$\omega=0.1:\ -40,\quad \omega=1:\ -20,\quad \omega=5:\ -40$$

**Paso 4.** Por encima de la frecuencia de corte más alta la pendiente es -40 dB/déc.

**Respuestas** Pendiente a bajas frecuencias [dB/déc] = -20, Ganancia de la asíntota de baja frecuencia en ω = 1 rad/s [dB] = 40, Frecuencias de corte [rad/s] = 0.1, 1, 5, Pendiente a altas frecuencias [dB/déc] = -40
<!-- END:exq_asym -->

![Comprobación de las asíntotas](img/quiz-asym.es.webp)

<a id="fig-quiz-asym"></a>**Figura 8.11** El diagrama de Bode con la curva **Asíntotas de L** y la pestaña **Frecuencias de corte** tras **Usar esta planta** en «Asíntotas del diagrama de Bode» (ejercicio número 1; *L*(*s*) = 100(*s*+1)/(*s*(10*s*+1)(0.2*s*+1))). Números: ① el corte en 0.1 rad/s (pendiente −20 → −40 dB/déc), ② el corte en 1 rad/s (un cero: −40 → −20), ③ el corte en 5 rad/s (−20 → −40), ④ la tabla de cortes y pendientes.

#### Criterio de estabilidad de Nyquist

- **Enunciado**: *L*(*s*) y su diagrama de Nyquist (ω > 0 continuo con flechas, ω < 0 discontinuo, −1 marcado); algunos lazos tienen un polo en el semiplano derecho.
- **Respuestas**: el número *P* de polos en lazo abierto en el semiplano derecho, los rodeos *N* de −1 en sentido horario (los antihorarios cuentan como negativos) y el número *Z* = *N* + *P* de polos en lazo cerrado en el semiplano derecho.
- **Cómo**: cuente *P* en el denominador de *L*(*s*). Cuente *N* a partir de los sentidos en que el diagrama cruza una semirrecta desde −1 hacia la derecha. El lazo cerrado es estable cuando *Z* = 0.
- **Comprobación**: tras **Usar esta planta**, compare con la pestaña **Criterio de Nyquist** bajo el diagrama de Nyquist.

<!-- BEGIN:exq_nyquist -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$L(s)=\dfrac{9.3}{(s-1)(s+6)}$$

**Paso 1.** Los polos de L(s) son -6, 1: P = 1 de ellos están en el semiplano derecho.

**Paso 2.** El diagrama empieza en L(j0) = -1.55 y no cruza el semieje real negativo en ningún otro punto; compare este punto con −1.

**Paso 3.** Siguiendo el diagrama de ω = −∞ a ∞, rodea −1 N = -1 veces en sentido horario (un número negativo: antihorario).

**Paso 4.** Z = N + P = 0: el lazo cerrado es estable.

**Respuestas** Polos en lazo abierto en el semiplano derecho P = 1, Rodeos de −1 en sentido horario N = -1, Polos en lazo cerrado en el semiplano derecho Z = 0
<!-- END:exq_nyquist -->

![El ejercicio sobre el criterio de estabilidad de Nyquist](img/quiz-nyquist.es.webp)

<a id="fig-quiz-nyquist"></a>**Figura 8.12** El enunciado y la gráfica del ejercicio de autoevaluación «Criterio de estabilidad de Nyquist» (ejercicio número 1). Números: ① el enunciado *L*(*s*) (un polo en el semiplano derecho: *P* = 1), ② el punto −1 (rodeado una vez en sentido antihorario: *N* = −1, *Z* = 0).

#### Márgenes de estabilidad en el diagrama de Bode

- **Enunciado**: el diagrama de Bode de un lazo oculto (con líneas en 0 dB y −180°); al pasar el puntero se leen ω, la ganancia y la fase.
- **Respuestas**: el margen de ganancia [dB] (con 1 dB de margen), la frecuencia de cruce de fase, el margen de fase [°] (con 3° de margen) y la frecuencia de cruce de ganancia (con 10 % de margen).
- **Cómo**: en la frecuencia donde la ganancia es 0 dB (cruce de ganancia) lea la fase y sume 180° para el margen de fase; en la frecuencia donde la fase es −180° (cruce de fase) lea la ganancia y cambie su signo para el margen de ganancia.
- **Comprobación**: tras **Usar esta planta**, compare con la pestaña **Márgenes de estabilidad** bajo el diagrama de Bode.

<!-- BEGIN:exq_margins -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

La tarjeta dibuja el diagrama de Bode de este lazo (sin su fórmula).

$$L(s)=\dfrac{8.5}{2.621s^{3} + 8.982s^{2} + 6.19s + 1}$$

**Paso 1.** Halle la frecuencia de cruce de ganancia, donde la ganancia es 0 dB: ωgc = 0.9843 rad/s.

**Paso 2.** La fase allí es -155°, así que el margen de fase es 180° + (-155°) = 25.01°.

**Paso 3.** Halle la frecuencia de cruce de fase, donde la fase es −180°: ωpc = 1.537 rad/s.

**Paso 4.** La ganancia allí es -7.525 dB, así que el margen de ganancia es 0 dB − (-7.525 dB) = 7.525 dB.

**Respuestas** Margen de ganancia [dB] = 7.525, Frecuencia de cruce de fase ωpc [rad/s] = 1.537, Margen de fase [°] = 25.01, Frecuencia de cruce de ganancia ωgc [rad/s] = 0.9843
<!-- END:exq_margins -->

![El ejercicio sobre los márgenes de estabilidad en el diagrama de Bode](img/quiz-margins.es.webp)

<a id="fig-quiz-margins"></a>**Figura 8.13** Las gráficas del ejercicio de autoevaluación «Márgenes de estabilidad en el diagrama de Bode» (ejercicio número 1). Números: ① el cruce de ganancia (0 dB en ω = 0.984 rad/s), ② la fase allí, −155° (margen de fase 25.0°), ③ el cruce de fase (−180° en ω = 1.54 rad/s), ④ la ganancia allí, −7.53 dB (margen de ganancia 7.53 dB).

#### Reglas de construcción del lugar de las raíces

- **Enunciado**: un lazo como *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) con sus polos (×) y ceros (○).
- **Respuestas**: el centro y los ángulos de las asíntotas, los puntos de ruptura y de llegada sobre el eje real, y la ω donde el lugar cruza el eje imaginario con su *K* (vacío si no lo cruza). Varios valores se separan con comas.
- **Cómo**: el centro es (suma de polos − suma de ceros)/(*n* − *m*) y los ángulos 180°(2*k* + 1)/(*n* − *m*); los puntos de ruptura son las raíces reales de d*K*/d*s* = 0 que están sobre el lugar; el cruce se halla con la tabla de Routh.
- **Comprobación**: tras **Usar esta planta**, compare con el lugar de las raíces en el mapa de polos y ceros y la pestaña **Reglas del lugar** debajo.

<!-- BEGIN:exq_locus -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$L(s)=\dfrac{K}{s(s+1)(s+2)(s+4)}$$

**Paso 1.** Polos: -4, -2, -1, 0; ceros: —. Con n − m = 4, el lugar tiene 4 asíntotas.

**Paso 2.** El centro de las asíntotas es (suma de los polos − suma de los ceros)/(n − m):

$$\sigma=\dfrac{-7-(0)}{4}=-1.75$$

**Paso 3.** Los ángulos de las asíntotas son (2k + 1)·180°/(n − m): 45, 135, -135, -45°.

**Paso 4.** Puntos de ruptura y de encuentro: las raíces de dK/ds = 0 con K(s) = −D(s)/N(s) que están en el lugar del eje real: -3.326, -0.3927.

**Paso 5.** Sustituya s = jω en D(s) + K N(s) = 0 (o use la fila de ceros de la tabla de Routh): las partes real e imaginaria se anulan en ω = 1.069 rad/s con K = 14.69.

**Respuestas** Centroide de las asíntotas σ = -1.75, Ángulos de las asíntotas [°] = 45, 135, -135, -45, Puntos de ruptura y de llegada = -3.326, -0.3927, Cruce con el eje imaginario ω [rad/s] = 1.069, Ganancia K en el cruce = 14.69
<!-- END:exq_locus -->

![El ejercicio sobre las reglas de construcción del lugar de las raíces](img/quiz-locus.es.webp)

<a id="fig-quiz-locus"></a>**Figura 8.14** El enunciado y la gráfica del ejercicio de autoevaluación «Reglas de construcción del lugar de las raíces» (ejercicio número 1). Números: ① el enunciado *L*(*s*), ② uno de los polos (×), −4. Los polos son 0, −1, −2 y −4, sin ceros.

#### Ganancia sobre el lugar de las raíces

- **Enunciado**: el lugar de las raíces (*K* de 0 a ∞) de *L*(*s*) = *K*/(*s*(*s* + *a*)(*s* + *b*)) o *K*/(*s*(*s* + *a*)(*s* + *b*)(*s* + *c*)) y la recta de un coeficiente de amortiguamiento ζ (figura [8.15](#fig-quiz-rlgain)).
- **Respuestas**: el polo en lazo cerrado *s* = σ + *j*ω<sub>d</sub> donde la recta corta el lugar (el más cercano al origen), y su ganancia *K* (con 3 % de margen).
- **Cómo**: la recta de ζ forma el ángulo arccos ζ con el eje real negativo. Busque el punto de la recta donde los ángulos de los vectores desde los polos suman 180° (condición de ángulo); *K* es el producto de las distancias de los polos a él (condición de módulo \|*L*(*s*)\| = 1).
- **Comprobación**: **Usar esta planta** ajusta el control P con ese *K*, de modo que el mapa de polos y ceros muestra los polos en lazo cerrado sobre la recta de ζ.

<!-- BEGIN:exq_rlgain -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$L(s)=\dfrac{K}{s(s+1)(s+3)(s+4)},\quad \zeta=0.4$$

**Paso 1.** Los polos con coeficiente de amortiguamiento ζ están en la recta desde el origen con ángulo θ = arccos ζ = 66.4° respecto al eje real negativo:

$$s=r\left(-0.4+j\,0.9165\right),\quad r>0$$

**Paso 2.** La condición de ángulo: los ángulos desde los polos de L(s) hasta s suman 180°. Moviéndose por la recta, se cumple en s = -0.2873 + j0.6583:

$$\begin{gathered}\angle s+\angle (s+1)+\angle (s+3)+\angle (s+4)\\=113.6^\circ+42.7^\circ+13.6^\circ+10.1^\circ=180^\circ\end{gathered}$$

**Paso 3.** La condición de módulo \|L(s)\| = 1: K es el producto de las distancias de los polos a s.

$$\begin{gathered}K=|s||(s+1)||(s+3)||(s+4)|\\=0.7182\cdot0.9702\cdot2.791\cdot3.771=7.335\end{gathered}$$

**Respuestas** Parte real σ del polo = -0.2873, Parte imaginaria ωd del polo = 0.6583, Ganancia K = 7.335
<!-- END:exq_rlgain -->

![El ejercicio de la ganancia sobre el lugar de las raíces](img/quiz-rlgain.es.webp)

<a id="fig-quiz-rlgain"></a>**Figura 8.15** El enunciado y la gráfica del ejercicio de autoevaluación «Ganancia sobre el lugar de las raíces» (ejercicio número 1): el lugar de las raíces (azul) de *L*(*s*) y la recta ζ = 0.4 (discontinua). Números: ① el enunciado *L*(*s*) y ζ, ② donde el lugar corta la recta (la respuesta: el polo −0.287 + *j*0.658 con *K* = 7.33).

### 8.3 Tareas de diseño

La tarjeta **Tareas de diseño** genera una planta y unas especificaciones a partir del **Número de ejercicio**. La tabla [8.3](#tab-kinds-design-task) enumera las clases.

| Clase | Planta y condiciones | Especificaciones | Diseño de ejemplo |
|---|---|---|---|
| Especificaciones de la respuesta al escalón | un primer orden con tiempo muerto, o un segundo o tercer orden | sobreimpulso, tiempo de establecimiento, error en estado estacionario | PID (regla IMC) |
| Márgenes de estabilidad y tiempo de establecimiento | como arriba | margen de fase, margen de ganancia, tiempo de establecimiento | PI (regla IMC) |
| Compensador de adelanto y atraso | una planta de tipo 1 (un polo en el origen) | margen de fase, constante de error de velocidad *K*<sub>v</sub> (el error ante una rampa unitaria es 1/*K*<sub>v</sub>) | compensador de adelanto (sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso)) |
| Rechazo de perturbaciones | una perturbación escalón a la entrada de la planta después de que la respuesta a la referencia se ha establecido | la mayor desviación y el tiempo de recuperación tras la perturbación, margen de fase | PID (regla CHR para perturbaciones) |
| Control de dos grados de libertad | la misma perturbación; el PID de 2 grados de libertad activado con *b* = *c* = 1 | sobreimpulso ante la referencia, desviación y tiempo de recuperación | el mismo PID con los pesos *b* y *c* = 0 |
| Estabilización de una planta inestable | levitación magnética o péndulo invertido con parámetros dados; el PID de 2 grados de libertad activado con *b* = *c* = 1 | sobreimpulso, tiempo de establecimiento, margen de fase | PID con tres polos en lazo cerrado en −2*a*, con los pesos *b* y *c* = 0 |
| Saturación y antiwindup | \|*u*\| ≤ *u*<sub>max</sub>, antiwindup desactivado | sobreimpulso, tiempo de establecimiento | PI (regla IMC) con antiwindup |

<a id="tab-kinds-design-task"></a>**Tabla 8.3** Las clases de tareas de diseño (*a*: el tamaño del polo inestable)

1. **Preparar la tarea** ajusta la planta, una referencia escalón unitario, el tiempo de simulación, las especificaciones y las condiciones de la tabla [8.3](#tab-kinds-design-task) (perturbación, saturación, PID de 2 grados de libertad). Las especificaciones se muestran en las gráficas como con **Especificaciones de diseño**.
2. Diseñe el controlador, de cualquier tipo; se pueden usar las ayudas del capítulo [7](#7-ayudas-al-diseño) (sintonía automática, diseño de compensadores, barrido). Los pesos del PID de 2 grados de libertad y el antiwindup se pueden cambiar libremente.
3. **Calificar** comprueba el lazo cerrado frente a cada especificación y muestra ✓ o ✗ con el valor medido; un lazo cerrado inestable no cumple ninguna. Se niega a calificar si la planta, la referencia, el tiempo de simulación, la perturbación o la saturación no son los de la tarea.
4. Cada tarea se propone solo después de comprobar que su diseño de ejemplo de la tabla [8.3](#tab-kinds-design-task) la cumple; **Mostrar un diseño de ejemplo** ajusta ese controlador.

![La tarjeta de tareas de diseño](img/task-card.es.webp)

<a id="fig-task-card"></a>**Figura 8.16** La tarea de diseño «Especificaciones de la respuesta al escalón» (ejercicio número 2): diseñar un controlador para la planta 2e<sup>−2.5*s*</sup>/(5*s*+1) con un sobreimpulso de como máximo 23 %, un tiempo de establecimiento de como máximo 14 s y un error en estado estacionario de como máximo 0.01. Números: ① número de ejercicio, ② planta y especificaciones, ③ Preparar la tarea, ④ Calificar, ⑤ Mostrar un diseño de ejemplo.

A continuación cada tarea: qué pide, cómo pensarla y su diseño de ejemplo.

#### Especificaciones de la respuesta al escalón

- **Tarea**: un primer orden con tiempo muerto, o un segundo o tercer orden, con límites para el sobreimpulso máximo, el tiempo de establecimiento y el error en estado estacionario (como máximo 0.01).
- **Cómo**: el error en estado estacionario requiere un término integral. El sobreimpulso y el tiempo de establecimiento se equilibran con el tamaño de las ganancias; cuanto más largo es el tiempo muerto, menos se puede aumentar la ganancia. La sintonía automática del capítulo [7](#7-ayudas-al-diseño) (la regla IMC y otras) es un buen punto de partida (figura [8.17](#fig-task-time)).
- **Diseño de ejemplo**: PID por la regla IMC.

<!-- BEGIN:ext_time -->
**Ejemplo** (ejercicio número 2)

**Enunciado**

$$P(s)=\dfrac{2}{5s+1}e^{-2.5s}$$

**Justo después de Preparar la tarea**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Calificación:

- ✓ Sobreimpulso máximo ≤ 23 %: 0 %
- ✗ Tiempo de establecimiento (±2 %) ≤ 14 s: No establecido
- ✗ Error en estado estacionario \|e\| ≤ 0.01: 0.3333

**El diseño de ejemplo**: PID ($K_P$ = 0.96, $K_I$ = 0.15, $K_D$ = 0.96, $N$ = 10). Calificación:

- ✓ Sobreimpulso máximo ≤ 23 %: 15.59 %
- ✓ Tiempo de establecimiento (±2 %) ≤ 14 s: 10.53 s
- ✓ Error en estado estacionario \|e\| ≤ 0.01: 2.979e-10
<!-- END:ext_time -->

![El diseño de ejemplo para las especificaciones de la respuesta al escalón](img/task-time.es.webp)

<a id="fig-task-time"></a>**Figura 8.17** La respuesta temporal del diseño de ejemplo de la tarea de diseño «Especificaciones de la respuesta al escalón» (ejercicio número 2; las líneas rojas discontinuas son las especificaciones). Números: ① el pico 1.16, ② el sobreimpulso máximo 15.6 % (se pide como máximo 23 %), ③ el tiempo de establecimiento 10.5 s (se pide como máximo 14 s).

#### Márgenes de estabilidad y tiempo de establecimiento

- **Tarea**: las mismas clases de planta, con límites para el margen de fase, el margen de ganancia y el tiempo de establecimiento.
- **Cómo**: una ganancia mayor hace la respuesta más rápida y el tiempo de establecimiento más corto, pero consume márgenes de estabilidad. Ajuste observando el diagrama de Bode y su pestaña **Márgenes de estabilidad** (figura [8.18](#fig-task-margins)).
- **Diseño de ejemplo**: PI por la regla IMC.

<!-- BEGIN:ext_margins -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$P(s)=\dfrac{3}{2s+1}e^{-0.3s}$$

**Justo después de Preparar la tarea**: PI ($K_P$ = 1, $K_I$ = 0). Calificación:

- ✓ Margen de fase ≥ 45°: 85.16°
- ✓ Margen de ganancia ≥ 5 dB: 11.38 dB
- ✗ Tiempo de establecimiento (±2 %) ≤ 4 s: No establecido

**El diseño de ejemplo**: PI ($K_P$ = 1.4, $K_I$ = 0.65). Calificación:

- ✓ Margen de fase ≥ 45°: 54.97°
- ✓ Margen de ganancia ≥ 5 dB: 7.978 dB
- ✓ Tiempo de establecimiento (±2 %) ≤ 4 s: 2.334 s
<!-- END:ext_margins -->

![El diseño de ejemplo para los márgenes de estabilidad](img/task-margins.es.webp)

<a id="fig-task-margins"></a>**Figura 8.18** El diagrama de Bode del diseño de ejemplo de la tarea «Márgenes de estabilidad y tiempo de establecimiento» (ejercicio número 1). Números: ① el cruce de ganancia ω = 2.09 rad/s, ② la fase allí, −125° (margen de fase 55.0°), ③ el cruce de fase ω = 5.26 rad/s, ④ la ganancia allí, −7.98 dB (margen de ganancia 7.98 dB).

#### Compensador de adelanto y atraso

- **Tarea**: una planta de tipo 1 (un polo en el origen), con límites para el margen de fase y la constante de error de velocidad *K*<sub>v</sub> (el error ante una rampa unitaria es 1/*K*<sub>v</sub>). **Preparar la tarea** ajusta el compensador de adelanto con *K*<sub>c</sub> = 1, *T*<sub>1</sub> = 1, α = 1 (sin compensación).
- **Cómo**: elija primero la ganancia *K*<sub>c</sub> para *K*<sub>v</sub>. Con esa ganancia el margen de fase es insuficiente: añada fase cerca del cruce con un adelanto, o baje la ganancia a altas frecuencias con un atraso. La tarjeta **Diseño de compensadores de adelanto y atraso** (sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso)) ayuda. Las tareas están hechas para que la ganancia sola no baste (figura [8.19](#fig-task-comp)).
- **Diseño de ejemplo**: un compensador de adelanto diseñado como en la sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso).

<!-- BEGIN:ext_comp -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$P(s)=\dfrac{5}{s(0.5s+1)}$$

**Justo después de Preparar la tarea**: Compensador de adelanto y atraso ($K_c$ = 1, $T_1$ = 1, α = 1). Calificación:

- ✗ Margen de fase ≥ 45°: 34.93°
- ✗ Kv ≥ 50: 5

**El diseño de ejemplo**: Compensador de adelanto y atraso ($K_c$ = 10, $T_1$ = 0.15, α = 0.18). Calificación:

- ✓ Margen de fase ≥ 45°: 51.56°
- ✓ Kv ≥ 50: 50
<!-- END:ext_comp -->

![El compensador de adelanto de ejemplo](img/task-comp.es.webp)

<a id="fig-task-comp"></a>**Figura 8.19** El diagrama de Bode del diseño de ejemplo de la tarea «Compensador de adelanto y atraso» (ejercicio número 1; *P*(*s*) = 5/(*s*(0.5*s*+1)), *K*<sub>v</sub> ≥ 50). La ganancia *K*<sub>c</sub> = 10 sola deja un margen de fase de solo 11.4° en el cruce 9.90 rad/s. Números: ① el cruce de ganancia con el adelanto, ω = 15.1 rad/s, ② la fase allí, −128.4° (margen de fase 51.6°; se pide al menos 45°), ③ la pestaña de los márgenes de estabilidad.

#### Rechazo de perturbaciones

- **Tarea**: una perturbación escalón *d* = 0.5 entra a la entrada de la planta en *t*<sub>d</sub>, después de que la respuesta a la referencia se ha establecido. Límites para la mayor desviación de *y*, el tiempo de recuperación (volver dentro del 2 % de *r*) y el margen de fase.
- **Cómo**: la perturbación llega a la salida a través de *P*/(1 + *CP*). Una ganancia mayor reduce la desviación pero consume margen de fase; la integral lleva la desviación a 0, y una integral más fuerte recupera antes. La desviación y el tiempo de recuperación se muestran en la pestaña **Indicadores de respuesta** bajo la respuesta temporal (figura [8.20](#fig-task-dist)).
- **Diseño de ejemplo**: PID por la regla CHR para perturbaciones.

<!-- BEGIN:ext_dist -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$P(s)=\dfrac{3}{(2s+1)(0.42s+1)}$$

una perturbación escalón *d* = 0.5 en la entrada de la planta a los 20 s

**Justo después de Preparar la tarea**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Calificación:

- ✓ Margen de fase ≥ 20°: 84.65°
- ✗ Desviación máxima por la perturbación ≤ 0.15: 0.3987
- ✗ Tiempo de recuperación tras la perturbación ≤ 2.5 s: —

**El diseño de ejemplo**: PID ($K_P$ = 4.3, $K_I$ = 8.2, $K_D$ = 0.4, $N$ = 10). Calificación:

- ✓ Margen de fase ≥ 20°: 29.81°
- ✓ Desviación máxima por la perturbación ≤ 0.15: 0.09605
- ✓ Tiempo de recuperación tras la perturbación ≤ 2.5 s: 1.743 s
<!-- END:ext_dist -->

![El diseño de ejemplo para el rechazo de perturbaciones](img/task-dist.es.webp)

<a id="fig-task-dist"></a>**Figura 8.20** La respuesta temporal de la tarea «Rechazo de perturbaciones» (ejercicio número 1; la perturbación *d* = 0.5 en *t* = 20 s): en gris, el control P (*K*<sub>P</sub> = 1) justo después de Preparar la tarea; en azul, el PID de ejemplo. Números: ① con *K*<sub>P</sub> = 1 queda una desviación de 0.40 (no hay integral que la elimine), ② con el ejemplo la desviación es 0.096 (se pide como máximo 0.15), ③ la mayor desviación, ④ el tiempo de recuperación 1.75 s (se pide como máximo 2.5 s).

#### Control de dos grados de libertad

- **Tarea**: la perturbación de la tarea anterior, más un límite para el sobreimpulso ante la referencia. **Preparar la tarea** activa el PID de 2 grados de libertad con *b* = *c* = 1.
- **Cómo**: un PID ajustado para la perturbación produce un gran sobreimpulso ante la referencia. Los pesos de referencia *b* (proporcional) y *c* (derivativo) cambian solo el camino de la referencia *C*<sub>r</sub>(*s*), no la realimentación *C*(*s*), así que reducen el sobreimpulso y dejan igual la respuesta a la perturbación (figura [8.21](#fig-task-tdof)). Con *b* = *c* = 1 la tarea no se supera.
- **Diseño de ejemplo**: el PID para la perturbación con el *b* que da el menor sobreimpulso y *c* = 0.

<!-- BEGIN:ext_tdof -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$P(s)=\dfrac{2}{(3s+1)(0.64s+1)(0.2s+1)}$$

una perturbación escalón *d* = 0.5 en la entrada de la planta a los 50 s, el PID de dos grados de libertad activado con *b* = *c* = 1

**Justo después de Preparar la tarea**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Calificación:

- ✓ Sobreimpulso máximo ≤ 15 %: 0 %
- ✗ Desviación máxima por la perturbación ≤ 0.15: 0.3533
- ✗ Tiempo de recuperación tras la perturbación ≤ 5 s: —

**El diseño de ejemplo**: PID ($K_P$ = 4.2, $K_I$ = 3.4, $K_D$ = 0.92, $N$ = 10, $b$ = 0, $c$ = 0). Calificación:

- ✓ Sobreimpulso máximo ≤ 15 %: 9.51 %
- ✓ Desviación máxima por la perturbación ≤ 0.15: 0.1087
- ✓ Tiempo de recuperación tras la perturbación ≤ 5 s: 3.683 s
<!-- END:ext_tdof -->

![La respuesta temporal de la tarea de dos grados de libertad](img/task-tdof.es.webp)

<a id="fig-task-tdof"></a>**Figura 8.21** La respuesta temporal de la tarea «Control de dos grados de libertad» (ejercicio número 1): en gris, el PID con *b* = *c* = 1; en azul, el diseño de ejemplo (*b* = 0, *c* = 0). Números: ① un sobreimpulso de cerca del 51 % con *b* = *c* = 1, ② cerca del 10 % con los pesos (se pide como máximo 15 %), ③ la misma respuesta a la perturbación en *t* = 50 s (la realimentación no cambia).

#### Estabilización de una planta inestable

- **Tarea**: estabilizar el modelo físico de levitación magnética o del péndulo invertido, con parámetros dados, con límites para el sobreimpulso y el tiempo de establecimiento de la respuesta al escalón y para el margen de fase. **Preparar la tarea** ajusta el modelo con esos parámetros y el PID de 2 grados de libertad con *b* = *c* = 1.
- **Cómo**: *P*(*s*) = *b*/(*s*<sup>2</sup> − *a*<sup>2</sup>) tiene el polo *a* en el semiplano derecho, que ni el control P ni el PI pueden estabilizar: el término derivativo debe añadir fase. Los ceros del PID estabilizante hacen que la respuesta al escalón tenga mucho sobreimpulso, y los pesos de 2 grados de libertad lo reducen. Compruebe en el mapa de polos y ceros que todos los polos en lazo cerrado están en el semiplano izquierdo mientras ajusta (figura [8.22](#fig-task-unstable)).
- **Diseño de ejemplo**: PID con tres polos en lazo cerrado en −2*a*, con los pesos *b* y *c* = 0.

<!-- BEGIN:ext_unstable -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

Péndulo invertido sobre carro (ángulo): Masa del carro $M$ [kg] = 2, Masa del péndulo $m$ [kg] = 0.2, Longitud del péndulo $l$ [m] = 0.5

$$P(s)=\dfrac{1}{s^{2} - 21.58}$$

el PID de dos grados de libertad activado con *b* = *c* = 1

**Justo después de Preparar la tarea**: PID ($K_P$ = 1, $K_I$ = 0, $K_D$ = 0). Calificación:

el lazo cerrado es inestable (todo falla)

- ✗ Sobreimpulso máximo ≤ 5 %: 21080 %
- ✗ Tiempo de establecimiento (±2 %) ≤ 0.7 s: No establecido
- ✗ Margen de fase ≥ 45°: ∞

**El diseño de ejemplo**: PID ($K_P$ = 280, $K_I$ = 800, $K_D$ = 28, $N$ = 93, $b$ = 0.4, $c$ = 0). Calificación:

- ✓ Sobreimpulso máximo ≤ 5 %: 0.4061 %
- ✓ Tiempo de establecimiento (±2 %) ≤ 0.7 s: 0.537 s
- ✓ Margen de fase ≥ 45°: 54.39°
<!-- END:ext_unstable -->

![El diseño de ejemplo para la planta inestable](img/task-unstable.es.webp)

<a id="fig-task-unstable"></a>**Figura 8.22** La respuesta temporal de la tarea «Estabilización de una planta inestable» (ejercicio número 1; el péndulo invertido, *P*(*s*) = 1/(*s*<sup>2</sup> − 21.58)): en gris, el PID de ejemplo con *b* = *c* = 1; en azul, el diseño de ejemplo (*b* = 0.4, *c* = 0). Números: ① un sobreimpulso del 30.2 % con *b* = *c* = 1, ② 0.4 % con los pesos, ③ el sobreimpulso máximo (se pide como máximo 5 %).

#### Saturación y antiwindup

- **Tarea**: la entrada está limitada a \|*u*\| ≤ *u*<sub>max</sub> (1.2 veces su valor estacionario 1/*K*), con límites para el sobreimpulso máximo y el tiempo de establecimiento. **Preparar la tarea** desactiva el antiwindup.
- **Cómo**: mientras la entrada está saturada la integral sigue creciendo (windup), y la respuesta sobrepasa y se establece tarde. El antiwindup de la tarjeta **Saturación del actuador** detiene la integración mientras la entrada está saturada. Una ganancia menor también reduce el sobreimpulso, pero hace la respuesta más lenta. La gráfica de la señal de control *u* muestra cuánto tiempo está saturada (figura [8.23](#fig-task-sat)).
- **Diseño de ejemplo**: PI por la regla IMC con antiwindup; el mismo PI no supera la tarea sin él.

<!-- BEGIN:ext_sat -->
**Ejemplo** (ejercicio número 1)

**Enunciado**

$$P(s)=\dfrac{1}{(2s+1)(0.45s+1)(0.14s+1)}$$

la entrada limitada a \|*u*\| ≤ 1.2, sin antiwindup

**Justo después de Preparar la tarea**: PI ($K_P$ = 1, $K_I$ = 0). Calificación:

- ✓ Sobreimpulso máximo ≤ 5 %: 0 %
- ✗ Tiempo de establecimiento (±2 %) ≤ 15 s: No establecido

**El diseño de ejemplo**: PI ($K_P$ = 4.2, $K_I$ = 1.3, Antiwindup (integración condicional)). Calificación:

- ✓ Sobreimpulso máximo ≤ 5 %: 0 %
- ✓ Tiempo de establecimiento (±2 %) ≤ 15 s: 10.92 s
<!-- END:ext_sat -->

![El diseño de ejemplo con antiwindup](img/task-sat.es.webp)

<a id="fig-task-sat"></a>**Figura 8.23** La respuesta temporal de la tarea «Saturación y antiwindup» (ejercicio número 1; \|*u*\| ≤ 1.2): en gris, el PI de ejemplo sin antiwindup; en azul, con él. Números: ① sin antiwindup un sobreimpulso del 17.3 % (se pide como máximo 5 %), ② la entrada se queda en su límite 1.2, ③ el tiempo de establecimiento 10.9 s (se pide como máximo 15 s; 15.9 s sin él).

## 9. Guardar y compartir

### 9.1 Guardar un escenario

La tarjeta **Archivo › Guardar y cargar** guarda todos los ajustes como un **escenario** con un nombre y una tarea o nota (que se muestra al cargarlo). También se puede guardar la disposición, y usted elige si aplicarla al cargar. La tabla [9.1](#tab-buttons-saving-loading) enumera los botones.

| Botón | Qué hace |
|---|---|
| Guardar en este navegador | guarda en este navegador; se carga o borra desde la lista de abajo |
| Guardar en un archivo / Cargar desde un archivo | un archivo .json para conservar o repartir (también se puede cargar un archivo con varios escenarios) |
| Copiar como texto / Cargar desde texto | texto para pegar en un mensaje o documento, y de vuelta |
| Copiar enlace | un enlace que abre la página con el escenario (cuando la página se sirve directamente) |

<a id="tab-buttons-saving-loading"></a>**Tabla 9.1** Los botones de guardar y cargar

![La tarjeta de guardar y cargar](img/scen-card.es.webp)

<a id="fig-scen-card"></a>**Figura 9.1** La tarjeta «Guardar y cargar». Escriba arriba un nombre y una tarea o nota para guardar; cargue un escenario de práctica desde **Ejemplos** abajo. Números: ① nombre, ② Guardar en este navegador, ③ Copiar enlace, ④ Guardar en un archivo, ⑤ listas de escenarios guardados y de ejemplos.


La lista **Ejemplos** tiene escenarios de práctica (capítulo [10](#10-probar-los-ejercicios)). Al cargar uno, su tarea aparece sobre las gráficas.

### 9.2 Repartir en clase

- **Enlace**: con la tarea preparada, pulse **Copiar enlace** y compártalo por la plataforma de aprendizaje o un mensaje. Al abrir el enlace se ven los mismos ajustes con la tarea y la nota. Los ajustes van en la dirección después de `#`, que no se envía al servidor.
- **Archivo**: guarde varios escenarios en un archivo .json para repartirlo; los estudiantes lo cargan con **Cargar desde un archivo**.
- **Texto**: pegue un ajuste corto en un documento con **Copiar como texto**; los estudiantes lo usan con **Cargar desde texto**.
- **Número de ejercicio**: los ejercicios y las tareas de diseño quedan fijados por su número, así que «Ejercicios de autoevaluación, Tabla de Routh, número 12» da a todos el mismo enunciado.

## 10. Probar los ejercicios

El simulador incluye cuatro escenarios de práctica. Pulse **Cargar** en la lista **Ejemplos** de **Archivo › Guardar y cargar**; la tarea aparece sobre las gráficas. Los números de abajo son los que muestra el simulador para los ajustes descritos (redondeados). Los escenarios de las secciones [10.5](#105-ejercicio-5-una-planta-de-fase-no-mínima-y-el-límite-de-rapidez) a [10.9](#109-ejercicio-9-control-de-nivel-de-dos-tanques-de-agua) no están en la lista; introduzca sus ajustes a mano. Las secciones [10.6](#106-ejercicio-6-control-de-ángulo-de-un-motor-de-corriente-continua) a [10.9](#109-ejercicio-9-control-de-nivel-de-dos-tanques-de-agua) usan los modelos físicos (sección [4.1](#41-planta-ps)) como planta, para ver cómo actúan los parámetros físicos en la respuesta y el diseño.

Antes de empezar, elija **Mostrar las especificaciones en las gráficas** en **Análisis y diseño › Especificaciones de diseño** y añada las gráficas que necesite desde **Gráficas**. Para comparar con la respuesta anterior a un cambio, pulse primero **Archivo › Comparar y restablecer › Conservar la respuesta actual**.

### 10.1 Ejercicio 1: control PID de una planta de tercer orden

Planta 1/(*s*+1)<sup>3</sup>, PID (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.3, *K*<sub>D</sub> = 0.5). Especificaciones: sobreimpulso como máximo 12 %, tiempo de establecimiento como máximo 10 s, margen de fase al menos 45° (y margen de ganancia al menos 6 dB).

**Controlador y estructura del sistema**: un controlador PID, con un filtro de primer orden de coeficiente *N* en la derivada (*N* = 20, el predeterminado):

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s^2+(K_PN+K_I)s+K_IN}{s(s+N)}
$$

Con los primeros ajustes, *C*(*s*) = 1 + 0.3/*s* + 10*s*/(*s* + 20) = (11*s*<sup>2</sup> + 20.3*s* + 6)/(*s*(*s* + 20)). El sistema es un lazo de realimentación de un grado de libertad (figura [10.1](#fig-diag-ex1)).

![El diagrama de bloques del ejercicio 1](img/diag-ex1.es.webp)

<a id="fig-diag-ex1"></a>**Figura 10.1** El diagrama de bloques del ejercicio 1 (panel **Diagrama de bloques**). El error *e* = *r* − *y* entra en *C*(*s*), cuya salida *u* actúa sobre *P*(*s*).

1. Añada el **Diagrama de Bode**. Al principio el sobreimpulso es 0 % y el margen de fase unos 88°, pero el tiempo de establecimiento es de unos 15 s (✗): estable pero lento. La figura [10.2](#fig-ex1-bode) muestra el diagrama de Bode y los márgenes.

![Una figura del ejercicio 1](img/ex1-bode.es.webp)

<a id="fig-ex1-bode"></a>**Figura 10.2** El diagrama de Bode de *L*(*j*ω) con el primer ajuste (*K*<sub>I</sub> = 0.3) y la pestaña **Márgenes de estabilidad**. Números: ① frecuencia de cruce de ganancia ω<sub>gc</sub> ≈ 0.36 rad/s (ganancia 0 dB), ② la fase allí, unos −92° (margen de fase unos 88° = 180° − 92°), ③ frecuencia de cruce de fase ω<sub>pc</sub> ≈ 4.9 rad/s (fase −180°), ④ la ganancia allí, unos −33 dB (margen de ganancia unos 33 dB), ⑤ lista de los márgenes.

2. Suba *K*<sub>I</sub> de 0.3 a 0.4. El tiempo de establecimiento pasa a unos 8.4 s y todas las especificaciones quedan ✓ (margen de fase unos 76°, figura [10.3](#fig-ex1-time)).

![Respuesta temporal del ejercicio 1](../../src/help-img/ex1-time.es.webp)

<a id="fig-ex1-time"></a>**Figura 10.3** *K*<sub>I</sub> = 0.4 (azul) frente al primer ajuste *K*<sub>I</sub> = 0.3 (gris, conservado). La línea roja discontinua es el límite de sobreimpulso, las líneas verdes punteadas la banda de establecimiento. Los indicadores bajo la gráfica reciben ✓.

3. Compare con las reglas de sintonía (**Análisis y diseño › Sintonía automática (reglas de sintonía)**, tipo de controlador PID, **Aplicar al controlador**). La tabla [10.1](#tab-exercise-1-tuning-rules) da los resultados.

| Regla | Sobreimpulso | Tiempo de establecimiento | Margen de fase |
|---|---|---|---|
| Ziegler–Nichols (respuesta al escalón) | unos 55 % | unos 13 s | unos 21° |
| CHR (referencia, 0 % de sobreimpulso) | unos 11 % | unos 7.3 s | unos 52° |
| IMC | unos 15 % | unos 11 s | unos 48° |

<a id="tab-exercise-1-tuning-rules"></a>**Tabla 10.1** Ejercicio 1: comparación de las reglas de sintonía del PID

Solo CHR (referencia, 0 % de sobreimpulso) cumple todas las especificaciones (su sobreimpulso de unos 11 % está dentro del límite del 12 %). Ziegler–Nichols busca una respuesta rápida con una razón de decaimiento de un cuarto, así que su sobreimpulso es grande y su margen de fase pequeño.

### 10.2 Ejercicio 2: control PI de una planta con tiempo muerto

Planta *e*<sup>−*s*</sup>/(2*s*+1), PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2). Especificaciones: margen de fase al menos 60°, margen de ganancia al menos 6 dB, pico de sensibilidad Ms como máximo 1.6.

**Controlador y estructura del sistema**: un controlador PI:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_Ps+K_I}{s}
$$

Con los primeros ajustes, *C*(*s*) = (0.5*s* + 0.2)/*s*, y con el ajuste elegido en el paso 2, (0.7*s* + 0.4)/*s*. La planta tiene tiempo muerto: *P*(*s*) = e<sup>−*s*</sup>/(2*s* + 1) (figura [10.4](#fig-diag-ex2)).

![El diagrama de bloques del ejercicio 2](img/diag-ex2.es.webp)

<a id="fig-diag-ex2"></a>**Figura 10.4** El diagrama de bloques del ejercicio 2: la misma estructura que el ejercicio 1, con tiempo muerto en *P*(*s*).

1. Añada el **Diagrama de Bode** y el **Diagrama de Nyquist** (con el círculo 1/Ms). Los márgenes son grandes (margen de fase unos 83°, Ms unos 1.22) pero la respuesta es lenta (tiempo de establecimiento unos 19 s).
2. Ponga *K*<sub>P</sub> = 0.7, active **Análisis y diseño › Barrido de parámetro**, elija *K*<sub>I</sub> e introduzca los valores `0.2, 0.3, 0.4, 0.5, 0.6`. Se superpone una línea de color propio para cada valor, y la tabla del barrido los compara (figura [10.6](#fig-ex2-table)). La figura [10.5](#fig-ex2-time) compara la respuesta temporal con *K*<sub>I</sub> = 0.4 y con el primer ajuste.

![Una figura del ejercicio 2](img/ex2-time.es.webp)

<a id="fig-ex2-time"></a>**Figura 10.5** *K*<sub>P</sub> = 0.7, *K*<sub>I</sub> = 0.4 (azul) frente al primer ajuste *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.2 (gris, conservado). Números: ① la respuesta lenta del primer ajuste (tiempo de establecimiento unos 19 s), ② la respuesta más rápida (sobreimpulso unos 2.5 %), ③ tiempo de establecimiento (unos 8.8 s).


![La tabla del barrido](../../src/help-img/ex2-table.es.webp)

<a id="fig-ex2-table"></a>**Figura 10.6** La tabla del barrido (*K*<sub>P</sub> = 0.7). PM es el margen de fase, GM el margen de ganancia; la última columna indica si se cumplen todas las especificaciones.

Con *K*<sub>I</sub> = 0.4 el tiempo de establecimiento es de unos 8.8 s, el margen de fase unos 64° y Ms 1.41. A partir de 0.5 el margen de fase baja de 60° (unos 55°), y con 0.6 Ms también supera 1.6 (1.70). 0.2 cumple todas las especificaciones pero es lento (unos 22 s). Cuanto mayor es *K*<sub>I</sub>, más se acerca la curva de Nyquist a −1 (figura [10.7](#fig-ex2-nyq)). Haga clic en la fila de 0.4 para usarlo: el ajuste más rápido que cumple todas las especificaciones.

![El diagrama de Nyquist del barrido](../../src/help-img/ex2-nyq.es.webp)

<a id="fig-ex2-nyq"></a>**Figura 10.7** El diagrama de Nyquist cerca de −1 (ampliado con la rueda). El círculo morado tiene el radio 1/Ms del ajuste actual, el círculo verde punteado el de la especificación Ms = 1.6.

3. Como comparación, entre las reglas de sintonía del PI, Ziegler–Nichols (respuesta al escalón) da Ms unos 2.3 y un margen de ganancia de unos 5.7 dB (✗), CHR (referencia, 0 % de sobreimpulso) cumple todo pero es más lento (unos 12 s), e IMC da Ms unos 2.0 (✗).

### 10.3 Ejercicio 3: ponderación de la referencia (PID de 2 grados de libertad)

Planta *e*<sup>−0.5*s*</sup>/(*s*+1), un PID de 2 grados de libertad ajustado para el rechazo de perturbaciones (*K*<sub>P</sub> = 1.9, *K*<sub>I</sub> = 1.583, *K*<sub>D</sub> = 0.399), pesos *b* = *c* = 1, y una perturbación *d* = 0.5 desde *t* = 15 s. Especificación: sobreimpulso como máximo 10 %.

**Controlador y estructura del sistema**: un controlador PID de 2 grados de libertad, con los pesos *b* y *c* sobre la referencia en los términos proporcional y derivativo:

$$
u=K_P(br-y)+\frac{K_I}{s}(r-y)+\frac{K_DNs}{s+N}(cr-y)
$$

Se separa en el camino de la referencia *C*<sub>r</sub>(*s*) y el camino de realimentación *C*(*s*): *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*), con

$$
C_r(s)=bK_P+\frac{K_I}{s}+c\,\frac{K_DNs}{s+N},\qquad C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}
$$

Con *b* = *c* = 1, *C*<sub>r</sub> = *C*: el PID habitual. Con *b* = 0.7 y *c* = 0 (paso 2), *C*<sub>r</sub>(*s*) = 1.33 + 1.583/*s*, mientras que *C*(*s*) = 1.9 + 1.583/*s* + 7.98*s*/(*s* + 20) no cambia. La perturbación *d* entra a la entrada de la planta (figura [10.8](#fig-diag-ex3)). Los márgenes de estabilidad y la respuesta a la perturbación dependen solo del camino de realimentación *C*(*s*), así que los pesos no los cambian (pasos 3 y 4).

![El diagrama de bloques del ejercicio 3](img/diag-ex3.es.webp)

<a id="fig-diag-ex3"></a>**Figura 10.8** El diagrama de bloques del ejercicio 3: la referencia pasa por *C*<sub>r</sub>(*s*) y la salida por *C*(*s*) antes de sumarse, y la perturbación *d* entra a la entrada de *P*(*s*).

1. La respuesta al escalón tiene un sobreimpulso de unos 19 % (✗, línea gris de la figura [10.9](#fig-ex3-time)). Después de *t* = 15 s, la perturbación causa una desviación máxima de unos 0.21 con un tiempo de recuperación de unos 3.2 s.
2. En **Sistema › Controlador C(s)**, ponga *b* = 0.7 y *c* = 0. El sobreimpulso baja a unos 0.3 % (✓, línea azul de la figura [10.9](#fig-ex3-time)). Con *b* = 0.5 es casi 0 %, pero la respuesta es más lenta (tiempo de establecimiento de unos 2.4 s → unos 3.6 s).
3. Observe la respuesta a la perturbación después de *t* = 15 s: la desviación máxima, el tiempo de recuperación y los márgenes de estabilidad no cambian. Los pesos actúan solo sobre el camino de la referencia (*C*<sub>r</sub>), no sobre la realimentación. También en el diagrama de Bode cambia *G*<sub>yr</sub> y no *G*<sub>yd</sub>.

![Respuesta temporal del ejercicio 3](../../src/help-img/ex3-time.es.webp)

<a id="fig-ex3-time"></a>**Figura 10.9** *b* = 0.7, *c* = 0 (azul) frente a *b* = *c* = 1 (gris, conservado). El sobreimpulso ante la referencia desaparece, y las dos respuestas a la perturbación después de *t* = 15 s coinciden.

4. Ninguna elección de *b* y *c* lleva el margen de ganancia (unos 4.9 dB) a 6 dB: lo fijan las ganancias de la realimentación.

### 10.4 Ejercicio 4: estabilizar una planta inestable

Planta 1/(*s*−1), control P (*K*<sub>P</sub> = 0.5). Especificación: coeficiente de amortiguamiento ζ al menos 0.5.

**Controlador y estructura del sistema**: control P *C*(*s*) = *K*<sub>P</sub> = 0.5 al principio, control PI en el paso 3:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

Con *K*<sub>P</sub> = 3 y *K*<sub>I</sub> = 2, *C*(*s*) = (3*s* + 2)/*s*. El controlador PI tiene un polo en el origen y el cero −*K*<sub>I</sub>/*K*<sub>P</sub> (la causa del sobreimpulso en el paso 4). La estructura es la del ejercicio 1 (figura [10.10](#fig-diag-ex4)).

![El diagrama de bloques del ejercicio 4](img/diag-ex4.es.webp)

<a id="fig-diag-ex4"></a>**Figura 10.10** El diagrama de bloques del ejercicio 4, con la planta inestable *P*(*s*) = 1/(*s* − 1).

1. La salida crece sin límite: el lazo cerrado es inestable. Añada el **Mapa de polos y ceros**: el polo en lazo cerrado está en el semiplano derecho (figura [10.11](#fig-ex4-pz)), y la nota da el rango estable del factor de ganancia, *k* > 2, es decir, *K*<sub>P</sub> > 1.

![Mapa de polos y ceros del ejercicio 4](../../src/help-img/ex4-pz.es.webp)

<a id="fig-ex4-pz"></a>**Figura 10.11** Control P (*K*<sub>P</sub> = 0.5): el polo en lazo cerrado (●) en +0.5 está en el semiplano derecho (sombreado). La pestaña **Rangos de ganancia** muestra el rango estable *k* > 2.

2. Haga clic en un punto del lugar de las raíces a la izquierda del origen, o ponga *K*<sub>P</sub> = 2: el lazo es estable, pero la salida se establece en 2, no en 1; con *K*<sub>P</sub> = 5, en 1.25. Con control P el valor final es *K*<sub>P</sub>/(*K*<sub>P</sub> − 1), nunca 1. La figura [10.12](#fig-ex4-time-p) muestra las respuestas con *K*<sub>P</sub> = 2 y 5.

![Una figura del ejercicio 4](img/ex4-time-p.es.webp)

<a id="fig-ex4-time-p"></a>**Figura 10.12** Control P con *K*<sub>P</sub> = 2 (azul) y *K*<sub>P</sub> = 5 (gris, conservado). Números: ① valor final 2 con *K*<sub>P</sub> = 2, ② valor final 1.25 con *K*<sub>P</sub> = 5, ③ la referencia 1. El valor final *K*<sub>P</sub>/(*K*<sub>P</sub> − 1) nunca llega a 1.

3. Cambie el controlador a **Control PI** con *K*<sub>P</sub> = 3 y *K*<sub>I</sub> = 2. Los polos en lazo cerrado son −1 ± *j* (ζ ≈ 0.71, ✓), el error en estado estacionario es 0 y el tiempo de establecimiento de unos 3.3 s (figura [10.13](#fig-ex4-time)).

![Respuesta temporal del ejercicio 4 con control PI](../../src/help-img/ex4-time.es.webp)

<a id="fig-ex4-time"></a>**Figura 10.13** PI (*K*<sub>P</sub> = 3, *K*<sub>I</sub> = 2): la salida se establece en 1. El gran sobreimpulso viene del cero del controlador (paso siguiente).

4. Pruebe también *K*<sub>I</sub> = 1: los polos se juntan en −1 (ζ = 1), y aun así el sobreimpulso sigue en unos 45 %. No viene de los polos sino del cero del controlador −*K*<sub>I</sub>/*K*<sub>P</sub>. La figura [10.14](#fig-ex4-time-ki) lo superpone a la respuesta con *K*<sub>I</sub> = 2.

![Una figura del ejercicio 4](img/ex4-time-ki.es.webp)

<a id="fig-ex4-time-ki"></a>**Figura 10.14** Control PI (*K*<sub>P</sub> = 3) con *K*<sub>I</sub> = 1 (azul) y *K*<sub>I</sub> = 2 (gris, conservado). Números: ① sobreimpulso con *K*<sub>I</sub> = 2, ② sobreimpulso con *K*<sub>I</sub> = 1 (casi igual de alto, aunque los polos coinciden en −1 con ζ = 1), ③ sobreimpulso (unos 45 %).


### 10.5 Ejercicio 5: una planta de fase no mínima y el límite de rapidez

Planta **Modelos físicos › Fase no mínima (respuesta inversa)** $P(s)=K(1-\tau s)/((T_1s+1)(T_2s+1))$ (valores predeterminados *K* = 1, τ = 1 s, *T*<sub>1</sub> = 2 s, *T*<sub>2</sub> = 0.5 s), control PI. Muestra cómo el cero del semiplano derecho *s* = 1/τ limita la rapidez que puede tener el lazo.

![La figura del modelo físico](img/model-nmp.es.webp)

<a id="fig-model-nmp"></a>**Figura 10.15** La figura del modelo físico «Fase no mínima (respuesta inversa)»: tras un escalón de la entrada *u*, la salida *y* primero se mueve en sentido contrario y luego va hacia su valor final.

**Obtención de la función de transferencia**: en este modelo la entrada actúa sobre la salida por dos caminos de signos opuestos. Un efecto negativo pequeño y rápido (ganancia *K*<sub>b</sub>, constante de tiempo *T*<sub>2</sub>) se resta de uno positivo grande y lento (ganancia *K*<sub>a</sub>, constante de tiempo *T*<sub>1</sub>):

$$
P(s)=\frac{K_a}{T_1s+1}-\frac{K_b}{T_2s+1}=\frac{(K_aT_2-K_bT_1)s+(K_a-K_b)}{(T_1s+1)(T_2s+1)}
$$

Eligiendo *K*<sub>a</sub> − *K*<sub>b</sub> = *K* (el valor final) y *K*<sub>a</sub>*T*<sub>2</sub> − *K*<sub>b</sub>*T*<sub>1</sub> = −*K*τ se obtienen *K*<sub>a</sub> = *K*(*T*<sub>1</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>) y *K*<sub>b</sub> = *K*(*T*<sub>2</sub> + τ)/(*T*<sub>1</sub> − *T*<sub>2</sub>), y la forma

$$
P(s)=\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

Su cero *s* = 1/τ está en el semiplano derecho. Por el teorema del valor inicial, la respuesta al escalón empieza con la pendiente lim<sub>*s*→∞</sub> *sP*(*s*) = −*K*τ/(*T*<sub>1</sub>*T*<sub>2</sub>) < 0: la salida primero se mueve en sentido contrario.

**Controlador y estructura del sistema**: un controlador PI, escrito para mostrar el cero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

$$
L(s)=C(s)P(s)=\frac{K_P(s+K_I/K_P)}{s}\cdot\frac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}
$$

En el paso 1, *C*(*s*) = (0.5*s* + 0.3)/*s*. El paso 3 mantiene la razón *K*<sub>I</sub>/*K*<sub>P</sub> = 0.5, así que el cero queda en −0.5 y solo cambia la ganancia *K*<sub>P</sub>. La estructura es la del ejercicio 1 (figura [10.16](#fig-diag-ex5)).

![El diagrama de bloques del ejercicio 5](img/diag-ex5.es.webp)

<a id="fig-diag-ex5"></a>**Figura 10.16** El diagrama de bloques del ejercicio 5, con un cero del semiplano derecho en *P*(*s*).

1. Elija la planta y luego **Control PI** con *K*<sub>P</sub> = 0.5 y *K*<sub>I</sub> = 0.3. La respuesta al escalón primero se mueve en sentido contrario (hasta unos −0.13) antes de ir hacia 1. El margen de fase es de unos 61° y el tiempo de establecimiento de unos 11.7 s.
2. Añada el **Diagrama de Bode** y elija **Lazo abierto L(s)** en la pestaña **Ganancia y fase** debajo. En el cruce de ganancia ω<sub>gc</sub> ≈ 0.30 rad/s, el retraso adicional del cero del semiplano derecho es de unos 33° (2·arctan(0.30·τ) ≈ 33°). La figura [10.17](#fig-ex5-gainphase) muestra la pestaña.

![Una figura del ejercicio 5](img/ex5-gainphase.es.webp)

<a id="fig-ex5-gainphase"></a>**Figura 10.17** La pestaña **Ganancia y fase** (lazo abierto *L*(*s*)) para el control PI (*K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3) de la planta de fase no mínima. Números: ① elección del sistema, ② fase de *L* en ω<sub>gc</sub> ≈ 0.30 rad/s (unos −119°, margen de fase unos 61°), ③ fase del sistema de fase mínima con la misma ganancia (unos −86°), ④ explicación del retraso adicional (unos 33°).

3. Para hacer el lazo más rápido, suba las ganancias manteniendo la razón *K*<sub>I</sub>/*K*<sub>P</sub> (tabla [10.2](#tab-exercise-5-extra-lag)). Cuanto mayor es ω<sub>gc</sub>, mayor es el retraso adicional, y el margen de fase cae rápido. Con *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 el lazo está en el límite de estabilidad (retraso adicional 109.5° en ω<sub>gc</sub> = 1.414 rad/s). La figura [10.18](#fig-ex5-time) compara la respuesta con *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 y con el primer ajuste.

![Una figura del ejercicio 5](img/ex5-time.es.webp)

<a id="fig-ex5-time"></a>**Figura 10.18** *K*<sub>P</sub> = 1.5, *K*<sub>I</sub> = 0.75 (azul) frente al primer ajuste *K*<sub>P</sub> = 0.5, *K*<sub>I</sub> = 0.3 (gris, conservado). Números: ① respuesta inversa del primer ajuste (punto más bajo unos −0.13), ② respuesta inversa con las ganancias mayores (unos −0.48), ③ sobreimpulso (unos 77 %). Cuanto más se fuerza el lazo, mayores son el movimiento en sentido contrario y el sobreimpulso.


| *K*<sub>P</sub>, *K*<sub>I</sub> | ω<sub>gc</sub> [rad/s] | Retraso adicional | Margen de fase | Sobreimpulso | Punto más bajo de la respuesta inversa |
|---|---|---|---|---|---|
| 0.5, 0.3 | 0.30 | unos 33° | unos 61° | unos 3.6 % | unos −0.13 |
| 1, 0.5 | 0.55 | unos 58° | unos 46° | unos 21 % | unos −0.28 |
| 1.5, 0.75 | 0.93 | unos 86° | unos 22° | unos 77 % | unos −0.48 |
| 2, 1 | 1.41 | unos 110° | 0° | (oscilación sostenida) | unos −0.81 |

<a id="tab-exercise-5-extra-lag"></a>**Tabla 10.2** Ejercicio 5: retraso adicional y margen de fase al subir las ganancias (τ = 1 s)

4. Para comparar, ponga τ a 0 (sin cero en el semiplano derecho). Con *K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5 el margen de fase es de unos 76°, e incluso con *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 1 es de unos 66°, con un tiempo de establecimiento que baja a unos 4.2 s. La pestaña **Ganancia y fase** indica ahora que el lazo es de fase mínima.
5. En resumen: con la misma ganancia, un cero del semiplano derecho solo retrasa la fase. Como regla práctica, ω<sub>gc</sub> debe quedar bastante por debajo de 1/τ (sección [11.8](#118-sistemas-de-fase-mínima-y-la-relación-ganancia-fase-de-bode)).

### 10.6 Ejercicio 6: control de ángulo de un motor de corriente continua

Planta **Modelos físicos › Motor de corriente continua (ángulo)** (valores predeterminados *J* = 0.1 kg·m², *b* = 0.05 N·m·s/rad, *K*<sub>m</sub> = 0.5 N·m/A, *R*<sub>a</sub> = 2 Ω, *L*<sub>a</sub> = 0.1 H). La entrada es la tensión de armadura *u* [V] y la salida el ángulo θ [rad]. La función de transferencia es $P(s)=K_m/(s\{(Js+b)(L_as+R_a)+K_m^2\})=0.5/(s(0.01s^2+0.205s+0.35))$, con polos en 0, −1.88 y −18.6: con su polo en el origen, la planta es de tipo 1. Especificaciones: sobreimpulso como máximo 10 %, tiempo de establecimiento como máximo 2 s (ponga el tiempo de establecimiento en 2 s en **Análisis y diseño › Especificaciones de diseño**). El tiempo de simulación es 10 s.

![La figura del modelo físico](img/model-motorA.es.webp)

<a id="fig-model-motorA"></a>**Figura 10.19** La figura del modelo físico «Motor de corriente continua (ángulo)»: el circuito de armadura (tensión *u*, resistencia *R*<sub>a</sub>, inductancia *L*<sub>a</sub>, corriente *i*) mueve el motor (constante del motor *K*<sub>m</sub>), y el ángulo θ del rotor con momento de inercia *J* y fricción viscosa *b* es la salida *y*.

**Obtención de la función de transferencia**: en el circuito de armadura, la tensión *u* es igual a las caídas en la resistencia y la inductancia más la fuerza contraelectromotriz *K*<sub>m</sub>ω (ley de tensiones de Kirchhoff). En el rotor, el par del motor *K*<sub>m</sub>*i* equilibra la inercia y la fricción viscosa (en unidades SI la constante de fcem es igual a la constante de par). El ángulo θ es la integral de la velocidad ω:

$$
L_a\frac{di}{dt}+R_ai=u-K_m\omega,\qquad J\frac{d\omega}{dt}+b\omega=K_mi,\qquad \frac{d\theta}{dt}=\omega
$$

La transformada de Laplace con condiciones iniciales nulas da (*L*<sub>a</sub>*s* + *R*<sub>a</sub>)*I*(*s*) = *U*(*s*) − *K*<sub>m</sub>Ω(*s*) y (*Js* + *b*)Ω(*s*) = *K*<sub>m</sub>*I*(*s*). Al sustituir *I*(*s*) = (*Js* + *b*)Ω(*s*)/*K*<sub>m</sub> de la segunda en la primera se elimina *I*, y con Θ(*s*) = Ω(*s*)/*s*:

$$
P(s)=\frac{\Theta(s)}{U(s)}=\frac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}
$$

Con los valores predeterminados, (0.1*s* + 0.05)(0.1*s* + 2) + 0.25 = 0.01*s*<sup>2</sup> + 0.205*s* + 0.35, y los polos son 0, −1.88 y −18.6. El polo −18.6 corresponde sobre todo a la constante de tiempo eléctrica *L*<sub>a</sub>/*R*<sub>a</sub> = 0.05 s, y −1.88 a la mecánica (incluido el frenado por la fcem). El término *K*<sub>m</sub><sup>2</sup> del denominador es este frenado eléctrico: la fcem se opone al giro.

**Controlador y estructura del sistema**: control P *C*(*s*) = *K*<sub>P</sub> en los pasos 1 y 2, control PD en el paso 3:

$$
C(s)=K_P+\frac{K_DNs}{s+N}=\frac{(K_P+K_DN)s+K_PN}{s+N}
$$

Con *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2 y *N* = 20, *C*(*s*) = (45*s* + 100)/(*s* + 20). El PI-D del paso 4 aplica el término derivativo solo a la salida *y*: el camino de la referencia es *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> y el camino de realimentación es el *C*(*s*) anterior, *U*(*s*) = *C*<sub>r</sub>(*s*)*R*(*s*) − *C*(*s*)*Y*(*s*) (figura [10.20](#fig-diag-ex6)). Con el mismo *C*(*s*), el lazo *L* = *CP* y los márgenes de estabilidad son los del PD, y solo cambia la función de transferencia de la referencia a *y*, *C*<sub>r</sub>*P*/(1 + *CP*). El escalón de la referencia no se deriva, así que no hay golpe derivativo.

![El diagrama de bloques del ejercicio 6](img/diag-ex6.es.webp)

<a id="fig-diag-ex6"></a>**Figura 10.20** El diagrama de bloques del ejercicio 6 (PI-D): la referencia pasa por *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> y la salida por el PD *C*(*s*).

1. Elija la planta y luego **Control P** con *K*<sub>P</sub> = 1. El sobreimpulso es de unos 14 % y el tiempo de establecimiento de unos 4.7 s, ambos ✗. Sin embargo, el error en estado estacionario es 0: la planta integra (el ángulo es la integral de la velocidad), así que incluso el control P sigue una referencia escalón sin error. El margen de fase es de unos 54° y el margen de ganancia de unos 23 dB.
2. Suba *K*<sub>P</sub> a 5. El tiempo de subida baja de unos 1.0 s a unos 0.33 s, pero el sobreimpulso pasa a unos 60 % y el margen de fase a unos 19°. Según el margen de ganancia de unos 23 dB (unas 14 veces), el límite de estabilidad es *K*<sub>P</sub> ≈ 14.3 (el criterio de Routh–Hurwitz da 0.205 × 0.35/(0.01 × 0.5) = 14.35). La figura [10.21](#fig-ex6-time-p) lo compara con *K*<sub>P</sub> = 1.

![Una figura del ejercicio 6](img/ex6-time-p.es.webp)

<a id="fig-ex6-time-p"></a>**Figura 10.21** Control P del motor de corriente continua (ángulo), *K*<sub>P</sub> = 5 (azul) y *K*<sub>P</sub> = 1 (gris, conservado). Números: ① sobreimpulso con *K*<sub>P</sub> = 5 (unos 60 %), ② sobreimpulso con *K*<sub>P</sub> = 1 (unos 14 %), ③ sobreimpulso. Ambos terminan en 1, sin error en estado estacionario.

3. Elija **Control PD** con *K*<sub>P</sub> = 5 y *K*<sub>D</sub> = 2 (coeficiente del filtro derivativo *N* = 20). El margen de fase vuelve a unos 54° y el tiempo de establecimiento es de unos 0.77 s, pero el sobreimpulso es de unos 15 % (✗) y la entrada llega a unos 45 V: la derivada de la referencia escalón hace saltar la tensión en *t* = 0 (golpe derivativo). Pulse ahora **Archivo › Comparar y restablecer › Conservar la respuesta actual**.
4. En **Sistema › Controlador C(s)**, elija **PI-D (la derivada actúa solo sobre la salida y)**. El sobreimpulso es 0 % y el tiempo de establecimiento de unos 1.75 s, así que se cumplen todas las especificaciones, y la entrada máxima baja a 5 V (*K*<sub>P</sub> × la referencia) (figura [10.22](#fig-ex6-motor); con un tiempo de simulación de 5 s se ve mejor). El camino de realimentación no cambia, así que el margen de fase y los polos en lazo cerrado son los del paso 3.

![La respuesta temporal del ejercicio 6](img/ex6-motor.es.webp)

<a id="fig-ex6-motor"></a>**Figura 10.22** Control PD (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) del ángulo del motor de corriente continua: el PD del paso 3 en gris (conservado) y el PI-D en azul. Números: ① sobreimpulso del PD (unos 15 %), ② respuesta del PI-D (sobreimpulso 0 %), ③ entrada del PI-D (5 V en *t* = 0), ④ entrada máxima (unos 45 V con el PD).

5. Compruebe qué ocurre cuando cambia la carga. Con el controlador del paso 4, cambiar el **Momento de inercia *J*** da la tabla [10.3](#tab-exercise-6-response-other). Cuanto mayor es *J*, más lento es el lazo (menor ω<sub>gc</sub>); con *J* = 0.5 el margen de fase baja a unos 40° y el sobreimpulso supera la especificación. La figura [10.23](#fig-ex6-time-j) compara la respuesta con *J* = 0.5 y con el valor predeterminado.

![Una figura del ejercicio 6](img/ex6-time-j.es.webp)

<a id="fig-ex6-time-j"></a>**Figura 10.23** PI-D (*K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2) con *J* = 0.5 (azul) y *J* = 0.1 (gris, conservado). Números: ① sobreimpulso con *J* = 0.5 (unos 25 %), ② respuesta con *J* = 0.1 (sin sobreimpulso), ③ sobreimpulso.


| *J* [kg·m²] | ω<sub>gc</sub> [rad/s] | Margen de fase | Sobreimpulso | Tiempo de establecimiento |
|---|---|---|---|---|
| 0.05 | 9.8 | unos 44° | 0 % | unos 2.0 s |
| 0.1 (predeterminado) | 5.7 | unos 54° | 0 % | unos 1.75 s |
| 0.2 | 3.3 | unos 52° | unos 4.2 % | unos 2.0 s |
| 0.5 | 1.8 | unos 40° | unos 25 % | unos 5.1 s |

<a id="tab-exercise-6-response-other"></a>**Tabla 10.3** Ejercicio 6: la respuesta con otros momentos de inercia *J* (PI-D, *K*<sub>P</sub> = 5, *K*<sub>D</sub> = 2)

6. Vuelva a poner *J* = 0.1 y elija la referencia **Rampa (velocidad constante)** en **Sistema › Referencia r(t)**. El error de velocidad en estado estacionario es 0.54. En un lazo de tipo 1 el error de velocidad es 1/*K*<sub>v</sub> (*K*<sub>v</sub> = 5 × 0.5/0.35 ≈ 7.14, de ahí 0.14), pero el PI-D no deriva la referencia, lo que añade *K*<sub>D</sub>/*K*<sub>P</sub> = 0.4. Sin el PI-D vuelve a ser 0.14: un compromiso entre el sobreimpulso ante un escalón y el seguimiento de una rampa. Conservar la respuesta del PD antes de elegir el PI-D muestra la diferencia (figura [10.24](#fig-ex6-ramp)).

![Una figura del ejercicio 6](img/ex6-ramp.es.webp)

<a id="fig-ex6-ramp"></a>**Figura 10.24** El final de la respuesta a la referencia rampa (ampliado de *t* = 8.5 a 10 s): PI-D en azul, PD en gris (conservado). Números: ① salida del PI-D (0.54 por detrás de la referencia), ② salida del PD (0.14 por detrás), ③ la referencia *r* = *t*, ④ error de velocidad en estado estacionario.


### 10.7 Ejercicio 7: estabilizar una levitación magnética

Planta **Modelos físicos › Levitación magnética (altura de la bola)** (valores predeterminados *y*<sub>0</sub> = 0.02 m, *i*<sub>0</sub> = 1 A). La entrada es el cambio de la corriente *u* [A] y la salida la altura *y* de la bola sobre el punto de operación [m]. La función de transferencia es $P(s)=(2g/i_0)/(s^2-2g/y_0)=19.62/(s^2-981)$, con polos en ±31.3 rad/s. El polo del semiplano derecho +31.3 es la inestabilidad de una bola que es atraída con más fuerza cuanto más se acerca al imán. En **Sistema › Referencia r(t)**, ponga el tamaño de la referencia en 0.001 (subir la bola 1 mm), y ponga el tiempo de simulación en 0.5 s.

![La figura del modelo físico](img/model-maglev.es.webp)

<a id="fig-model-maglev"></a>**Figura 10.25** La figura del modelo físico «Levitación magnética (altura de la bola)»: el cambio *u* de la corriente del electroimán mueve la altura *y* de la bola (masa *m*) respecto al punto de operación (entrehierro *y*<sub>0</sub>).

**Obtención de la función de transferencia**: la bola de acero de masa *m*, a la distancia *z* bajo el electroimán (positiva hacia abajo), siente su peso *mg* y la atracción *k i*<sup>2</sup>/*z*<sup>2</sup>, proporcional al cuadrado de la corriente *i* e inversamente proporcional al cuadrado del entrehierro:

$$
m\frac{d^2z}{dt^2}=mg-k\frac{i^2}{z^2}
$$

En el punto de operación (*z* = *y*<sub>0</sub>, *i* = *i*<sub>0</sub>) las fuerzas se equilibran: *mg* = *k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>2</sup>. Al desarrollar el segundo miembro a primer orden alrededor de él (linealización), las derivadas parciales son 2*k i*<sub>0</sub><sup>2</sup>/*y*<sub>0</sub><sup>3</sup> = 2*mg*/*y*<sub>0</sub> respecto a *z* y −2*k i*<sub>0</sub>/*y*<sub>0</sub><sup>2</sup> = −2*mg*/*i*<sub>0</sub> respecto a *i*. Escrito con la altura de la bola *y* = *y*<sub>0</sub> − *z* (positiva hacia arriba) y el cambio de la corriente *u* = *i* − *i*<sub>0</sub>, *m* y *k* desaparecen:

$$
\frac{d^2y}{dt^2}=\frac{2g}{y_0}\,y+\frac{2g}{i_0}\,u,\qquad P(s)=\frac{Y(s)}{U(s)}=\frac{2g/i_0}{s^2-2g/y_0}
$$

El coeficiente positivo 2*g*/*y*<sub>0</sub> de *y* (cuanto más alta la bola, más fuerte la atracción) produce el polo del semiplano derecho +√(2*g*/*y*<sub>0</sub>). Con los valores predeterminados, 2*g*/*i*<sub>0</sub> = 19.62 y 2*g*/*y*<sub>0</sub> = 981, y los polos son ±31.3 rad/s.

**Controlador y estructura del sistema**: control P en el paso 1, control PD *C*(*s*) = *K*<sub>P</sub> + *K*<sub>D</sub>*Ns*/(*s* + *N*) en el paso 2, control PID en el paso 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=180+\frac{1000}{s}+\frac{1800s}{s+500}
$$

Aquí *K*<sub>P</sub> = 180, *K*<sub>I</sub> = 1000, *K*<sub>D</sub> = 3.6 y *N* = 500. El término derivativo *K*<sub>D</sub>*Ns*/(*s* + *N*) actúa como la derivada *K*<sub>D</sub>*s*, y adelanta la fase, solo por debajo de su corte *s* = *N*. Ese corte debe estar muy por encima del polo inestable en 31.3 rad/s, y por eso la tabla [10.4](#tab-exercise-7-derivative-filter) del paso 2 tiene ese aspecto. Con el PI-D del paso 4, el camino de la referencia pasa a ser *C*<sub>r</sub>(*s*) = *K*<sub>P</sub> + *K*<sub>I</sub>/*s*. La estructura se muestra en la figura [10.26](#fig-diag-ex7).

![El diagrama de bloques del ejercicio 7](img/diag-ex7.es.webp)

<a id="fig-diag-ex7"></a>**Figura 10.26** El diagrama de bloques del ejercicio 7 (PID), con la planta inestable *P*(*s*) = 19.62/(*s*<sup>2</sup> − 981).

1. Elija **Control P** con *K*<sub>P</sub> = 40. Los polos en lazo cerrado están en ±14.0, y la bola se aleja (la respuesta diverge). Con *K*<sub>P</sub> = 60 los polos pasan al eje imaginario en ±14.0*j*, y la oscilación no se amortigua (figura [10.27](#fig-ex7-maglev)). La ecuación característica *s*<sup>2</sup> − 981 + 19.62*K*<sub>P</sub> = 0 no tiene término en *s*, así que ningún *K*<sub>P</sub> hace el lazo asintóticamente estable; la pestaña **Rangos de ganancia** dice «ninguno». Amortiguar la oscilación requiere realimentar la velocidad (una derivada).

![El mapa de polos y ceros del ejercicio 7](img/ex7-maglev.es.webp)

<a id="fig-ex7-maglev"></a>**Figura 10.27** Control P (*K*<sub>P</sub> = 60) de la levitación magnética. El lugar de las raíces está solo sobre los ejes real e imaginario y nunca entra en el semiplano izquierdo. Números: ① polo inestable de la planta (+31.3), ② polos en lazo cerrado (±14.0*j*, sobre el eje imaginario), ③ rango del factor de ganancia para la estabilidad (ninguno).

2. Elija **Control PD** con *K*<sub>P</sub> = 180 y *K*<sub>D</sub> = 3.6. Con el coeficiente del filtro derivativo predeterminado *N* = 20, el margen de fase es de solo unos 4.9°, y los polos en lazo cerrado −3.4 ± 62.1*j* dan una oscilación violenta: el corte *N* = 20 rad/s del filtro derivativo está por debajo del polo inestable en 31.3 rad/s, así que la derivada aporta muy poco adelanto de fase. Introducir un valor mayor en **Coeficiente del filtro derivativo *N*** de **Sistema › Controlador C(s)** mejora el lazo como en la tabla [10.4](#tab-exercise-7-derivative-filter). La figura [10.28](#fig-ex7-time-n) muestra las respuestas con *N* = 20 y 500.

![Una figura del ejercicio 7](img/ex7-time-n.es.webp)

<a id="fig-ex7-time-n"></a>**Figura 10.28** Control PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6) de la levitación magnética, *N* = 500 (azul) y *N* = 20 (gris, conservado). Números: ① la oscilación que decae lentamente con *N* = 20, ② respuesta con *N* = 500 (se establece en 1.38 mm), ③ la referencia 1 mm.


| *N* | Margen de fase | Polos dominantes en lazo cerrado | Corriente máxima |
|---|---|---|---|
| 20 (predeterminado) | unos 4.9° | −3.4 ± 62.1*j* | unos 0.33 A |
| 100 | unos 29° | −32.6 ± 79.3*j* | unos 0.54 A |
| 200 | unos 42° | −68.0 ± 57.9*j* | unos 0.90 A |
| 500 | unos 51° | −41.8 ± 36.3*j* | unos 1.97 A |

<a id="tab-exercise-7-derivative-filter"></a>**Tabla 10.4** Ejercicio 7: el coeficiente del filtro derivativo *N* y el margen de estabilidad del control PD (*K*<sub>P</sub> = 180, *K*<sub>D</sub> = 3.6, referencia 1 mm)

3. Con el PD y *N* = 500, la bola se establece en 1.38 mm: el error en estado estacionario es de unos −0.38 mm (se muestra −0.0004). Con la planta inestable la ganancia estática del lazo es negativa, *L*(0) = 180 × 19.62/(−981) = −3.6, y el valor final *L*(0)/(1 + *L*(0)) ≈ 1.38 veces la referencia la sobrepasa. Elija **Control PID** y añada *K*<sub>I</sub> = 1000: el error en estado estacionario pasa a 0, con un tiempo de establecimiento de unos 0.34 s y un margen de fase de unos 49°. La figura [10.29](#fig-ex7-time-pid) lo compara con el PD.

![Una figura del ejercicio 7](img/ex7-time-pid.es.webp)

<a id="fig-ex7-time-pid"></a>**Figura 10.29** PID (*K*<sub>I</sub> = 1000, azul) y PD (gris, conservado), *N* = 500. Números: ① valor final 1.38 mm del PD, ② valor final 1 mm del PID (sin error en estado estacionario), ③ el sobreimpulso que queda con el PID (unos 58 %).

4. El sobreimpulso es grande, unos 58 %, y el **PI-D** solo lo reduce a unos 54 % (mientras la corriente máxima baja de unos 1.97 A a unos 0.18 A). Con un polo real *p* en el semiplano derecho, ningún controlador puede evitar un sobreimpulso de la respuesta al escalón: el error *e*(*t*) debe cumplir ∫*e*(*t*)e<sup>−*pt*</sup>d*t* = 0, así que cambia de signo en el camino.

### 10.8 Ejercicio 8: estabilizar un péndulo invertido

Planta **Modelos físicos › Péndulo invertido sobre carro (ángulo)** (valores predeterminados *M* = 1 kg, *m* = 0.1 kg, *l* = 0.5 m). La entrada es la fuerza *u* [N] que empuja el carro y la salida el ángulo *y* [rad] del péndulo respecto a la vertical (la posición del carro no se controla). La función de transferencia es $P(s)=1/(Mls^2-(M+m)g)=1/(0.5s^2-10.79)$, con polos en $\pm\sqrt{(M+m)g/(Ml)}=\pm 4.65$ rad/s. El objetivo es mantener el péndulo vertical: en **Sistema › Referencia r(t)** ponga el tamaño de la referencia en 0, y en **Sistema › Perturbación d** elija **Añadir perturbación escalón (a la entrada de la planta)** con magnitud de la perturbación *d* = 0.5 e instante de la perturbación 1 s (un empuje de 0.5 N desde *t* = 1 s). El tiempo de simulación es 5 s.

![La figura del modelo físico](img/model-pendulum.es.webp)

<a id="fig-model-pendulum"></a>**Figura 10.30** La figura del modelo físico «Péndulo invertido sobre carro (ángulo)»: la fuerza *u* empuja el carro (masa *M*), y la salida *y* es el ángulo respecto a la vertical del péndulo con la masa *m* a la longitud *l* (positivo en sentido contrario a *u*).

**Obtención de la función de transferencia**: sean *x* la posición del carro y θ el ángulo del péndulo respecto a la vertical (positivo en el sentido de *u*), con la masa *m* del péndulo en su extremo. El movimiento horizontal del carro y el péndulo juntos, y la rotación del péndulo alrededor de su pivote, dan:

$$
(M+m)\ddot x+ml(\ddot\theta\cos\theta-\dot\theta^2\sin\theta)=u,\qquad \ddot x\cos\theta+l\ddot\theta=g\sin\theta
$$

Para un θ pequeño en torno a la vertical, se linealiza con sin θ ≈ θ, cos θ ≈ 1 y $\dot\theta^2$ ≈ 0:

$$
(M+m)\ddot x+ml\ddot\theta=u,\qquad \ddot x+l\ddot\theta=g\theta
$$

Al sustituir $\ddot x=g\theta-l\ddot\theta$ de la segunda en la primera se elimina la aceleración del carro: (*M* + *m*)*g*θ − *Ml*$\ddot\theta$ = *u*. Con la salida *y* = −θ (positiva en sentido contrario a *u*), *Ml*$\ddot y$ − (*M* + *m*)*g y* = *u*, y la transformada de Laplace da:

$$
P(s)=\frac{Y(s)}{U(s)}=\frac{1}{Mls^2-(M+m)g},\qquad s=\pm\sqrt{\frac{(M+m)g}{Ml}}
$$

Con los valores predeterminados, *Ml* = 0.5 y (*M* + *m*)*g* = 10.79, y los polos son ±4.65 rad/s. Cuanto menor es *l*, mayores son los polos y más rápido cae el péndulo (tabla [10.5](#tab-exercise-8-pendulum-length)).

**Controlador y estructura del sistema**: control P en el paso 1, control PD *C*(*s*) = 30 + 80*s*/(*s* + 20) (*K*<sub>D</sub> = 4, *N* = 20) en el paso 2, control PID en el paso 3:

$$
C(s)=K_P+\frac{K_I}{s}+\frac{K_DNs}{s+N}=30+\frac{30}{s}+\frac{80s}{s+20}
$$

La referencia es 0, y el empuje sobre el carro entra a la entrada de la planta como la perturbación *d* (figura [10.31](#fig-diag-ex8)). La función de transferencia de la perturbación a la salida es

$$
G_{yd}(s)=\frac{P(s)}{1+C(s)P(s)}
$$

y la inclinación final bajo el empuje constante *d* = 0.5 es *G*<sub>yd</sub>(0)·0.5. Con el PD, *C*(0) = 30, así que *G*<sub>yd</sub>(0) = *P*(0)/(1 + 30*P*(0)) ≠ 0 y la inclinación permanece. Con el PID, *C*(*s*) tiene un polo en el origen, *G*<sub>yd</sub>(0) = 0, y el péndulo vuelve a la vertical.

![El diagrama de bloques del ejercicio 8](img/diag-ex8.es.webp)

<a id="fig-diag-ex8"></a>**Figura 10.31** El diagrama de bloques del ejercicio 8 (PID): el empuje *d* sobre el carro entra a la entrada de *P*(*s*).

1. Con **Control P** y *K*<sub>P</sub> = 5, los polos en lazo cerrado están en ±3.40 y el péndulo cae. Con *K*<sub>P</sub> = 15 pasan a ±2.90*j*, y el péndulo sigue oscilando. Como en la levitación magnética (sección [10.7](#107-ejercicio-7-estabilizar-una-levitación-magnética)), el amortiguamiento requiere un término derivativo. La figura [10.32](#fig-ex8-time-p) muestra la respuesta con *K*<sub>P</sub> = 15.

![Una figura del ejercicio 8](img/ex8-time-p.es.webp)

<a id="fig-ex8-time-p"></a>**Figura 10.32** Control P (*K*<sub>P</sub> = 15) del péndulo invertido, empujado con 0.5 N desde *t* = 1 s. Números: ① mayor oscilación (unos 0.24 rad), ② menor (unos 0). Con los polos sobre el eje imaginario (±2.90*j*), la oscilación de periodo de unos 2.2 s no decae.

2. Elija **Control PD** con *K*<sub>P</sub> = 30 y *K*<sub>D</sub> = 4. Los polos en lazo cerrado son −6.38 ± 8.08*j* y −7.25, y el margen de fase es de unos 35°. El empuje no hace caer el péndulo: se inclina como máximo unos 0.026 rad (unos 1.5°), pero sigue inclinado mientras lo empujan (gris en la figura [10.33](#fig-ex8-pendulum)). Con *K*<sub>D</sub> = 2 el margen de fase baja a unos 20° y la oscilación dura más. Pulse ahora **Conservar la respuesta actual**.
3. Elija **Control PID** y añada *K*<sub>I</sub> = 30. El péndulo vuelve a estar vertical después de unos 1.4 s (desviación máxima de unos 0.023 rad, azul en la figura [10.33](#fig-ex8-pendulum)). La entrada se establece en −0.5 N, lo que cancela exactamente el empuje.

![La respuesta temporal del ejercicio 8](img/ex8-pendulum.es.webp)

<a id="fig-ex8-pendulum"></a>**Figura 10.33** El péndulo invertido empujado con 0.5 N desde *t* = 1 s: PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4, conservado) en gris y PID (con *K*<sub>I</sub> = 30 añadido) en azul. Números: ① instante de la perturbación, ② el PD deja el péndulo inclinado (unos 0.026 rad), ③ el PID lo vuelve a poner vertical, ④ la entrada se establece en −0.5 N y cancela el empuje, ⑤ tiempo de recuperación tras la perturbación (unos 1.42 s).

4. Vuelva al PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4) y acorte la **Longitud del péndulo *l*** (tabla [10.5](#tab-exercise-8-pendulum-length)). Cuanto más corto es el péndulo, más a la derecha está su polo inestable (cae más rápido), y menor es el margen de fase con el mismo controlador: equilibrar un lápiz corto en la mano es más difícil que un palo largo.

| *l* [m] | Polo inestable [rad/s] | ω<sub>gc</sub> [rad/s] | Margen de fase |
|---|---|---|---|
| 0.5 (predeterminado) | 4.65 | 9.3 | unos 35° |
| 0.25 | 6.57 | 15.6 | unos 33° |
| 0.1 | 10.4 | 28.4 | unos 24° |
| 0.05 | 14.7 | 42.3 | unos 18° |
| 0.02 | 23.2 | 69.0 | unos 12° |

<a id="tab-exercise-8-pendulum-length"></a>**Tabla 10.5** Ejercicio 8: la longitud del péndulo *l* y el margen de fase del control PD (*K*<sub>P</sub> = 30, *K*<sub>D</sub> = 4)

### 10.9 Ejercicio 9: control de nivel de dos tanques de agua

Planta **Modelos físicos › Dos tanques de agua en serie** (valores predeterminados *A*<sub>1</sub> = 1 m², *A*<sub>2</sub> = 2 m², *R*<sub>1</sub> = *R*<sub>2</sub> = 1 s/m²). La entrada es el caudal de entrada *u* al tanque 1 [m³/s] y la salida el nivel *y* del tanque 2 [m]. La función de transferencia es $P(s)=R_2/((A_1R_1s+1)(A_2R_2s+1))=1/((s+1)(2s+1))$: cada constante de tiempo es la sección de un tanque por su resistencia de salida (1 s y 2 s). Las especificaciones son las predeterminadas (sobreimpulso como máximo 10 %, tiempo de establecimiento como máximo 10 s), y el tiempo de simulación es 30 s.

![La figura del modelo físico](img/model-tanks.es.webp)

<a id="fig-model-tanks"></a>**Figura 10.34** La figura del modelo físico «Dos tanques de agua en serie»: el caudal *u* entra al tanque 1 (sección *A*<sub>1</sub>), pasa por la resistencia de salida *R*<sub>1</sub> al tanque 2 (sección *A*<sub>2</sub>), y sale por *R*<sub>2</sub>. La salida es el nivel *y* = *h*<sub>2</sub> del tanque 2.

**Obtención de la función de transferencia**: el volumen de agua de un tanque cambia en el caudal de entrada menos el de salida. El caudal de salida se toma proporcional al nivel (linealizado), con la resistencia de salida *R* como inverso del factor: *h*<sub>1</sub>/*R*<sub>1</sub> fluye del tanque 1 al tanque 2, y *h*<sub>2</sub>/*R*<sub>2</sub> sale del tanque 2:

$$
A_1\frac{dh_1}{dt}=u-\frac{h_1}{R_1},\qquad A_2\frac{dh_2}{dt}=\frac{h_1}{R_1}-\frac{h_2}{R_2}
$$

La transformada de Laplace da (*A*<sub>1</sub>*R*<sub>1</sub>*s* + 1)*H*<sub>1</sub>(*s*) = *R*<sub>1</sub>*U*(*s*) y (*A*<sub>2</sub>*R*<sub>2</sub>*s* + 1)*H*<sub>2</sub>(*s*) = (*R*<sub>2</sub>/*R*<sub>1</sub>)*H*<sub>1</sub>(*s*). Eliminando *H*<sub>1</sub>:

$$
P(s)=\frac{H_2(s)}{U(s)}=\frac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}
$$

El agua del tanque 1 cae al tanque 2 desde arriba, así que el caudal de salida del tanque 1 no depende de *h*<sub>2</sub>. Por eso la planta es el producto de dos primeros órdenes (en serie), con las constantes de tiempo *T*<sub>1</sub> = *A*<sub>1</sub>*R*<sub>1</sub> y *T*<sub>2</sub> = *A*<sub>2</sub>*R*<sub>2</sub> y la ganancia estática *R*<sub>2</sub>. Con los valores predeterminados es 1/((*s* + 1)(2*s* + 1)).

**Controlador y estructura del sistema**: control P *C*(*s*) = *K*<sub>P</sub> = 2 en el paso 1, control PI desde el paso 2. Escrito para mostrar el cero −*K*<sub>I</sub>/*K*<sub>P</sub>:

$$
C(s)=K_P+\frac{K_I}{s}=\frac{K_P(s+K_I/K_P)}{s}
$$

En el paso 2, *C*(*s*) = (*s* + 0.5)/*s*, y en el paso 4, *C*(*s*) = 2(*s* + 0.25)/*s*. La estructura es la del ejercicio 1 (figura [10.35](#fig-diag-ex9)).

![El diagrama de bloques del ejercicio 9](img/diag-ex9.es.webp)

<a id="fig-diag-ex9"></a>**Figura 10.35** El diagrama de bloques del ejercicio 9: *u* es el caudal de entrada al tanque 1 e *y* el nivel del tanque 2.

1. Elija **Control P** con *K*<sub>P</sub> = 2. El nivel se detiene en 2/3: el error en estado estacionario es 1/3 = 1/(1 + *K*<sub>P</sub>*R*<sub>2</sub>). Mantener un nivel requiere un caudal de entrada constante, y con control P ese caudal requiere un error.
2. Elija **Control PI** y coloque el cero −*K*<sub>I</sub>/*K*<sub>P</sub> de la acción integral sobre el polo lento −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.5 (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). El cero cancela el polo, y el lazo pasa a ser *L*(*s*) = 1/(2*s*(*s* + 1)). Los polos en lazo cerrado son −0.5 ± 0.5*j* (ζ ≈ 0.71), el sobreimpulso es de unos 4.4 %, el tiempo de establecimiento de unos 8.4 s y el margen de fase de unos 66°, sin error en estado estacionario. Como comparación, *K*<sub>I</sub> = 0.3 es lento (tiempo de establecimiento unos 15 s) y *K*<sub>I</sub> = 1 oscila (sobreimpulso unos 31 %). Conservar la respuesta del control P antes de elegir el PI da la figura [10.36](#fig-ex9-time-p). Mostrar **Polos (×) y ceros (○) del controlador** en el **Mapa de polos y ceros** muestra la cancelación (figura [10.37](#fig-ex9-pz)).

![Una figura del ejercicio 9](img/ex9-time-p.es.webp)

<a id="fig-ex9-time-p"></a>**Figura 10.36** Control PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, azul) y control P (*K*<sub>P</sub> = 2, gris, conservado) de los tanques. Números: ① nivel 2/3 con control P (error en estado estacionario 1/3), ② nivel 1 con control PI (sin error en estado estacionario), ③ error en estado estacionario.


![Una figura del ejercicio 9](img/ex9-pz.es.webp)

<a id="fig-ex9-pz"></a>**Figura 10.37** El mapa de polos y ceros (ampliado) y la pestaña **Lista de polos** para el control PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5). Números: ① el cero −0.5 del controlador cae sobre el polo −0.5 de la planta y lo cancela (ese polo sigue entre los polos en lazo cerrado), ② polos en lazo cerrado −0.5 ± 0.5*j* (ζ ≈ 0.71), ③ el otro polo de la planta, −1, ④ el polo del controlador en 0 (el integrador).

3. Ponga la **Sección del tanque 2 *A*<sub>2</sub>** en 4 m². La constante de tiempo crece a 4 s, la cancelación deja de valer, y el sobreimpulso pasa a unos 17 % y el tiempo de establecimiento a unos 19.5 s, ambos ✗. Pulse ahora **Conservar la respuesta actual**.
4. Coloque de nuevo el cero sobre el nuevo polo lento −1/(*A*<sub>2</sub>*R*<sub>2</sub>) = −0.25 y mantenga la ganancia del lazo: *K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5. Entonces *L*(*s*) = 2(*s* + 0.25)/*s* · 1/((*s* + 1)(4*s* + 1)) = 1/(2*s*(*s* + 1)), y la respuesta vuelve a ser la del paso 2 (sobreimpulso unos 4.4 %, tiempo de establecimiento unos 8.4 s; figura [10.38](#fig-ex9-tanks)). La entrada máxima (caudal), sin embargo, crece de unos 1.32 m³/s a unos 2.15 m³/s: llenar igual de rápido un tanque mayor requiere más agua.

![La respuesta temporal del ejercicio 9](img/ex9-tanks.es.webp)

<a id="fig-ex9-tanks"></a>**Figura 10.38** Control PI de los tanques con *A*<sub>2</sub> = 4 m²: el primer PI (*K*<sub>P</sub> = 1, *K*<sub>I</sub> = 0.5, conservado) en gris y el PI rediseñado (*K*<sub>P</sub> = 2, *K*<sub>I</sub> = 0.5) en azul. Números: ① sobreimpulso del primer PI (unos 17 %), ② respuesta del PI rediseñado, ③ sobreimpulso (unos 4.4 %).

5. En resumen: los parámetros físicos fijan las constantes de tiempo, y cancelar un polo con el cero solo es posible si se conoce esa constante de tiempo. Cuando los parámetros cambian, la cancelación deja de valer: rediseñe, o elija un diseño que tolere el cambio (con mayores márgenes).

## 11. Lo esencial de la ingeniería de control y el simulador

Este capítulo resume, con figuras y fórmulas, el control clásico que hay detrás de las gráficas y los indicadores del simulador. Cada sección termina con dónde puede comprobarse en el simulador, y la sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) tiene ejemplos resueltos a mano y comprobados después en él.

### 11.1 Funciones de transferencia, polos y estabilidad

El lazo cerrado es estable cuando todas las raíces de la ecuación característica $1+L(s)=0$ (los polos en lazo cerrado) están en el semiplano izquierdo. Un polo $p=\sigma+j\omega$ añade a la respuesta términos $e^{\sigma t}(\cos\omega t,\ \sin\omega t)$: cuanto más negativo es σ, más rápido decae; cuanto mayor es ω, más rápido oscila (figura [11.1](#fig-poles)).

![Dónde están los polos y las respuestas](fig/poles.es.svg)

<a id="fig-poles"></a>**Figura 11.1** Ubicaciones de los polos (izquierda) y la forma de la respuesta al impulso de cada uno (derecha). Los polos del semiplano izquierdo decaen, los del eje imaginario oscilan sin fin y los del semiplano derecho crecen.

| Ubicación del polo | Término de la respuesta | Comportamiento |
|---|---|---|
| sobre el eje real negativo, *s* = −*a* | $e^{-at}$ | decae sin oscilar; constante de tiempo 1/*a* |
| complejo en el semiplano izquierdo, $-\sigma\pm j\omega$ | $e^{-\sigma t}\sin\omega t$ | oscilación amortiguada |
| sobre el eje imaginario, $\pm j\omega$ | $\sin\omega t$ | oscilación sostenida (límite de estabilidad) |
| en el origen, *s* = 0 | 1 (un escalón) | queda una constante (integración) |
| en el semiplano derecho | $e^{at}$, etc. (*a* > 0) | crece (inestable) |

<a id="tab-places-poles-responses"></a>**Tabla 11.1** Ubicaciones de los polos y respuestas

La respuesta al escalón unitario de un sistema de primer orden $K/(Ts+1)$ es $y(t)=K(1-e^{-t/T})$: alcanza el 63.2 % de su valor final en *t* = *T* y el 98.2 % en *t* = 4*T*. La constante de tiempo *T* es el inverso del tamaño del polo −1/*T*.

- **En el simulador**: el mapa de polos y ceros (sección [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces)), la tabla de polos y ceros (5.4), la pestaña **Modos** de la respuesta temporal (un término por polo), el criterio de Routh–Hurwitz (5.5) y el ejercicio de autoevaluación **Polos y respuestas al escalón**. Arrastre un polo de la planta en el mapa de polos y ceros para ver cambiar la respuesta al instante (sección [4.6](#46-arrastrar-polos-y-ceros)).

### 11.2 Indicadores del transitorio y sistemas de segundo orden

Para la respuesta al escalón unitario del lazo cerrado $G(s)=\omega_n^2/(s^2+2\zeta\omega_n s+\omega_n^2)$ con 0 < ζ < 1,

$$
M_p=100\,e^{-\pi\zeta/\sqrt{1-\zeta^2}}\ [\%],\qquad t_p=\frac{\pi}{\omega_n\sqrt{1-\zeta^2}},\qquad t_s\approx\frac{4}{\zeta\omega_n}\ (\pm2\,\%)
$$

(*M*<sub>p</sub>: sobreimpulso, *t*<sub>p</sub>: tiempo de pico, *t*<sub>s</sub>: tiempo de establecimiento). Los polos son $-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}$: ζ fija su dirección (con θ el ángulo entre el eje real negativo y la recta del origen al polo, ζ = cos θ) y ω<sub>n</sub> su distancia al origen. Cuanto menor es ζ, más oscilatoria es la respuesta (figura [11.2](#fig-zeta)).

![Factor de amortiguamiento y respuesta al escalón](fig/zeta.es.svg)

<a id="fig-zeta"></a>**Figura 11.2** Respuestas al escalón de sistemas de segundo orden (ω<sub>n</sub> = 1). Cuanto menor es ζ, mayor es el sobreimpulso y más dura la oscilación; para ζ ≥ 1 no hay sobreimpulso.

En la respuesta en frecuencia aparece una resonancia para ζ < 1/√2, con el pico de resonancia $M_r=1/(2\zeta\sqrt{1-\zeta^2})$ en $\omega_r=\omega_n\sqrt{1-2\zeta^2}$. Para el lazo de segundo orden $\omega_n^2/(s(s+2\zeta\omega_n))$, ζ se relaciona con el sobreimpulso, el margen de fase y el pico de resonancia como en la tabla [11.2](#tab-damping-ratio-second-order). Como regla práctica, el margen de fase en grados es aproximadamente 100ζ.

| ζ | Sobreimpulso *M*<sub>p</sub> | Margen de fase PM | Pico de resonancia *M*<sub>r</sub> |
|---|---|---|---|
| 0.2 | 52.7 % | 22.6° | 8.14 dB |
| 0.3 | 37.2 % | 33.3° | 4.85 dB |
| 0.4 | 25.4 % | 43.1° | 2.70 dB |
| 0.5 | 16.3 % | 51.8° | 1.25 dB |
| 0.6 | 9.5 % | 59.2° | 0.35 dB |
| 0.7 | 4.6 % | 65.2° | — |
| 1.0 | 0 % | 76.3° | — |

<a id="tab-damping-ratio-second-order"></a>**Tabla 11.2** Factor de amortiguamiento del lazo de segundo orden con el sobreimpulso, el margen de fase y el pico de resonancia (sin pico de resonancia para ζ ≥ 1/√2)

Un sistema de orden superior se aproxima con estas fórmulas cuando domina un par complejo más cercano al eje imaginario (los polos dominantes).

- **En el simulador**: la pestaña **Aproximación de segundo orden** de la respuesta temporal (con si la aproximación es válida), la pestaña **Frecuencia y tiempo** del diagrama de Bode (figura [5.10](#fig-bode-freqtime)) y el ejercicio de autoevaluación **Respuesta transitoria de un sistema de segundo orden**. Mover ζ de la planta **Segundo orden** reproduce la figura [11.2](#fig-zeta).

### 11.3 Error en estado estacionario

Cuando el lazo abierto *L*(*s*) tiene *q* polos en el origen, el sistema es de tipo *q*. Aplicando el teorema del valor final $e(\infty)=\lim_{s\to0}sE(s)$ al error $E(s)=R(s)/(1+L(s))$, las constantes de error

$$
K_p=\lim_{s\to0}L(s),\qquad K_v=\lim_{s\to0}sL(s),\qquad K_a=\lim_{s\to0}s^2L(s)
$$

dan los errores en estado estacionario para entradas unitarias de la tabla [11.3](#tab-system-type-steady-state) (cuando el lazo cerrado es estable).

| Tipo | Escalón | Rampa | Parábola |
|---|---|---|---|
| 0 | 1/(1+*K*<sub>p</sub>) | ∞ | ∞ |
| 1 | 0 | 1/*K*<sub>v</sub> | ∞ |
| 2 | 0 | 0 | 1/*K*<sub>a</sub> |

<a id="tab-system-type-steady-state"></a>**Tabla 11.3** Tipo del sistema y error en estado estacionario

![Error en estado estacionario ante una rampa](fig/ramp.es.svg)

<a id="fig-ramp"></a>**Figura 11.3** Respuesta a una rampa del lazo de tipo 1 *L*(*s*) = 2/(*s*(*s*+1)). La salida sigue con la misma pendiente que la referencia, pero queda un retraso constante 1/*K*<sub>v</sub> = 0.5.

- **En el simulador**: el panel **Error en estado estacionario** (sección [5.6](#56-error-en-estado-estacionario), figura [5.7](#fig-sse)) y el ejercicio de autoevaluación **Error en estado estacionario**. Poner *K*<sub>I</sub> en 0 muestra cómo el integrador del control PI sube el tipo en uno. Una referencia **Rampa (velocidad constante)** reproduce la figura [11.3](#fig-ramp).

### 11.4 Respuesta en frecuencia y diagrama de Bode

Una senoide $\sin\omega t$ a la entrada de un sistema estable da en régimen permanente la salida $\lvert G(j\omega)\rvert\sin(\omega t+\angle G(j\omega))$. El diagrama de Bode traza la ganancia $20\log_{10}\lvert G(j\omega)\rvert$ [dB] y la fase ∠*G*(*j*ω) frente a una frecuencia logarítmica.

Para un producto de funciones de transferencia, las ganancias [dB] y las fases se suman, así que el diagrama se traza sumando las rectas de los factores. Un polo de primer orden $1/(Ts+1)$ cambia la pendiente de la ganancia en −20 dB/déc más allá de su frecuencia de corte 1/*T*, y la fase de 0° a −90° entre 0.1/*T* y 10/*T* (figura [11.4](#fig-first-order)). Un cero de primer orden hace lo contrario; un integrador 1/*s* da −20 dB/déc y −90°; un retardo $e^{-Ls}$ da 0 dB y la fase −ω*L*.

![Diagrama de Bode de un primer orden con sus asíntotas](fig/first-order.es.svg)

<a id="fig-first-order"></a>**Figura 11.4** Diagrama de Bode del primer orden 1/(*Ts*+1) con sus asíntotas. En el corte ω = 1/*T* la ganancia real es −3 dB (la mayor distancia a la asíntota) y la fase −45°.

| Factor | Asíntota de la ganancia | Fase |
|---|---|---|
| *K* | 20 log<sub>10</sub>\|*K*\| dB (plana) | 0° (−180° para *K* < 0) |
| 1/*s* | −20 dB/déc, 0 dB en ω = 1 | −90° |
| 1/(*Ts*+1) | 0 dB por debajo de 1/*T*, luego −20 dB/déc | 0° → −90° |
| *Ts*+1 | 0 dB por debajo de 1/*T*, luego +20 dB/déc | 0° → +90° |
| segundo orden (ω<sub>n</sub>, ζ) | 0 dB por debajo de ω<sub>n</sub>, luego −40 dB/déc | 0° → −180° |
| $e^{-Ls}$ | 0 dB | −ω*L* (retrasa sin límite) |

<a id="tab-bode-plots-factors"></a>**Tabla 11.4** Diagramas de Bode de los factores

- **En el simulador**: **Asíntotas de L**, **Factores de las asíntotas** y la pestaña **Frecuencias de corte** del diagrama de Bode (sección [5.7](#57-diagrama-de-bode), figura [5.8](#fig-bode-asym)). La pestaña **Entrada senoidal** muestra que la razón de amplitudes y el desfase en régimen permanente son iguales a *G*(*j*ω) (figura [5.9](#fig-bode-sine)).

### 11.5 Márgenes de estabilidad y sensibilidad

En la frecuencia de cruce de fase ω<sub>pc</sub> (∠*L* = −180°) y en la frecuencia de cruce de ganancia ω<sub>gc</sub> (\|*L*\| = 1) [1],

$$
\mathrm{GM}=-20\log_{10}\lvert L(j\omega_{pc})\rvert\ [\mathrm{dB}],\qquad \mathrm{PM}=180^\circ+\angle L(j\omega_{gc})
$$

El margen de ganancia dice cuántas veces puede crecer la ganancia antes de que el lazo se vuelva inestable, el margen de fase cuántos grados puede retrasarse la fase (figuras [11.5](#fig-bode-margins) y [11.6](#fig-nyquist-margins)).

![Márgenes de estabilidad en el diagrama de Bode](fig/bode-margins.es.svg)

<a id="fig-bode-margins"></a>**Figura 11.5** Márgenes de ganancia y de fase en el diagrama de Bode (*L*(*s*) = 1/(*s*(*s*+1)(0.5*s*+1))). En ω<sub>pc</sub> = √2, donde la fase es −180°, la ganancia es −9.5 dB, así que GM = 9.5 dB (tres veces la ganancia alcanza el límite de estabilidad); en ω<sub>gc</sub> = 0.75, donde la ganancia es 0 dB, la fase es −147.4°, así que PM = 32.6°.

![Márgenes de estabilidad en el diagrama de Nyquist](fig/nyquist-margins.es.svg)

<a id="fig-nyquist-margins"></a>**Figura 11.6** El diagrama de Nyquist del mismo *L* que la figura [11.5](#fig-bode-margins). El cruce con el eje real negativo en −1/3 da GM = 3 (9.5 dB), y el ángulo donde la curva corta el círculo unidad da PM = 32.6°. El círculo morado alrededor de −1 tiene radio 1/*M*<sub>s</sub>; la curva lo toca.

El pico de sensibilidad $M_s=\max_\omega\lvert S(j\omega)\rvert$ es el inverso de la distancia mínima 1/*M*<sub>s</sub> del diagrama de Nyquist a −1, y $\mathrm{GM}\ge M_s/(M_s-1)$, $\mathrm{PM}\ge2\arcsin(1/(2M_s))$. *M*<sub>s</sub> = 2 da GM ≥ 6 dB y PM ≥ 29°. La sensibilidad y la sensibilidad complementaria cumplen $S+T=1$; la base del diseño es un \|*S*\| pequeño a bajas frecuencias (rechazar perturbaciones, seguir la referencia) y un \|*T*\| pequeño a altas frecuencias (reducir el efecto del ruido).

- **En el simulador**: la pestaña **Márgenes de estabilidad** del diagrama de Bode, el círculo 1/Ms del diagrama de Nyquist y las especificaciones de diseño (sección [7.1](#71-especificaciones-de-diseño)). La pestaña **Frecuencia y tiempo** muestra cómo se relaciona el margen de fase con el sobreimpulso (figura [5.10](#fig-bode-freqtime)).

### 11.6 El criterio de estabilidad de Nyquist

Con *P* el número de polos de *L*(*s*) en el semiplano derecho y *N* el número de rodeos de −1 en sentido horario por *L*(*j*ω) cuando ω va de −∞ a ∞, el número de polos en lazo cerrado en el semiplano derecho es

$$
Z=N+P
$$

El lazo cerrado es estable cuando *Z* = 0, es decir, cuando *L*(*j*ω) rodea −1 en sentido antihorario tantas veces como polos inestables tiene el lazo abierto. Cuando el lazo abierto es estable (*P* = 0), la condición es que *L*(*j*ω) no rodee −1 (criterio de Nyquist simplificado).

Ejemplo: *L*(*s*) = *K*/(*s* − 1) (*P* = 1). *L*(*j*ω) traza un círculo desde −*K* en ω = 0 hasta 0 cuando ω → ±∞. Para *K* > 1 rodea −1 una vez en sentido antihorario (*N* = −1), así que *Z* = 0 y el lazo es estable; para *K* < 1 no lo rodea (*N* = 0), así que *Z* = 1 y el lazo es inestable. Esto concuerda con la sección [10.4](#104-ejercicio-4-estabilizar-una-planta-inestable) (estable para *K*<sub>P</sub> > 1).

- **En el simulador**: las pestañas **Criterio de estabilidad de Nyquist** e **Imagen del contorno** del diagrama de Nyquist (sección [5.8](#58-diagrama-de-nyquist), figuras [5.12](#fig-nyq-crit) y [5.13](#fig-nyq-map)) y el ejercicio de autoevaluación **Criterio de estabilidad de Nyquist**.

### 11.7 El lugar de las raíces

El camino de las raíces de $1+kL(s)=0$ cuando *k* va de 0 a ∞ tiene estas propiedades:

- la condición de ángulo $\angle L(s)=(2q+1)\cdot180^\circ$ y la condición de módulo $k=1/\lvert L(s)\rvert$;
- *n* ramas parten de los polos en lazo abierto, *m* terminan en los ceros y *n* − *m* van al infinito siguiendo asíntotas con ángulos $(2q+1)\cdot180^\circ/(n-m)$ desde el centro $(\sum p_i-\sum z_i)/(n-m)$;
- sobre el eje real, el lugar está donde el número de polos y ceros reales a la derecha es impar; los puntos de ruptura y de llegada son las raíces de $dk/ds=0$ que están sobre el lugar;
- los cruces con el eje imaginario ocurren para el *k* que anula una fila de la tabla de Routh, en las raíces de la ecuación auxiliar correspondiente (ejemplo 1 de la sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador)).

Ejemplo: *L*(*s*) = 1/(*s*+1)<sup>3</sup> (*n* = 3, *m* = 0). Las asíntotas están a 60°, 180° y −60° desde el centro (−3)/3 = −1, y el lugar cruza el eje imaginario en *k* = 8, *s* = ±*j*√3 (la figura [5.15](#fig-pz-rules) muestra *k* = 4 porque *K*<sub>P</sub> = 2).

- **En el simulador**: **Reglas de construcción del lugar de las raíces** y la pestaña **Reglas del lugar** del mapa de polos y ceros (sección [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces)), el ejercicio de autoevaluación **Reglas de construcción del lugar de las raíces**, y **Compensador de adelanto (lugar de las raíces)** (sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso)).

### 11.8 Sistemas de fase mínima y la relación ganancia-fase de Bode

Un sistema cuyos ceros y polos están todos en el semiplano izquierdo cerrado, sin retardo y con ganancia estática positiva, es **de fase mínima**. Entre los sistemas con la misma ganancia tiene el menor retraso de fase, y su fase queda fijada por su ganancia (relación ganancia-fase de Bode): [11]

$$
\angle G(j\omega_0)=\frac{1}{\pi}\int_{-\infty}^{\infty}\frac{d\ln\lvert G\rvert}{du}\,\ln\coth\frac{\lvert u\rvert}{2}\,du,\qquad u=\ln\frac{\omega}{\omega_0}
$$

Donde la ganancia cae con una pendiente de *n*·20 dB/déc en una banda amplia, la fase es de unos *n*·90° (figura [11.7](#fig-gain-phase)). Por eso un lazo cuya ganancia cae a −20 dB/déc cerca de ω<sub>gc</sub> tiene un margen de fase grande, y uno que cae a −40 dB/déc tiene poco.

![La pendiente de la ganancia y la fase](fig/gain-phase.es.svg)

<a id="fig-gain-phase"></a>**Figura 11.7** Ganancia y fase del sistema de fase mínima (*s*+1)/(*s*(10*s*+1)(0.1*s*+1)). Mientras la pendiente de la ganancia pasa por −20 → −40 → −20 → −40 dB/déc, la fase se mueve entre −90° y −180°. La línea discontinua es 90° × pendiente/(20 dB/déc); cuanto más ancha es una banda de pendiente constante, más se acerca a la fase.

Un cero del semiplano derecho en *s* = *a* añade un retraso de 2·arctan(ω/*a*) (hasta 180°) sin cambiar la ganancia, y un retardo *L* un retraso de ω*L*. Ambos reducen el margen de fase cuanto más rápido se hace el lazo (cuanto mayor es ω<sub>gc</sub>), lo que limita la rapidez alcanzable (sección [10.5](#105-ejercicio-5-una-planta-de-fase-no-mínima-y-el-límite-de-rapidez)).

- **En el simulador**: la pestaña **Ganancia y fase** del diagrama de Bode (sección [5.7](#57-diagrama-de-bode), figura [5.11](#fig-bode-gainphase)) y el modelo físico **Fase no mínima (respuesta inversa)**.

### 11.9 Ejemplos resueltos a mano y comprobados en el simulador

Problemas de libro de texto resueltos a mano, con los pasos del cálculo y cómo comprobar la respuesta en el simulador.

#### Ejemplo 1: el criterio de Routh–Hurwitz

*P*(*s*) = 1/(*s*+1)<sup>3</sup>, *C*(*s*) = *K* (control P). La ecuación característica es $(s+1)^3+K=s^3+3s^2+3s+(1+K)=0$, con la tabla de Routh de la tabla [11.5](#tab-routh-table-example-1).

| Fila | Primera columna | Segunda columna |
|---|---|---|
| *s*<sup>3</sup> | 1 | 3 |
| *s*<sup>2</sup> | 3 | 1 + *K* |
| *s*<sup>1</sup> | (3·3 − 1·(1+*K*))/3 = (8 − *K*)/3 | 0 |
| *s*<sup>0</sup> | 1 + *K* | |

<a id="tab-routh-table-example-1"></a>**Tabla 11.5** La tabla de Routh del ejemplo 1

La primera columna es toda positiva para −1 < *K* < 8, el rango estable. En *K* = 8 la fila *s*<sup>1</sup> se anula, y la ecuación auxiliar $3s^2+9=0$ da los polos sobre el eje imaginario, $s=\pm j\sqrt3$.

Comprobación: elija la planta **Tercer orden (constantes de tiempo iguales)** (*K* = 1, *T* = 1) y **Control P**, y muestre el panel **Criterio de Routh–Hurwitz**. Con *K*<sub>P</sub> = 2 la primera columna es 1, 3, 2, 3 (figura [5.6](#fig-routh)), y se muestra el rango del factor de ganancia 0 < *k* < 4, es decir *K*<sub>P</sub> < 8. Con *K*<sub>P</sub> = 8 la respuesta temporal oscila sin fin con periodo 2π/√3 ≈ 3.63 s.

#### Ejemplo 2: error en estado estacionario

*L*(*s*) = 2/(*s*(*s*+1)) tiene un polo en el origen, así que es de tipo 1, con $K_v=\lim_{s\to0}s\cdot2/(s(s+1))=2$. Las raíces de la ecuación característica en lazo cerrado *s*<sup>2</sup> + *s* + 2 = 0 están en el semiplano izquierdo, así que el lazo es estable: el error en estado estacionario es 0 para un escalón unitario y 1/*K*<sub>v</sub> = 0.5 para una rampa unitaria.

Comprobación: elija la planta **Integrador + primer orden** (*K* = 1, *T* = 1) y **Control P** (*K*<sub>P</sub> = 2), y muestre el panel **Error en estado estacionario** (figura [5.7](#fig-sse)). Con una referencia **Rampa (velocidad constante)**, el error de la respuesta temporal también tiende a 0.5 (figura [11.3](#fig-ramp)).

#### Ejemplo 3: margen de fase y la respuesta de segundo orden

*L*(*s*) = 1/(*s*(*s*+1)). El cruce de ganancia cumple \|*L*(*j*ω)\| = 1, es decir $\omega^2(\omega^2+1)=1$, así que $\omega^2=(\sqrt5-1)/2$ y ω<sub>gc</sub> = 0.786 rad/s. La fase es $\angle L=-90^\circ-\arctan\omega$, así que

$$
\mathrm{PM}=180^\circ-90^\circ-\arctan0.786=51.8^\circ
$$

El lazo cerrado $1/(s^2+s+1)$ tiene ω<sub>n</sub> = 1 y ζ = 0.5, así que *M*<sub>p</sub> = 16.3 %, *t*<sub>p</sub> = π/√0.75 = 3.63 s y *t*<sub>s</sub> ≈ 4/(0.5·1) = 8 s (la fila ζ = 0.5 de la tabla [11.2](#tab-damping-ratio-second-order)).

Comprobación: elija la planta **Integrador + primer orden** (*K* = 1, *T* = 1) y **Control P** (*K*<sub>P</sub> = 1); la pestaña **Márgenes de estabilidad** del diagrama de Bode muestra el margen de fase de 51.8° en ω<sub>gc</sub> = 0.786 rad/s, y la pestaña **Frecuencia y tiempo** el sobreimpulso y el tiempo de establecimiento (figura [5.10](#fig-bode-freqtime)).

#### Ejemplo 4: asíntotas del diagrama de Bode y el margen de fase

*L*(*s*) = 10/((*s*+1)(0.1*s*+1)). La ganancia a bajas frecuencias es 20 log<sub>10</sub>10 = 20 dB, y cae a −20 dB/déc desde el corte en 1 rad/s y a −40 dB/déc desde el corte en 10 rad/s. La asíntota da 20 − 20 = 0 dB en ω = 10, pero la ganancia real es

$$
\lvert L(j10)\rvert=\frac{10}{\sqrt{1+100}\sqrt{1+1}}=0.704\ (-3.05\ \mathrm{dB})
$$

lo que muestra la diferencia en un corte. El cruce de ganancia exacto, de $(1+\omega^2)(1+0.01\omega^2)=100$, es ω<sub>gc</sub> = 7.82 rad/s, donde la fase es $-\arctan7.82-\arctan0.782=-120.7^\circ$, así que PM = 59.3°. El sistema es de segundo orden, así que la fase nunca llega a −180° y el margen de ganancia es infinito.

Comprobación: elija la planta **Introducir función de transferencia** con numerador `10`, denominador `(s+1)(0.1s+1)` y retardo 0, y **Control P** (*K*<sub>P</sub> = 1); elija **Asíntotas de L** y **Factores de las asíntotas** en el diagrama de Bode (figura [5.8](#fig-bode-asym)). La pestaña **Márgenes de estabilidad** muestra el margen de fase de 59.3°.

#### Errores frecuentes

| Error | En realidad |
|---|---|
| Juzgar la estabilidad por los polos del lazo abierto *L* | La estabilidad la fijan los polos en lazo cerrado (raíces de 1 + *L* = 0); la realimentación puede estabilizar una planta inestable (sección [10.4](#104-ejercicio-4-estabilizar-una-planta-inestable)) |
| Esperar que una ganancia mayor haga siempre el lazo más rápido y preciso | El margen de fase baja, la respuesta oscila y al final el lazo se vuelve inestable (secciones [10.1](#101-ejercicio-1-control-pid-de-una-planta-de-tercer-orden), [11.5](#115-márgenes-de-estabilidad-y-sensibilidad)) |
| Usar las fórmulas del error en estado estacionario para un lazo inestable | El teorema del valor final solo vale cuando el lazo cerrado es estable |
| Aplicar las fórmulas de segundo orden a cualquier sistema de orden superior | Solo lo aproximan cuando dominan los polos dominantes y no hay un cero cerca (figura [5.3](#fig-time-so2)) |
| Leer el margen de fase lejos del cruce de ganancia | PM es la fase en la frecuencia donde \|*L*\| = 1 (0 dB) |
| Buscar un retardo en la ganancia del diagrama de Bode | Un retardo no cambia la ganancia; solo retrasa la fase (tabla [11.4](#tab-bode-plots-factors)) |

<a id="tab-common-mistakes"></a>**Tabla 11.6** Errores frecuentes

## 12. Usar el simulador en clase

### 12.1 En las clases teóricas

- Las gráficas cambian al mover un deslizador, así que puede mostrarse ante los estudiantes la relación entre un parámetro y la respuesta. En un proyector, muestre solo las gráficas necesarias, en grande, con **Visualización › Disposición**.
- **Conservar la respuesta actual** guarda la respuesta anterior, para explicar el efecto de un cambio.
- El simulador muestra las mismas magnitudes que la teoría (capítulo [11](#11-lo-esencial-de-la-ingeniería-de-control-y-el-simulador)) —margen de fase, constantes de error, tabla de Routh, *Z* = *N* + *P*—, así que los cálculos en la pizarra pueden comprobarse en el momento.

### 12.2 Poner ejercicios y tareas

- Guarde los ajustes con un enunciado y una nota como **escenario** y repártalo como enlace o archivo (sección [9.2](#92-repartir-en-clase)).
- Los **Ejercicios de autoevaluación** y el **Ejercicio de estimación** dan a todos el mismo problema por clase y número; los estudiantes estudian con **Comprobar** y **Mostrar los pasos**.
- Las **Tareas de diseño** difieren según el número en planta y especificaciones, así que asignar un número a cada estudiante da a cada uno una tarea propia. El simulador la califica, y los estudiantes pueden guardar su resultado como escenario para entregarlo.

### 12.3 Un plan de curso

La tabla [12.1](#tab-course-plan) sugiere funciones para cada semana de un curso de control clásico.

| Semana | Tema | Funciones |
|---|---|---|
| 1 | La idea de la realimentación | Diagrama de bloques, respuesta temporal, comparación con la planta sola |
| 2 | Funciones de transferencia y diagramas de bloques | Introducción de funciones de transferencia, funciones de transferencia del lazo, modelos físicos, ejercicios sobre la función de transferencia de un modelo físico y la reducción de diagramas de bloques |
| 3 | Respuestas de primer y segundo orden | Primer y segundo orden, aproximación de segundo orden, modelos físicos, ejercicio de estimación (respuesta al escalón) |
| 4 | Polos y respuesta | Mapa de polos y ceros, modos, arrastre de polos, ejercicios sobre polos y respuestas al escalón y sobre fracciones parciales |
| 5 | Criterios de estabilidad | Routh–Hurwitz, ejercicio de la tabla de Routh, plantas inestables (ejercicio 4; levitación magnética y péndulo invertido, ejercicios 7 y 8) |
| 6 | Error en estado estacionario | Panel de error en estado estacionario, clases de referencia, ejercicio de error en estado estacionario, una planta de tipo 1 (motor de corriente continua, ejercicio 6) |
| 7 | Respuesta en frecuencia | Diagrama de Bode, entrada senoidal, asíntotas, ejercicios sobre la respuesta senoidal y las asíntotas, ejercicio de estimación (diagrama de Bode) |
| 8 | Criterio de Nyquist | Diagrama de Nyquist, imagen del contorno, ejercicio de Nyquist |
| 9 | Márgenes de estabilidad | Márgenes de estabilidad, carta de Nichols, frecuencia y tiempo, ejercicio de márgenes |
| 10 | Lugar de las raíces | Lugar de las raíces, reglas de construcción, lugar de las raíces paramétrico, ejercicios sobre las reglas de construcción y la ganancia sobre el lugar |
| 11 | Control PID | PID, sintonía automática, barrido (ejercicios 1 y 2), cancelación polo-cero (tanques de agua, ejercicio 9), tareas de diseño «Rechazo de perturbaciones» y «Estabilización de una planta inestable» |
| 12 | Diseño de compensadores | Diseño de compensadores de adelanto y de atraso (respuesta en frecuencia y lugar de las raíces), tarea de diseño «Compensador de adelanto y atraso» |
| 13 | Control de dos grados de libertad y prealimentación | PID de dos grados de libertad (ejercicio 3), prealimentación y cascada, tarea de diseño «Control de dos grados de libertad» |
| 14 | Límites del control | Retardo, fase no mínima, ganancia y fase (ejercicio 5), saturación y antiwindup, tarea de diseño «Saturación y antiwindup» |
| 15 | Ejercicio final de diseño | Tareas de diseño, especificaciones de diseño |

<a id="tab-course-plan"></a>**Tabla 12.1** Un plan de curso

## 13. Idioma, teléfonos, teclado y datos

- **Idioma**: elija japonés, inglés, chino, coreano, tailandés, francés, alemán, español, portugués o ruso arriba a la derecha; la elección se recuerda.
- **Pantallas estrechas**: los paneles se colocan en una columna y los menús pierden sus iconos. En los teléfonos, la barra inferior alterna entre **Ajustes** y **Gráficas**.
- **Teclado**: todos los menús, asas y botones funcionan con el teclado. En un menú, <span class="kbd">↑</span> <span class="kbd">↓</span> mueven y <span class="kbd">Intro</span> elige; <span class="kbd">Esc</span> cierra un menú o el manual.
- **Datos**: el cálculo se hace en el navegador, y el simulador no envía ajustes ni resultados a ningún sitio. Los escenarios guardados, la disposición y el idioma se conservan solo en este navegador. Al abrirse la página, el navegador carga fuentes de Google Fonts y MathJax (para las fórmulas) de jsDelivr; como con cualquier página web, esos servicios y el servidor de la página ven la dirección IP y el tipo de navegador, pero no los ajustes. Un enlace hecho con **Copiar enlace** pone los ajustes después de `#` en la dirección, una parte que el navegador no envía al servidor.

## 14. Precisión numérica

Los resultados vienen de un cálculo numérico y llevan pequeños errores. Comparados con soluciones exactas o con valores calculados con mucha más precisión por otros medios, los errores quedan dentro de estos límites.

- **Respuesta temporal** (espacio de estados, discretizado exactamente con la exponencial de matrices [15]): un lazo lineal (sin retardo, saturación ni ruido; referencia escalón, rampa, parábola o senoidal) se resuelve exactamente, solo con errores de redondeo, y su sobreimpulso, tiempo de subida y tiempo de establecimiento se hallan exactamente entre los puntos registrados. Otros lazos: alrededor del 0.3 % del tamaño de la respuesta (sobreimpulso dentro de 0.1 puntos porcentuales, tiempos de subida y de establecimiento dentro del 0.5 %), con un paso de tiempo menor en proporción a ζ para los lazos poco amortiguados.
- **Diagramas de Bode y de Nyquist**: calculados directamente a partir de la función de transferencia (retardo exacto). Los márgenes de fase y de ganancia y el ancho de banda se hallan exactamente entre los puntos de frecuencia (solo errores de redondeo), Ms con un error relativo menor que 10<sup>−6</sup>. Los resultados coinciden con python-control.
- **Polos y ceros** (el método de Durand–Kerner [16]): dentro de 10<sup>−9</sup> cuando son distintos. Un polo de multiplicidad *k* solo puede hallarse con unas pocas veces 10<sup>−16/*k*</sup> (2×10<sup>−5</sup> para un polo triple), un límite del propio problema, no del método.
- **Retardo**: las respuestas temporal y en frecuencia usan el retardo exacto. Los polos y el lugar de las raíces usan la aproximación de Padé de tercer orden [34]; para *L*/*T* ≤ 3 los polos principales quedan dentro de unos 10<sup>−3</sup>.
- **Análisis del lazo**: el rango estable de *k* (Routh–Hurwitz y lugar de las raíces), los errores en estado estacionario, los rodeos de Nyquist, las asíntotas y las reglas de construcción del lugar de las raíces coinciden con los valores exactos dentro de 10<sup>−9</sup> (con un retardo, el rango estable de *k* usa la aproximación de Padé). Los picos de Mt y de \|*G*<sub>yd</sub>\| quedan dentro de 10<sup>−5</sup> y el ancho de banda dentro de 2×10<sup>−4</sup> (relativo).

Nota: la respuesta se registra en 4000 puntos a lo largo del tiempo de simulación, así que se pierden cambios mucho más rápidos que (tiempo de simulación)/4000; acorte entonces el tiempo de simulación. La *u* trazada también se toma en esos puntos, así que un pico muy breve (como el golpe derivativo, que se desvanece en unos 1/*N*) puede verse más bajo de lo que es.

El método y todos los resultados están en [ACCURACY.md](https://github.com/m-koga/sigmaomega/blob/main/ACCURACY.md) en GitHub.

## 15. Velocidad

Todo el cálculo se hace en el navegador con cada cambio. Medido en Chrome en un ordenador corriente, y con el procesador ralentizado 4 veces (más o menos un smartphone):

- **Abrir la página**: tras la descarga (unos 1.4 MB, más 0.7 MB para las fórmulas la primera vez), las gráficas aparecen en unos 0.33 s (1.3 s ralentizado), y las fórmulas un poco después.
- **Cambiar un valor**: rehacer todo el cálculo y el dibujo lleva 4–23 ms con las gráficas mostradas al principio, 31–60 ms con todas las gráficas (0.16–0.28 s ralentizado): se percibe inmediato.
- **Arrastrar un deslizador**: las gráficas siguen unas 20–30 veces por segundo (5–7 ralentizado), cada vez con resultados completos.
- **Barrido de un parámetro**: un cambio calcula los 8 valores, en 0.06–0.22 s (hasta unos 1 s ralentizado).
- **Cambiar el idioma**: reescribe todos los textos de la página, en unos 0.15 s (0.7 s ralentizado).

El trabajo de un cambio tiene límites superiores (como mucho 400 000 pasos de tiempo, 2400 frecuencias y 8 valores de barrido), así que la página nunca se detiene mucho. En un dispositivo lento, oculte las gráficas que no use (el mapa de polos y ceros con el lugar de las raíces es la más pesada) y desactive el barrido mientras mueve deslizadores.

El método y todos los resultados están en [PERFORMANCE.md](https://github.com/m-koga/sigmaomega/blob/main/PERFORMANCE.md) en GitHub.

## 16. Solución de problemas

**No hay indicadores y las curvas se salen de la gráfica**  
El lazo cerrado es inestable y la respuesta diverge. Baje la ganancia, o revise el mapa de polos y ceros y el rango estable de *k*.

**Solo se ve parte de una curva**  
Puede que la gráfica esté ampliada: pulse **Ajustar** o haga doble clic en ella. En el diagrama de Bode, compruebe también si el rango de frecuencias se fijó a mano (**auto** lo restablece).

**No se acepta una función de transferencia**  
Lea el mensaje bajo el cuadro. Una planta debe ser estrictamente propia y un controlador propio. Escriba una derivada ideal *K*<sub>D</sub>*s* con un filtro, como *K*<sub>D</sub>*s*/(τ*s*+1).

**No se muestra el tiempo de establecimiento**  
La respuesta no ha entrado en la banda de ±2 % dentro del tiempo de simulación. Alárguelo en la pestaña **Tiempo de simulación** bajo la respuesta temporal.

**El panel de error en estado estacionario y la simulación no coinciden**  
Puede que la simulación sea demasiado corta para alcanzar el régimen permanente. El panel tampoco tiene en cuenta la perturbación, el ruido ni la saturación.

**Con un retardo, los polos y el lugar de las raíces difieren un poco**  
Usan la aproximación de Padé de tercer orden del retardo; las respuestas temporal y en frecuencia son exactas (capítulo [14](#14-precisión-numérica)).

**No se muestran las fórmulas**  
MathJax, que muestra las fórmulas, no pudo cargarse desde internet. Compruebe la conexión y abra de nuevo la página; el cálculo y las gráficas funcionan sin él.

**No se guardan archivos ni imágenes**  
Algunos entornos no pueden descargar. El simulador copia entonces al portapapeles (o, si no puede, muestra el texto seleccionado para copiarlo a mano).

**La disposición está rota**  
Use **Visualización › Restablecer la disposición**; los ajustes se conservan.

**Volver a los ajustes iniciales**  
Use **Archivo › Comparar y restablecer › Restablecer valores predeterminados**; los escenarios guardados se conservan.

## 17. Referencia de funciones

Este capítulo describe todas las funciones del simulador, por menú y lugar de la pantalla, en tablas de la misma forma. Las columnas son:

- **Función**: el nombre en pantalla (en negrita) y dónde está; ①②… son los números de la figura al comienzo de cada sección.
- **Qué hace**: para qué sirve la función.
- **Cómo usarla**: los pasos.
- **Qué observar**: qué comprobar al usarla, y el punto de aprendizaje, con la sección que lo explica en detalle.

Para encontrar una función según lo que quiera hacer, use la tabla de la sección [17.9](#179-encontrar-una-función-según-lo-que-quiere-hacer).

### 17.1 La pantalla y la cabecera

![La pantalla y la cabecera](img/ref-header.es.webp)

<a id="fig-ref-header"></a>**Figura 17.1** La pantalla con el escenario «Ejercicio: control PID de una planta de tercer orden» cargado. Números: ① Idioma, ② Versión, ③ Ayuda, ④ panel de ajustes, ⑤ banda de la tarea.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① **Idioma** (arriba a la derecha) | Elige el idioma de la pantalla entre 10 | Elija en el menú de arriba a la derecha; la elección se recuerda | También útil para comprobar un término en japonés (apéndice [D](#apéndice-d-glosario)) |
| ② **Versión** (arriba a la derecha) | Abre el registro de cambios | Pulse el número de versión | Nuevas funciones y correcciones |
| ③ **Ayuda** (extremo derecho de la barra de menús) | Abre el manual de usuario en la aplicación | Púlsela: se abre un diálogo con índice; <span class="kbd">Esc</span> lo cierra | Una forma breve de este manual, con los pasos de los cuatro ejercicios |
| ④ Panel de **Ajustes** (izquierda) | Muestra la tarjeta elegida | **≪** lo pliega, **≫** lo abre, **⇔** lo ensancha a media ventana; arrastre su borde derecho para cambiar el tamaño | El menú de la tarjeta queda subrayado en rojo |
| ⑤ **Banda de la tarea** (sobre las gráficas) | Muestra el nombre y la tarea o nota de un escenario cargado | Aparece al cargar un escenario; **×** la cierra | Las condiciones de una tarea dada en clase |
| **Pantallas estrechas** (teléfonos) | Coloca los paneles en una columna | Alterne con **Configuración** y **Gráficas** en la barra inferior | Ajustes y gráficas por turnos en una pantalla alta |
| **Instalar como aplicación** | Abre el simulador desde la pantalla de inicio o el escritorio | En el sitio de GitHub Pages, «Añadir a pantalla de inicio» o «Instalar» del navegador | Aun instalada, la página se abre desde internet; sin conexión, abra un `index.html` descargado (sección [1.3](#13-requisitos-y-cómo-abrir-el-simulador)) |
| **Teclado** | Funciona sin ratón | Menús con <span class="kbd">↑</span> <span class="kbd">↓</span> e <span class="kbd">Intro</span>, asas con las flechas, <span class="kbd">Esc</span> cierra | Todos los menús, asas y botones |

<a id="tab-features-screen-header"></a>**Tabla 17.1** Funciones de la pantalla y la cabecera

### 17.2 Menú «Archivo»

![Menú «Archivo»](img/ref-file.es.webp)

<a id="fig-ref-file"></a>**Figura 17.2** La tarjeta «Guardar y cargar» (menú **Archivo**). Números: ① nombre y tarea o nota, ② Guardar en este navegador, ③ Copiar como texto, ④ Copiar enlace, ⑤ Guardar en un archivo, ⑥ Guardar también la disposición, ⑦ listas de escenarios guardados y de ejemplos.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① **Guardar y cargar › Nombre, Tarea o nota** | Da a un escenario un nombre y un texto que se muestra al cargarlo | Escríbalos y pulse un botón de guardar | La tarea o nota aparece sobre las gráficas (17.1) |
| ② **Guardar en este navegador** | Guarda los ajustes actuales en este navegador como escenario | Púlselo: el escenario se une a la lista de abajo; **Cargar** o bórrelo allí | No pasa a otro navegador ni dispositivo |
| ③ **Copiar como texto** / **Cargar desde texto** | Pasa los ajustes como texto | Pegue el texto copiado en un mensaje; quien lo recibe lo pega en el cuadro y pulsa **Cargar desde texto** | Útil para ajustes cortos (sección [9.2](#92-repartir-en-clase)) |
| ④ **Copiar enlace** | Crea un enlace que abre la página con los ajustes | Púlselo y comparta el enlace | Los ajustes van después de `#` en la dirección y no se envían al servidor |
| ⑤ **Guardar en un archivo** / **Cargar desde un archivo** | Guarda o reparte escenarios como archivo .json | Reparta el archivo guardado; cárguelo con **Cargar desde un archivo** | Caben varios escenarios en un archivo |
| ⑥ **Guardar también la disposición** / **Aplicar la disposición guardada en un escenario** | Incluye en el escenario las gráficas mostradas y su disposición | Márquelo antes de guardar; al cargar, elija si aplicarla | Para repartir la misma pantalla en clase |
| ⑦ Lista **Ejemplos** | Carga los cuatro escenarios de práctica | Pulse **Cargar** | Se usan en los pasos del capítulo [10](#10-probar-los-ejercicios) |
| **Comparar y restablecer › Conservar la respuesta actual** | Conserva la respuesta actual como línea gris (hasta 4) | Púlselo y cambie un ajuste | Antes y después en la misma gráfica (sección [7.6](#76-comparar-respuestas)) |
| **Borrar las conservadas** | Quita las líneas conservadas | Púlselo | |
| **Restablecer valores predeterminados** | Devuelve todos los ajustes a los iniciales | Púlselo | Los escenarios guardados se conservan |

<a id="tab-features-menu-file"></a>**Tabla 17.2** Funciones del menú «Archivo»

### 17.3 Menú «Gráficas»

![Menú «Gráficas»](img/ref-panels.es.webp)

<a id="fig-ref-panels"></a>**Figura 17.3** El menú **Gráficas** abierto; ✓ marca los paneles mostrados. Números: ① Diagrama de bloques, ② Respuesta temporal, ③ Funciones de transferencia, ④ Funciones de transferencia del lazo, ⑤ Polos y ceros, ⑥ Diagrama de Bode, ⑦ Diagrama de Nyquist, ⑧ Diagrama de Nichols, ⑨ Mapa de polos y ceros, ⑩ Todas.

Muestra u oculta los paneles; pueden elegirse varios seguidos, y ⑩ **Todas** muestra todos los paneles de la lista.

| Panel | Qué hace | Cómo usarlo | Qué observar |
|---|---|---|---|
| ① **Diagrama de bloques** | Muestra la estructura del lazo actual | Alterne entre **Sistema realimentado** y **Planta sola** arriba a la derecha | Saturación, perturbación y ruido solo se dibujan si se usan (sección [5.1](#51-diagrama-de-bloques)) |
| ② **Respuesta temporal** (salida y referencia, señal de control) | Muestra *y*, *r*, *u* en el tiempo con los indicadores de la respuesta | Las pestañas de abajo alternan entre indicadores, aproximación de segundo orden, modos, tiempo de simulación y visualización | Sobreimpulso y tiempo de establecimiento (sección [5.2](#52-respuesta-temporal)) |
| ③ **Funciones de transferencia P(s), C(s)** | Muestra las fórmulas de la planta y del controlador | **MATLAB** y **Python** las copian como código | En parámetros y con sus valores |
| ④ **Funciones de transferencia del lazo** | Muestra las fórmulas de *L*, *S*, *T*, *G*<sub>yr</sub>, *G*<sub>yd</sub> | Elija con los botones del panel | El denominador es el polinomio característico (sección [5.3](#53-funciones-de-transferencia-y-funciones-de-transferencia-del-lazo)) |
| ⑤ **Polos y ceros** | Muestra una tabla de los polos y ceros de la función de transferencia elegida | Elija con los botones del panel | Polos del semiplano derecho en rojo |
| **Criterio de Routh–Hurwitz** | Muestra la tabla de Routh y el rango estable de *k* | Se muestra desde el final del menú **Análisis y diseño** | Los cambios de signo de la primera columna (sección [5.5](#55-criterio-de-routhhurwitz)) |
| **Error en estado estacionario** | Muestra el tipo del sistema, las constantes de error y los errores en estado estacionario | Se muestra desde el final del menú **Análisis y diseño** | Válido solo con lazo cerrado estable (sección [5.6](#56-error-en-estado-estacionario)) |
| ⑥ **Diagrama de Bode** | Muestra la ganancia, la fase y los márgenes de estabilidad | Las pestañas de abajo alternan entre curvas, márgenes, entrada senoidal y más | Márgenes de fase y de ganancia (sección [5.7](#57-diagrama-de-bode)) |
| ⑦ **Diagrama de Nyquist** | Muestra *L*(*j*ω) frente a −1 | Las pestañas de abajo alternan entre el criterio y la imagen del contorno | *Z* = *N* + *P* (sección [5.8](#58-diagrama-de-nyquist)) |
| ⑧ **Diagrama de Nichols** | Muestra la ganancia frente a la fase con los contornos M | Amplíe cerca de −180° y 0 dB | El pico de resonancia *M*<sub>t</sub> (sección [5.9](#59-diagrama-de-nichols)) |
| ⑨ **Mapa de polos y ceros** | Muestra los polos en lazo cerrado y el lugar de las raíces | Las pestañas de abajo alternan entre elementos mostrados, estabilidad, reglas del lugar y más | Si los polos están en el semiplano izquierdo (sección [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces)) |

<a id="tab-panels"></a>**Tabla 17.3** Los paneles

### 17.4 Menú «Sistema»

![Menú «Sistema»](img/ref-system.es.webp)

<a id="fig-ref-system"></a>**Figura 17.4** El menú **Sistema** abierto; elegir un elemento muestra su tarjeta en el panel de ajustes. Números: ① planta, ② controlador, ③ referencia, ④ perturbación, ⑤ ruido de medida, ⑥ saturación del actuador.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① **Planta P(s)** › sistemas básicos | Elige un primer orden, segundo orden, tercer orden, primer orden + retardo, integrador + primer orden o primer orden inestable | Elija en el menú; cambie los parámetros con los deslizadores | Fórmulas y rangos en el apéndice [A](#apéndice-a-plantas) |
| ① **Planta P(s)** › **Modelos físicos** | Elige masa–resorte–amortiguador, circuito RLC, motores de corriente continua, tanques de agua, péndulo invertido, levitación magnética o fase no mínima | Elija en el grupo al final del menú; cambie las magnitudes físicas | La figura, las ecuaciones y la función de transferencia en la tarjeta (figura [4.2](#fig-plant-card)) |
| ① **Introducir función de transferencia** | Introduce cualquier numerador y denominador | Escríbalos como `(s+1)^2` o `[1 3 2]`; puede añadirse un retardo | Polos, ceros y estabilidad se muestran al escribir (sección [4.2](#42-escribir-una-función-de-transferencia)) |
| ② **Controlador C(s)** › P, PI, PD, PID | Elige un controlador tipo PID y sus ganancias | Deslizadores o cuadros (<span class="kbd">Intro</span> acepta también valores fuera del rango) | La derivada tiene un coeficiente de filtro *N* (tabla [4.2](#tab-transfer-functions-controllers)) |
| ② **Controlador C(s)** › compensadores de adelanto, atraso y adelanto-atraso | Elige un compensador y sus *K*<sub>c</sub>, *T*, α, β | La tarjeta de la sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso) también puede fijarlos con **Aplicar al controlador** | Cómo añade fase un compensador (sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso)) |
| ② **Controlador C(s)** › Introducir función de transferencia | Hace del controlador cualquier función de transferencia | Introduzca numerador y denominador; puede convertirse desde los ajustes PID actuales | Solo necesita ser propia |
| ② **PI-D** | Hace que el término D actúe solo sobre la salida *y* | Márquelo (en controladores tipo PID) | Un escalón de la referencia ya no da golpe en la señal de control |
| ② **PID de dos grados de libertad** | Cambia solo la respuesta a la referencia con los pesos *b*, *c* | Márquelo y cambie *b*, *c* | Márgenes de estabilidad y respuesta a perturbaciones no cambian (sección [10.3](#103-ejercicio-3-ponderación-de-la-referencia-pid-de-2-grados-de-libertad)) |
| ③ **Referencia r(t)** | Elige escalón, rampa, parábola, trapecio, pulso, onda cuadrada, senoide o impulso | Elija la clase y fije su tamaño, instante de inicio, periodo, etc. | Fórmulas en el apéndice [B](#apéndice-b-señales-de-referencia) |
| ④ **Perturbación d** › **Añadir perturbación escalón (a la entrada de la planta)** | Añade una perturbación escalón *d* a la entrada de la planta desde un instante dado | Márquelo y fije su tamaño e instante | Desviación máxima y tiempo de recuperación (tabla [5.1](#tab-response-metrics)) |
| ⑤ **Ruido de medida n** | Añade ruido blanco de desviación típica σ<sub>n</sub> a la salida medida | Marque **Añadir ruido de medida (en la salida medida)** y fije σ<sub>n</sub> | Los mismos ajustes dan el mismo ruido cada vez |
| ⑥ **Saturación del actuador** | Limita la señal de control a \|*u*\| ≤ *u*<sub>max</sub> | Marque **Activar la saturación** y cambie *u*<sub>max</sub> | *u* se aplana incluso con ganancia grande |
| ⑥ **Antiwindup** | Detiene el integrador mientras hay saturación | Compare la respuesta con y sin él | Con saturación, un integrador que se carga sobrepasa mucho |

<a id="tab-features-menu-system-setup"></a>**Tabla 17.4** Funciones del menú «Sistema»

### 17.5 Menú «Análisis y diseño»

![Menú «Análisis y diseño»](img/ref-ana.es.webp)

<a id="fig-ref-ana"></a>**Figura 17.5** El menú **Análisis y diseño** abierto; los cinco primeros elementos son tarjetas, los dos últimos muestran u ocultan paneles. Números: ① Especificaciones de diseño, ② Sintonía automática, ③ Diseño de compensadores de adelanto y atraso, ④ Prealimentación y control en cascada, ⑤ Barrido de parámetro, ⑥ Criterio de Routh–Hurwitz, ⑦ Error en estado estacionario.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① **Especificaciones de diseño** | Comprueba especificaciones de sobreimpulso, tiempo de establecimiento, tiempo de subida, error en estado estacionario, margen de fase, margen de ganancia, pico de sensibilidad y factor de amortiguamiento | Marque las que use e introduzca sus valores; **Mostrar las especificaciones en las gráficas** dibuja sus líneas y regiones | Las especificaciones temporales solo se comprueban con referencias escalón y trapecio; la región en el mapa de polos y ceros usa aproximaciones de segundo orden (apéndice [C](#apéndice-c-especificaciones-de-diseño)) |
| ② **Sintonía automática (reglas de sintonía)** | Halla ganancias PID con una regla de sintonía | Elija la regla y el tipo de controlador y luego **Aplicar al controlador** | Reglas distintas dan respuestas muy distintas (tabla [7.1](#tab-tuning-rules), sección [10.1](#101-ejercicio-1-control-pid-de-una-planta-de-tercer-orden)) |
| ③ **Diseño de compensadores de adelanto y atraso** | Diseña un compensador por la respuesta en frecuencia o el lugar de las raíces | Introduzca el margen de fase objetivo, la ganancia y el margen adicional (o ζ y ω<sub>n</sub>), lea los pasos y luego **Aplicar al controlador** | Si el margen de fase final alcanza el objetivo (sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso)) |
| ④ **Prealimentación y control en cascada** | Compara una estructura modificada con la realimentación sola | Elija la **Estructura** y cambie sus parámetros | Desviación máxima, tiempo de recuperación e IAE en la tabla (sección [7.4](#74-prealimentación-y-control-en-cascada)) |
| ⑤ **Barrido de parámetro** | Superpone los resultados de hasta 8 valores de un parámetro | Márquelo y elija el parámetro y los valores; **Valores alrededor del ajuste actual** los rellena; pulse una fila de la tabla para usar ese valor | Superpuesto en la respuesta temporal, los diagramas de Bode y Nyquist de *L* y los polos en lazo cerrado (sección [7.5](#75-barrido-de-parámetro)) |
| ⑥ **Criterio de Routh–Hurwitz** (panel) | Halla la estabilidad y el rango estable de *k* con la tabla de Routh | Se muestra con el elemento del final del menú | Ejemplo 1 de la sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) |
| ⑦ **Error en estado estacionario** (panel) | Halla el tipo del sistema y los errores en estado estacionario | Se muestra con el elemento del final del menú | Ejemplo 2 de la sección [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) |

<a id="tab-features-menu-analysis-design"></a>**Tabla 17.5** Funciones del menú «Análisis y diseño»

### 17.6 Menú «Ejercicios»

![Menú «Ejercicios»](img/ref-exer.es.webp)

<a id="fig-ref-exer"></a>**Figura 17.6** El menú **Ejercicios** abierto: las clases de ejercicio agrupadas por tema en el orden de aprendizaje, los temas en columnas una junto a otra (una sola columna en un teléfono, donde la lista se desplaza). Números: ① un tema, numerado en el orden de aprendizaje, ② una clase del ejercicio de estimación, ③ una clase de los ejercicios de autoevaluación, ④ una clase de las tareas de diseño.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① Temas (de 1. Funciones de transferencia y diagramas de bloques a 6. Diseño de controladores) | Ordena los ejercicios según se aprenden | Avance desde el primer tema | El plan de curso de la tabla [12.1](#tab-course-plan) |
| ② **Ejercicio de estimación** (estimar la planta a partir de su respuesta al escalón o su diagrama de Bode) | Estima los parámetros de una planta oculta leídos en una gráfica | Elija el **Número de ejercicio**, introduzca las estimaciones y pulse **Comprobar** | ✓ dentro del 10 %; cómo estimar en la sección [8.1](#81-ejercicio-de-estimación) |
| ③ **Ejercicios de autoevaluación** (13 clases) | Problemas sobre modelos físicos, diagramas de bloques, sistemas de segundo orden, polos y respuestas, fracciones parciales, tablas de Routh, errores en estado estacionario, entradas senoidales, asíntotas de Bode, Nyquist, márgenes, lugares de las raíces y la ganancia sobre el lugar | Elija la clase y el número, introduzca las respuestas y pulse **Comprobar** | **Mostrar los pasos** da la solución paso a paso (tabla [8.2](#tab-kinds-self-check-exercise)) |
| ④ **Tareas de diseño** (7 clases) | Diseñar un controlador para la planta y las especificaciones de un número | **Preparar la tarea** → ajustar el controlador → **Calificar** | **Mostrar un diseño de ejemplo** da un diseño de referencia (sección [8.3](#83-tareas-de-diseño)) |
| **Número de ejercicio**, **Nuevo ejercicio** | Fija el problema por un número | Introduzca un número o elija uno al azar con **Nuevo ejercicio** | El mismo número da a todos el mismo problema |
| **Usar esta planta** | Hace del sistema del ejercicio la planta del simulador | Púlselo tras comprobar | La respuesta puede comprobarse en las demás gráficas |

<a id="tab-features-menu-exercises"></a>**Tabla 17.6** Funciones del menú «Ejercicios»

### 17.7 Menú «Visualización»

![Menú «Visualización»](img/ref-view.es.webp)

<a id="fig-ref-view"></a>**Figura 17.7** El menú **Visualización** abierto; ✓ marca la elección actual. Números: ① una columna (dos columnas y una fila igual), ② Libre, ③ Filas, ④ Indicadores, ⑤ Restablecer la disposición.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① **Disposición** › una columna, dos columnas, una fila | El diagrama de bloques arriba a todo lo ancho, los demás paneles debajo | Simplemente elíjala | Una columna o una fila se lee bien en un proyector |
| ② **Disposición** › **Libre (arrastrar ⠿)** | Coloca libremente los paneles en hasta 4 columnas | Arrastre el **⠿** de un panel o su título | Ponga juntas las gráficas que quiera comparar |
| ③ **Disposición** › **Filas (arrastrar ⠿)** | De 1 a 3 paneles lado a lado en cada fila | Arrastre **⠿** a otra fila | Los paneles de una fila tienen la misma altura |
| ④ **Indicadores** › **Tarjetas**, **Tabla** | Muestra los indicadores de la respuesta como tarjetas o tabla | Simplemente elija | Una tabla va bien para ver muchos indicadores de un vistazo |
| ⑤ **Restablecer la disposición** | Devuelve la disposición y los tamaños de las gráficas a los iniciales | Púlselo | Los ajustes se mantienen |

<a id="tab-features-menu-view-settings"></a>**Tabla 17.7** Funciones del menú «Visualización»

### 17.8 Trabajar en los paneles de gráficas

![Trabajar en los paneles de gráficas](img/ref-plot.es.webp)

<a id="fig-ref-plot"></a>**Figura 17.8** El panel del mapa de polos y ceros, con el puntero sobre la gráfica. Números: ① botones de zoom, Ajustar y PNG, ② Guardar datos (CSV), ③ ⠿ (mueve el panel), ④ pestañas de abajo, ⑤ elementos mostrados de la pestaña «Visualización».

Las operaciones comunes a todas las gráficas, y los elementos mostrados y las pestañas de cada panel.

| Función | Qué hace | Cómo usarla | Qué observar |
|---|---|---|---|
| ① Ampliar y mover | Mira de cerca parte de una gráfica | Rueda (<span class="kbd">Mayús</span>: solo horizontal, <span class="kbd">Alt</span>: solo vertical), arrastrar para mover, doble clic para **Ajustar** | Los botones **＋**, **−**, **Ajustar** y **PNG** aparecen al pasar el puntero |
| Leer valores | Lee el valor de una curva | Pase el puntero sobre la curva | Sirve para leer gráficas en los ejercicios |
| ② **Guardar datos (CSV)**, **PNG** | Guarda datos e imágenes | Pulse los botones del título del panel | Se copia al portapapeles donde no se pueden guardar archivos |
| **MATLAB**, **Python** | Copia las funciones de transferencia como código | Pulse los botones de los paneles de funciones de transferencia | Para informes y otras herramientas (sección [6.3](#63-guardar-datos-e-imágenes)) |
| ③ **⠿**, **×**, borde inferior | Mueve, oculta o cambia el tamaño de un panel | Arrastrar, **×**, arrastrar el borde inferior (doble clic: altura original) | El último panel no puede ocultarse |
| Pestaña **Visualización** de la respuesta temporal | Superpone la respuesta de la planta sola a *r*(*t*) | Márquela | El efecto de la realimentación (frente al lazo abierto) |
| Pestañas **Aproximación de segundo orden**, **Modos** | Dibuja la respuesta aproximada o el término de cada polo | Marque la casilla de la pestaña | Figuras [5.3](#fig-time-so2) y [5.4](#fig-time-modes) |
| Pestaña **Curvas** del diagrama de Bode | Dibuja *L*, *P*, *C*, *S*, *T*, *G*<sub>yd</sub>, *G*<sub>yr</sub>; superpone **Asíntotas de L** y **Factores de las asíntotas** | Elija con los botones y casillas | Figura [5.8](#fig-bode-asym) |
| **Rango de frecuencias** del diagrama de Bode | Fija a mano el rango del eje de frecuencias | Introduzca los valores; **auto** lo restablece | Los márgenes usan siempre el rango automático |
| Pestaña **Opciones** del diagrama de Nyquist | Dibuja el círculo 1/Ms y los cruces del eje real a la izquierda de −1 | Márquelos | Los ▲ y ▼ de los cruces suman *N* |
| ⑤ Pestaña **Visualización** del mapa de polos y ceros | Elige polos y ceros de la planta y del controlador, polos en lazo cerrado, lugar de las raíces, reglas de construcción, rejilla de ζ y ω<sub>n</sub>; **Parámetro** elige el parámetro del lugar | Casillas y menú | Figuras [5.15](#fig-pz-rules) y [5.16](#fig-pz-param) |
| ④ Pestañas del mapa de polos y ceros (Estabilidad, Rangos de ganancia, Reglas del lugar, Lista de polos, Nota, Cómo se usa) | Muestra la estabilidad, el rango estable de *k*, los valores de las reglas y la lista de polos | Elija la pestaña | Hacer clic en el lugar de las raíces aplica ese *k* al controlador |
| Arrastrar polos y ceros | Mueve los polos y ceros de la planta | Arrastre × u ○ en el mapa de polos y ceros | Cómo cambia la respuesta según el lugar de un polo (sección [4.6](#46-arrastrar-polos-y-ceros)) |

<a id="tab-working-plot-panels"></a>**Tabla 17.8** Trabajar en los paneles de gráficas

### 17.9 Encontrar una función según lo que quiere hacer

| Quiere | Use | Vea |
|---|---|---|
| Ver cómo cambia la respuesta con una ganancia | Mueva su deslizador; para comparar varios valores a la vez, **Barrido de parámetro** | Capítulo [2](#2-inicio-rápido), sección [7.5](#75-barrido-de-parámetro) |
| Comparar antes y después de un cambio | **Conservar la respuesta actual** | Sección [7.6](#76-comparar-respuestas) |
| Saber si el lazo cerrado es estable | **Mapa de polos y ceros**, **Criterio de Routh–Hurwitz**, **Diagrama de Nyquist** | Secciones [5.5](#55-criterio-de-routhhurwitz), [5.8](#58-diagrama-de-nyquist), [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces) |
| Saber hasta dónde puede llegar la ganancia | Pestaña **Rangos de ganancia** del mapa de polos y ceros, el rango de *k* de la tabla de Routh | Secciones [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces), [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) |
| Comprobar las especificaciones | **Especificaciones de diseño** y **Mostrar las especificaciones en las gráficas** | Sección [7.1](#71-especificaciones-de-diseño) |
| Elegir ganancias PID | Un punto de partida con la **Sintonía automática (reglas de sintonía)**, luego ajuste fino con el **barrido** | Secciones [7.2](#72-reglas-de-sintonía-automática), [10.1](#101-ejercicio-1-control-pid-de-una-planta-de-tercer-orden) |
| Alcanzar un margen de fase objetivo | **Diseño de compensadores de adelanto y atraso** | Sección [7.3](#73-diseño-de-compensadores-de-adelanto-y-atraso) |
| Comprobar un diagrama de Bode trazado a mano | **Asíntotas de L**, **Factores de las asíntotas**, pestaña **Frecuencias de corte** | Secciones [5.7](#57-diagrama-de-bode), [11.9](#119-ejemplos-resueltos-a-mano-y-comprobados-en-el-simulador) |
| Comprobar un lugar de las raíces trazado a mano | **Reglas de construcción del lugar de las raíces** y la pestaña **Reglas del lugar** | Secciones [5.10](#510-mapa-de-polos-y-ceros-y-lugar-de-las-raíces), [11.7](#117-el-lugar-de-las-raíces) |
| Hacerse una idea de la respuesta en frecuencia | Pestaña **Entrada senoidal** del diagrama de Bode | Sección [5.7](#57-diagrama-de-bode) |
| Relacionar el margen de fase con el sobreimpulso | Pestaña **Frecuencia y tiempo** | Sección [5.7](#57-diagrama-de-bode), tabla [11.2](#tab-damping-ratio-second-order) |
| Ver el efecto de una perturbación | **Añadir perturbación escalón (a la entrada de la planta)**, *G*<sub>yd</sub>, **Prealimentación y control en cascada** | Secciones [4.4](#44-referencia-perturbación-y-ruido), [7.4](#74-prealimentación-y-control-en-cascada) |
| Reducir solo el sobreimpulso ante la referencia | Pesos *b*, *c* del **PID de dos grados de libertad** | Sección [10.3](#103-ejercicio-3-ponderación-de-la-referencia-pid-de-2-grados-de-libertad) |
| Trabajar con una planta inestable | **Primer orden inestable**, **péndulo invertido**, **levitación magnética** | Secciones [10.4](#104-ejercicio-4-estabilizar-una-planta-inestable), [10.7](#107-ejercicio-7-estabilizar-una-levitación-magnética), [10.8](#108-ejercicio-8-estabilizar-un-péndulo-invertido) |
| Probar el control en un modelo físico | **Modelos físicos** (motor de corriente continua, levitación magnética, péndulo invertido, tanques de agua) | Secciones [4.1](#41-planta-ps), [10.6](#106-ejercicio-6-control-de-ángulo-de-un-motor-de-corriente-continua) a [10.9](#109-ejercicio-9-control-de-nivel-de-dos-tanques-de-agua) |
| Saber por qué un lazo no puede hacerse más rápido | **Fase no mínima (respuesta inversa)**, pestaña **Ganancia y fase** | Secciones [10.5](#105-ejercicio-5-una-planta-de-fase-no-mínima-y-el-límite-de-rapidez), [11.8](#118-sistemas-de-fase-mínima-y-la-relación-ganancia-fase-de-bode) |
| Comprobar lo que ha entendido | **Ejercicios de autoevaluación**, **Ejercicio de estimación** | Capítulo [8](#8-ejercicios-y-tareas-de-diseño) |
| Repartir o entregar ajustes | **Copiar enlace**, **Guardar en un archivo** | Capítulo [9](#9-guardar-y-compartir) |
| Usar gráficas en un informe | **PNG**, **Guardar datos (CSV)**, **MATLAB**, **Python** | Sección [6.3](#63-guardar-datos-e-imágenes) |

<a id="tab-finding-feature-from-what"></a>**Tabla 17.9** Encontrar una función según lo que quiere hacer

## Apéndice A. Plantas

<!-- BEGIN:plants -->
| Nombre | Función de transferencia | Parámetros (valor por defecto, rango del deslizador) |
|---|---|---|
| Primer orden | $P(s)=\dfrac{K}{Ts+1}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo $T$ [s]: 1 (0.1–10) |
| Segundo orden | $P(s)=\dfrac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$ | Ganancia $K$: 1 (0.1–5)<br>Coeficiente de amortiguamiento $\zeta$: 0.3 (0–2)<br>Frecuencia natural $\omega_n$ [rad/s]: 1 (0.1–10) |
| Tercer orden (constantes de tiempo iguales) | $P(s)=\dfrac{K}{(Ts+1)^3}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo $T$ [s]: 1 (0.1–10) |
| Primer orden + tiempo muerto | $P(s)=\dfrac{K}{Ts+1}e^{-Ls}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo $T$ [s]: 1 (0.1–10)<br>Tiempo muerto $L$ [s]: 0.5 (0–5) |
| Integrador + primer orden | $P(s)=\dfrac{K}{s(Ts+1)}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo $T$ [s]: 1 (0.1–10) |
| Primer orden inestable | $P(s)=\dfrac{K}{Ts-1}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo $T$ [s]: 1 (0.1–10) |
| Masa–resorte–amortiguador (modelo físico) | $P(s)=\dfrac{1}{ms^2+cs+k}$ | Masa $m$ [kg]: 1 (0.1–10)<br>Coeficiente de amortiguamiento $c$ [N·s/m]: 1 (0–10)<br>Constante del resorte $k$ [N/m]: 2 (0–20) |
| Circuito RLC (modelo físico) | $P(s)=\dfrac{1}{LCs^2+RCs+1}$ | Resistencia $R$ [Ω]: 1 (0–10)<br>Inductancia $L$ [H]: 0.5 (0.01–5)<br>Capacitancia $C$ [F]: 0.5 (0.01–5) |
| Motor de corriente continua (velocidad) (modelo físico) | $P(s)=\dfrac{K_m}{(Js+b)(L_as+R_a)+K_m^2}$ | Momento de inercia $J$ [kg·m²]: 0.1 (0.01–1)<br>Fricción viscosa $b$ [N·m·s/rad]: 0.05 (0–1)<br>Constante del motor $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Resistencia de armadura $R_a$ [Ω]: 2 (0.1–10)<br>Inductancia de armadura $L_a$ [H]: 0.1 (0.001–1) |
| Motor de corriente continua (ángulo) (modelo físico) | $P(s)=\dfrac{K_m}{s\{(Js+b)(L_as+R_a)+K_m^2\}}$ | Momento de inercia $J$ [kg·m²]: 0.1 (0.01–1)<br>Fricción viscosa $b$ [N·m·s/rad]: 0.05 (0–1)<br>Constante del motor $K_m$ [N·m/A]: 0.5 (0.01–2)<br>Resistencia de armadura $R_a$ [Ω]: 2 (0.1–10)<br>Inductancia de armadura $L_a$ [H]: 0.1 (0.001–1) |
| Dos tanques de agua en serie (modelo físico) | $P(s)=\dfrac{R_2}{(A_1R_1s+1)(A_2R_2s+1)}$ | Sección del tanque 1 $A_1$ [m²]: 1 (0.1–10)<br>Sección del tanque 2 $A_2$ [m²]: 2 (0.1–10)<br>Resistencia de salida del tanque 1 $R_1$ [s/m²]: 1 (0.1–10)<br>Resistencia de salida del tanque 2 $R_2$ [s/m²]: 1 (0.1–10) |
| Péndulo invertido sobre carro (ángulo) (modelo físico) | $P(s)=\dfrac{1}{Mls^2-(M+m)g}$ | Masa del carro $M$ [kg]: 1 (0.1–5)<br>Masa del péndulo $m$ [kg]: 0.1 (0–2)<br>Longitud del péndulo $l$ [m]: 0.5 (0.05–2) |
| Levitación magnética (altura de la bola) (modelo físico) | $P(s)=\dfrac{2g/i_0}{s^2-2g/y_0}$ | Entrehierro en el punto de operación $y_0$ [m]: 0.02 (0.002–0.05)<br>Corriente en el punto de operación $i_0$ [A]: 1 (0.1–5) |
| Fase no mínima (respuesta inversa) (modelo físico) | $P(s)=\dfrac{K(1-\tau s)}{(T_1s+1)(T_2s+1)}$ | Ganancia $K$: 1 (0.1–5)<br>Constante de tiempo del cero en el semiplano derecho $\tau$ [s]: 1 (0–5)<br>Constante de tiempo $T_1$ [s]: 2 (0.1–10)<br>Constante de tiempo $T_2$ [s]: 0.5 (0.1–10) |
| Introducir función de transferencia | numerador y denominador introducidos (hasta grado 10, estrictamente propia), con un retardo puro $L$ | Tiempo muerto $L$ [s]: 0.5 (0–5) |
<!-- END:plants -->

## Apéndice B. Señales de referencia

<!-- BEGIN:refs -->
| Nombre | Señal | Parámetros (valor por defecto, rango del deslizador) |
|---|---|---|
| Escalón | $r(t)=r_0\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Rampa (velocidad constante) | $r(t)=v\,(t-t_0)\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Parábola (aceleración constante) | $r(t)=\tfrac{a}{2}(t-t_0)^2\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Trapecio (rampa y luego constante) | $r(t)=r_0\min\{(t-t_0)/T_w,\,1\}\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Pulso (único) | $r(t)=r_0\quad(t_0\le t<t_0+T_w)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>: 2 (0.1–50) |
| Onda cuadrada | $r(t)=\begin{cases}r_0&(0\le\tau<T_p/2)\\0&(T_p/2\le\tau<T_p)\end{cases},\ \tau=(t-t_0)\bmod T_p$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>Periodo $T_p$ [s]: 5 (0.2–50) |
| Impulso | $r(t)=A\,\delta(t-t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100) |
| Onda senoidal | $r(t)=A\sin\dfrac{2\pi(t-t_0)}{T_p}\quad(t\ge t_0)$ | Instante inicial $t_0$ [s]: 0 (0–100)<br>Periodo $T_p$ [s]: 5 (0.2–50) |
<!-- END:refs -->

## Apéndice C. Especificaciones de diseño

<!-- BEGIN:specs -->
| Especificación | Por defecto | Activa al inicio |
|---|---|---|
| Sobreimpulso máximo ≤ | 10 % | ✓ |
| Tiempo de establecimiento (±2 %) ≤ | 10 s | ✓ |
| Tiempo de subida (10–90 %) ≤ | 2 s |  |
| Error en estado estacionario \|e\| ≤ | 0.01 |  |
| Margen de fase ≥ | 45 ° | ✓ |
| Margen de ganancia ≥ | 6 dB | ✓ |
| Pico de sensibilidad Ms ≤ | 2 |  |
| Coeficiente de amortiguamiento ζ de los polos en lazo cerrado ≥ | 0.5 |  |
<!-- END:specs -->

## Apéndice D. Glosario

| Término | Japonés | Significado |
|---|---|---|
| planta | 制御対象 | el sistema que se controla, *P*(*s*) |
| controlador | 制御器 | el elemento que calcula la señal de control, *C*(*s*) |
| referencia | 目標値 | la señal que debe seguir la salida, *r* |
| señal de control | 操作量 | la salida del controlador, *u* |
| perturbación | 外乱 | una señal sumada a la entrada de la planta, *d* |
| función de transferencia en lazo abierto (del lazo) | 開ループ伝達関数（一巡伝達関数） | *L* = *CP* |
| función de sensibilidad | 感度関数 | *S* = 1/(1+*L*) |
| función de sensibilidad complementaria | 相補感度関数 | *T* = *L*/(1+*L*) |
| polo en lazo cerrado | 閉ループ極 | una raíz de 1 + *L*(*s*) = 0 |
| polos dominantes | 代表極 | los polos más cercanos al eje imaginario, que dominan la respuesta |
| factor de amortiguamiento | 減衰係数 | ζ |
| frecuencia natural | 固有角周波数 | ω<sub>n</sub> |
| sobreimpulso | オーバーシュート（最大行き過ぎ量） | el mayor exceso sobre el valor final |
| tiempo de establecimiento | 整定時間 | el tiempo a partir del cual se queda dentro de ±2 % del valor final |
| tiempo de subida | 立ち上がり時間 | el tiempo del 10 % al 90 % |
| error en estado estacionario | 定常偏差 | *r* − *y* tras mucho tiempo |
| tipo del sistema | 系の型 | el número de polos de *L* en el origen |
| margen de ganancia | ゲイン余裕 | GM |
| margen de fase | 位相余裕 | PM |
| frecuencia de cruce de ganancia | ゲイン交差周波数 | ω<sub>gc</sub>, donde \|*L*\| = 1 |
| frecuencia de cruce de fase | 位相交差周波数 | ω<sub>pc</sub>, donde ∠*L* = −180° |
| pico de sensibilidad | 最大感度 | *M*<sub>s</sub> = max \|*S*\| |
| ancho de banda | 帯域幅 | ω<sub>BW</sub> |
| frecuencia de corte | 折れ点周波数 | donde cambia la pendiente de la asíntota |
| lugar de las raíces | 根軌跡 | el camino de los polos en lazo cerrado al cambiar la ganancia |
| sistema de fase mínima | 最小位相系 | un sistema sin ceros ni polos en el semiplano derecho y sin retardo |
| retardo | むだ時間 | la demora *L* antes de que una entrada aparezca en la salida |
| aproximación de Padé | パデ近似 | una aproximación racional de un retardo |
| antiwindup | アンチワインドアップ | detener el integrador mientras hay saturación |
| control de dos grados de libertad | 2自由度制御 | una estructura que ajusta por separado la respuesta a la referencia y la realimentación |

## Apéndice E. Comparación con otras herramientas

Muchas otras herramientas analizan y diseñan sistemas de control realimentado. SigmaOmega es un simulador dedicado al aprendizaje del control clásico (sistemas de una entrada y una salida en tiempo continuo): funciona en el navegador sin instalación, y cada gráfica se vuelve a dibujar en cuanto cambia un valor. La tabla [E.1](#tab-tools-similar-purpose-related) lo compara con herramientas de propósito similar y herramientas relacionadas, y la tabla [E.2](#tab-main-points-compared) compara los puntos principales (según lo que publica cada herramienta, a diciembre de 2026; las herramientas, artículos y páginas web son [17]–[33]).

| Herramienta | Tipo | Cómo se usa | Coste y licencia | Puntos fuertes |
|---|---|---|---|---|
| **SigmaOmega** | simulador en el navegador | los controles de la página (se pueden escribir fórmulas) | gratuito (Apache License 2.0) | aprender control clásico: gráficas enlazadas, ejercicios calificados, 10 idiomas |
| **MATLAB** con Control System Toolbox [21] | entorno numérico y su toolbox de control | comandos, scripts y aplicaciones gráficas (Control System Designer, PID Tuner, …) | comercial (a menudo una licencia de campus; MATLAB Online (basic), limitado, es gratis 20 horas al mes [22]) | el estándar en investigación e industria: multivariable, espacio de estados, tiempo discreto, control robusto, Simulink |
| **GNU Octave** con el paquete control [24][25] | entorno numérico con casi la sintaxis de MATLAB | comandos y scripts | gratuito (GPL) | sustituto de MATLAB en cursos; funciones basadas en SLICOT [26] |
| **Python** con python-control [18][27] | biblioteca de Python | scripts (cuadernos Jupyter, …) | gratuito (BSD) | combinable con el resto de Python; sintonía en el lugar de las raíces con clics en `sisotool` |
| **Julia** con ControlSystems.jl [19][28] | biblioteca de Julia | scripts | gratuito (MIT) | cálculo rápido, combinado con optimización y diferenciación automática |
| **Scilab**/Xcos [29] | entorno numérico y simulador de diagramas de bloques | scripts y diagramas de bloques | gratuito (GPL) | modelado y simulación como diagramas de bloques |
| **Wolfram Language** (Mathematica) [30] | entorno simbólico y numérico | cuadernos | comercial (las demostraciones funcionan en el Wolfram Player gratuito) | cálculo simbólico, gráficas interactivas con `Manipulate` (Wolfram Demonstrations [31]) |
| **Herramientas docentes interactivas** (los módulos de Sysquake [32] de Guzmán, Åström y otros, …) [17][20] | pequeños programas interactivos, uno por tema | controles en pantalla | ejecutables gratuitos | un tema, como el control PID, explorado a fondo moviendo las gráficas |
| **Control Tutorials for MATLAB and Simulink** (CTMS) [33] | material de curso en la web | se lee junto a MATLAB ejecutando su código | el material es gratuito (hace falta MATLAB para ejecutarlo) | análisis y diseño con ejemplos resueltos (control de crucero, péndulo invertido, …) |

<a id="tab-tools-similar-purpose-related"></a>**Tabla E.1** Herramientas de propósito similar y herramientas relacionadas

| Punto | SigmaOmega | MATLAB, Octave, Python, Julia, Scilab | Herramientas docentes interactivas |
|---|---|---|---|
| Para empezar | abrirlo en un navegador (también en el teléfono) | instalación o entorno en línea; una licencia (MATLAB) | descargar un ejecutable |
| Manejo | deslizadores y cuadros; todas las gráficas cambian juntas | escribir comandos para dibujar (interactivo en las aplicaciones) | deslizadores y arrastre en las gráficas |
| Sistemas | sistemas lineales de una entrada y una salida en tiempo continuo (retardo, saturación, perturbación, ruido) | también multivariable, espacio de estados, tiempo discreto, no lineal | un tema por herramienta |
| Gráficas | respuesta temporal, Bode, Nyquist, Nichols, mapa de polos y ceros con lugar de las raíces, diagrama de bloques, todas a la vez | una función por gráfica; las combina el usuario | las gráficas de cada herramienta |
| Ayudas al diseño | especificaciones comprobadas, reglas de sintonía, diseño de compensadores de adelanto y atraso, barrido | muchas (sintonía por optimización, conformación del lazo, …) | según el tema |
| Ejercicios | ejercicios de estimación, ejercicios de autoevaluación y tareas de diseño (22 clases, el mismo problema por número, los pasos de la solución) | hace falta otro sistema (MATLAB Grader [23], …) | — |
| Idiomas | 10 idiomas, entre ellos japonés e inglés | sobre todo inglés | sobre todo inglés |
| Uso de los resultados | CSV y PNG, copia como código MATLAB y Python (sección [6.3](#63-guardar-datos-e-imágenes)), escenarios y enlaces para compartirlos (capítulo [9](#9-guardar-y-compartir)) | se guardan como scripts, para repetir y ampliar | capturas de pantalla |

<a id="tab-main-points-compared"></a>**Tabla E.2** Comparación de los puntos principales

**Cuándo usar cuál**

- **Al aprender los conceptos**, conviene más una herramienta como SigmaOmega, donde el cambio de un valor muestra al instante su efecto en las gráficas; sus ejercicios comprueban la comprensión.
- **Para problemas mayores** (multivariable, diseño en espacio de estados, controladores en tiempo discreto, identificación a partir de datos, generación de código) hacen falta herramientas generales como MATLAB o Python. SigmaOmega no hace estas cosas.
- Ambas se complementan: un sistema estudiado en SigmaOmega se convierte en código para pegar con los botones **MATLAB** y **Python** (sección [6.3](#63-guardar-datos-e-imágenes)). La tabla [E.3](#tab-features-sigmaomega-functions-matlab) relaciona las funciones principales con las funciones de MATLAB (Control System Toolbox [21]; Octave casi igual [25]) y de Python (python-control [27]).

| SigmaOmega | MATLAB | Python (python-control) |
|---|---|---|
| introducir una función de transferencia | `tf(num, den)` | `control.tf(num, den)` |
| cerrar el lazo | `feedback(C*P, 1)` | `control.feedback(C*P, 1)` |
| respuesta temporal (escalón) | `step` | `control.step_response` |
| diagrama de Bode | `bode` | `control.bode_plot` |
| diagrama de Nyquist | `nyquist` | `control.nyquist_plot` |
| diagrama de Nichols | `nichols` | `control.nichols_plot` |
| lugar de las raíces | `rlocus` | `control.root_locus` |
| márgenes de estabilidad | `margin` | `control.margin` |
| polos y ceros | `pole`, `zero` | `control.poles`, `control.zeros` |
| sintonía automática | `pidtune`, PID Tuner | — |
| diseño interactivo | Control System Designer | `control.sisotool` |

<a id="tab-features-sigmaomega-functions-matlab"></a>**Tabla E.3** Las funciones de SigmaOmega y las funciones de MATLAB y de Python

## Apéndice F. Referencias

Las obras citadas en el texto y libros para seguir estudiando; el texto las cita como [número]. Los libros de texto [1]–[4] cubren el control clásico en conjunto, y [5] el control PID en profundidad. [21]–[33] son los productos, artículos y páginas web de las herramientas comparadas en el apéndice [E](#apéndice-e-comparación-con-otras-herramientas), y [34]–[36] las fuentes de la aproximación de Padé del retardo, el diagrama de Nichols y el controlador PID de dos grados de libertad.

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
21. MathWorks, *Control System Toolbox*, <https://www.mathworks.com/products/control.html> (consultado el 2 de diciembre de 2026).
22. MathWorks, *MATLAB Online Versions*, <https://www.mathworks.com/products/matlab-online/matlab-online-versions.html> (consultado el 2 de diciembre de 2026).
23. MathWorks, *MATLAB Grader*, <https://www.mathworks.com/products/matlab-grader.html> (consultado el 2 de diciembre de 2026).
24. GNU Octave project, *GNU Octave*, <https://octave.org> (consultado el 2 de diciembre de 2026).
25. GNU Octave project, *Control package for GNU Octave*, <https://gnu-octave.github.io/pkg-control/> (consultado el 2 de diciembre de 2026).
26. P. Benner, V. Mehrmann, V. Sima, S. Van Huffel and A. Varga, "SLICOT — A subroutine library in systems and control theory," in *Applied and Computational Control, Signals, and Circuits*, vol. 1, pp. 505–546, Birkhäuser, 1999.
27. python-control developers, *Python Control Systems Library*, <https://python-control.org> (consultado el 2 de diciembre de 2026).
28. JuliaControl, *ControlSystems.jl Manual*, <https://juliacontrol.github.io/ControlSystems.jl/> (consultado el 2 de diciembre de 2026).
29. Dassault Systèmes, *Scilab and Xcos*, <https://www.scilab.org> (consultado el 2 de diciembre de 2026).
30. Wolfram Research, *Wolfram Control Systems*, <https://www.wolfram.com/language/core-areas/controls/> (consultado el 2 de diciembre de 2026).
31. Wolfram Research, *Wolfram Demonstrations Project*, <https://demonstrations.wolfram.com> (consultado el 2 de diciembre de 2026).
32. Calerga, *Sysquake*, <https://calerga.com> (consultado el 2 de diciembre de 2026).
33. B. Messner, D. Tilbury and R. Hill, *Control Tutorials for MATLAB and Simulink*, <https://ctms.engin.umich.edu/CTMS/> (consultado el 2 de diciembre de 2026).
34. H. Padé, "Sur la représentation approchée d'une fonction par des fractions rationnelles," *Annales scientifiques de l'École Normale Supérieure*, sér. 3, vol. 9, suppl., pp. 3–93, 1892.
35. H. M. James, N. B. Nichols and R. S. Phillips (eds.), *Theory of Servomechanisms*, MIT Radiation Laboratory Series, vol. 25, McGraw-Hill, 1947.
36. M. Araki and H. Taguchi, "Two-degree-of-freedom PID controllers," *International Journal of Control, Automation, and Systems*, vol. 1, no. 4, pp. 401–411, 2003.
