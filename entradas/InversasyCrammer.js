// Entrada para tu posts.mjs. Pégala dentro de tu arreglo de posts.

contenidoEntrada = `
<h2>Dos métodos más</h2>
<table>
<tr><th>Método</th><th>Usa…</th></tr>
<tr><td>Matriz inversa</td><td>A⁻¹ y multiplicación matricial</td></tr>
<tr><td>Regla de Cramer</td><td>Determinantes</td></tr>
</table>
<p>Los dos necesitan lo mismo: <b>det(A) ≠ 0</b>. Si el determinante es cero, regresas a Gauss para saber si hay infinitas soluciones o ninguna.</p>

<h2>Método de la matriz inversa</h2>
<p>Si AX = B, multiplica los dos lados por A⁻¹ <b>por la izquierda</b>:</p>
<pre>AX = B  ⇒  A⁻¹AX = A⁻¹B  ⇒  IX = A⁻¹B  ⇒  X = A⁻¹B</pre>
<ol>
  <li>Escribe A, X y B.</li>
  <li>Calcula A⁻¹ (fórmula de 2 × 2, o Gauss-Jordan para 3 × 3).</li>
  <li>Multiplica A⁻¹ · B.</li>
</ol>
<p><b>Cuidado:</b> es A⁻¹B, no BA⁻¹. En matrices el orden importa.</p>
<h3>Ejemplo 1 — Inversa (fácil)</h3>
<pre>3x + 5y = 13        A = [3 5]     B = [13]
 x + 2y = 5             [1 2]         [ 5]

A⁻¹ = [ 2 -5]
      [-1  3]

X = A⁻¹B = [ 2 -5][13]   [ 26 − 25]   [1]
           [-1  3][ 5] = [−13 + 15] = [2]</pre>
<p><b>Resultado:</b> <code>(x, y) = (1, 2)</code>. Comprobación: 3 + 10 = 13 y 1 + 4 = 5.</p>
<h3>Inversa de 3 × 3 con Gauss-Jordan</h3>
<p>Pega la identidad a la derecha: [A | I]. Aplica Gauss-Jordan hasta que la izquierda sea I. Lo que quede a la derecha es A⁻¹.</p>
<pre>[1 2 3 | 1 0 0]   R3→R3−5R1   [1  2   3 |  1 0 0]
[0 1 4 | 0 1 0]   ─────────→   [0  1   4 |  0 1 0]
[5 6 0 | 0 0 1]               [0 -4 -15 | -5 0 1]

R1→R1−2R2, R3→R3+4R2:        [1 0 -5 |  1 -2 0]
                              [0 1  4 |  0  1 0]
                              [0 0  1 | -5  4 1]

R1→R1+5R3, R2→R2−4R3:        [1 0 0 | -24  18  5]
                              [0 1 0 |  20 -15 -4]
                              [0 0 1 |  -5   4  1]</pre>
<p>Esta matriz tiene det(A) = 1: por eso la inversa salió sin fracciones.</p>
<h3>Ejemplo 2 — Inversa de 3 × 3 (medio)</h3>
<pre>x + 2y + 3z = 6
     y + 4z = 5
5x + 6y     = 11

X = A⁻¹B = [-24  18  5][ 6]
           [ 20 -15 -4][ 5]
           [ -5   4  1][11]</pre>
<ol>
  <li>x = (−24)(6) + (18)(5) + (5)(11) = −144 + 90 + 55 = 1</li>
  <li>y = (20)(6) + (−15)(5) + (−4)(11) = 120 − 75 − 44 = 1</li>
  <li>z = (−5)(6) + (4)(5) + (1)(11) = −30 + 20 + 11 = 1</li>
</ol>
<p><b>Resultado:</b> <code>(x, y, z) = (1, 1, 1)</code></p>
<h3>Ejemplo 3 — La ventaja de la inversa (difícil)</h3>
<p>Misma matriz A, pero ahora B = (5, 6, 3). No hay que volver a hacer Gauss-Jordan: la inversa ya la tienes.</p>
<pre>X = [-24  18  5][5]   [−120 + 108 + 15]   [ 3]
    [ 20 -15 -4][6] = [ 100 −  90 − 12] = [-2]
    [ -5   4  1][3]   [ −25 +  24 +  3]   [ 2]</pre>
<p><b>Resultado:</b> <code>(x, y, z) = (3, −2, 2)</code></p>
<p>Calcular A⁻¹ cuesta trabajo una vez. Después, resolver para cualquier B es solo una multiplicación. Por eso las computadoras la usan cuando el mismo sistema se resuelve muchas veces, como en cada pixel de una imagen.</p>

<h2>Regla de Cramer</h2>
<p>Cada incógnita es un <b>cociente de determinantes</b>. Abajo siempre va det(A). Arriba va el determinante de A con la columna de esa incógnita reemplazada por B.</p>
<pre>x = det(A_x) / det(A)     y = det(A_y) / det(A)     z = det(A_z) / det(A)</pre>
<ul>
  <li>A_x: cambia la columna 1 por B.</li>
  <li>A_y: cambia la columna 2 por B.</li>
  <li>A_z: cambia la columna 3 por B.</li>
</ul>
<p>Solo funciona si det(A) ≠ 0: no puedes dividir entre cero.</p>
<h3>Ejemplo 1 — Cramer (fácil)</h3>
<pre>2x + 3y = 8
 x −  y = −1

det(A)   = |2  3; 1 -1| = −2 − 3 = −5
det(A_x) = |8  3; -1 -1| = −8 + 3 = −5
det(A_y) = |2  8; 1 -1| = −2 − 8 = −10</pre>
<ol>
  <li>x = −5 / −5 = 1</li>
  <li>y = −10 / −5 = 2</li>
</ol>
<p><b>Resultado:</b> <code>(x, y) = (1, 2)</code>. Comprobación: 2 + 6 = 8 y 1 − 2 = −1.</p>
<h3>Ejemplo 2 — Cramer con 3 × 3 (medio)</h3>
<p>El sistema del Ejemplo 1 de Gauss: mismo sistema, otro método.</p>
<pre>x +  y + z = 6
2x − y + z = 3
x + 2y − z = 2

det(A) = 6 − (−1) = 7

        |6  1  1|            |1  6  1|            |1  1  6|
det(Ax)=|3 -1  1| = 7  det(Ay)=|2  3  1| = 14 det(Az)=|2 -1  3| = 21
        |2  2 -1|            |1  2 -1|            |1  2  2|</pre>
<p><b>Resultado:</b> x = 7/7 = 1 · y = 14/7 = 2 · z = 21/7 = 3, igual que con Gauss.</p>
<p>Cada determinante de 3 × 3 sale con Sarrus. Son <b>cuatro</b> Sarrus por sistema: anota con orden.</p>
<h3>Ejemplo 3 — Cramer (difícil)</h3>
<p>El sistema del Ejemplo 2 de Gauss:</p>
<pre> 2x + y − z = 8
−3x − y + 2z = −11
−2x + y + 2z = −3

det(A) = |  2  1 -1|
         | -3 -1  2| = −1
         | -2  1  2|</pre>
<ol>
  <li>Sarrus de A: bajan −4 − 4 + 3 = −5 · suben −2 + 4 − 6 = −4 → −5 − (−4) = −1</li>
  <li>Con el mismo procedimiento: det(A_x) = −2, det(A_y) = −3, det(A_z) = 1</li>
  <li>x = −2/−1 = 2 · y = −3/−1 = 3 · z = 1/−1 = −1</li>
</ol>
<p><b>Resultado:</b> <code>(x, y, z) = (2, 3, −1)</code></p>
<p>Con un determinante negativo, cuida los signos al dividir.</p>

<h2>¿Qué método uso?</h2>
<table>
<tr><th>Método</th><th>Ventaja</th><th>Desventaja</th><th>Úsalo cuando…</th></tr>
<tr><td>Gauss</td><td>Pocas operaciones</td><td>Sustituir al final</td><td>Resuelves a mano un sistema</td></tr>
<tr><td>Gauss-Jordan</td><td>La solución se lee directo</td><td>Más operaciones</td><td>Programas o sacas inversas</td></tr>
<tr><td>Matriz inversa</td><td>Reutilizas A⁻¹</td><td>Calcularla cuesta</td><td>Mismo A, muchos B</td></tr>
<tr><td>Cramer</td><td>Calculas una sola incógnita</td><td>Muchos determinantes</td><td>Solo necesitas x, o es 2 × 2</td></tr>
</table>
<p>Si det(A) = 0, ni la inversa ni Cramer sirven. <b>Gauss siempre funciona</b>, y además te dice si hay infinitas soluciones o ninguna.</p>

<h2>Ecuaciones cuadráticas</h2>
<p>Una ecuación cuadrática (o de segundo grado) tiene la forma <b>ax² + bx + c = 0</b> con a ≠ 0. Puede tener dos soluciones, una o ninguna real. Ya no es un sistema lineal porque aparece x².</p>
<table>
<tr><th>Método</th><th>Cuándo conviene</th></tr>
<tr><td>Despeje directo</td><td>No hay término en x (b = 0)</td></tr>
<tr><td>Factorización</td><td>Se ve un factor común o un trinomio que sabes factorizar</td></tr>
<tr><td>Fórmula general</td><td>Siempre funciona</td></tr>
</table>

<h3>Despeje directo</h3>
<p>Si b = 0, despeja x² y saca raíz cuadrada. <b>No olvides el ±</b>: hay dos números que elevados al cuadrado dan lo mismo.</p>
<p><b>Ejemplo 1 (fácil):</b> x² − 49 = 0</p>
<pre>x² = 49 → x = ±√49 → x = 7, x = −7</pre>
<p><b>Ejemplo 2 (medio):</b> 3x² − 75 = 0</p>
<pre>3x² = 75 → x² = 25 → x = 5, x = −5</pre>
<p><b>Ejemplo 3 (difícil):</b> 2x² + 18 = 0</p>
<pre>2x² = −18 → x² = −9 → x = ±√−9 → x = 3i, x = −3i</pre>
<p>Sin solución real, pero sí compleja.</p>

<h3>Factorización</h3>
<p>Si el producto de dos factores es cero, <b>al menos uno de ellos es cero</b>. Factoriza, iguala cada factor a cero y despeja.</p>
<p><b>Ejemplo 1 (fácil):</b> 2x² + 6x = 0 (factor común)</p>
<pre>2x(x + 3) = 0 → 2x = 0 o x + 3 = 0 → x = 0, x = −3</pre>
<p><b>Ejemplo 2 (medio):</b> x² − 5x − 14 = 0 (trinomio x² + bx + c)</p>
<pre>Dos números que multiplicados den −14 y sumados −5: −7 y +2
(x − 7)(x + 2) = 0 → x = 7, x = −2</pre>
<p><b>Ejemplo 3 (difícil):</b> x² − 6x + 9 = 0 (trinomio cuadrado perfecto)</p>
<pre>(x − 3)² = 0 → x = 3   (una sola solución, repetida)</pre>

<h3>Fórmula general</h3>
<p>Funciona siempre. Identifica a, b y c (con su signo) y sustituye:</p>
<pre>x = (−b ± √(b² − 4ac)) / (2a)</pre>
<p>El <b>discriminante</b> D = b² − 4ac te dice qué esperar antes de terminar:</p>
<table>
<tr><th>Si D…</th><th>Soluciones</th></tr>
<tr><td>&gt; 0</td><td>Dos soluciones reales distintas</td></tr>
<tr><td>= 0</td><td>Una solución real (repetida)</td></tr>
<tr><td>&lt; 0</td><td>Dos soluciones complejas conjugadas</td></tr>
</table>
<p><b>Ejemplo 1 (fácil):</b> 2x² − 7x + 3 = 0 → a = 2, b = −7, c = 3</p>
<pre>D = 49 − 24 = 25 → x = (7 ± 5) / 4 → x = 3, x = 1/2</pre>
<p><b>Ejemplo 2 (medio):</b> x² − 6x + 9 = 0 → a = 1, b = −6, c = 9</p>
<pre>D = 36 − 36 = 0 → x = 6 / 2 → x = 3   (igual que factorizando)</pre>
<p><b>Ejemplo 3 (difícil):</b> x² + 2x + 5 = 0 → a = 1, b = 2, c = 5</p>
<pre>D = 4 − 20 = −16 → x = (−2 ± √−16) / 2 = (−2 ± 4i) / 2
x = −1 + 2i, x = −1 − 2i</pre>
<p><b>El error más común:</b> b = −7 entra a la fórmula como −b = +7, y b² = (−7)² = +49. Siempre usa paréntesis al sustituir.</p>
<h3>La fórmula general en código</h3>
<p>Python escribe la i como j, igual que en ingeniería.</p>
<pre><code>import cmath

def cuadratica(a, b, c):
    D = b**2 - 4*a*c
    raiz = cmath.sqrt(D)
    return (-b + raiz) / (2*a), (-b - raiz) / (2*a)

print(cuadratica(2, -7, 3))   # (3+0j), (0.5+0j)
print(cuadratica(1, 2, 5))    # (-1+2j), (-1-2j)</code></pre>

<h2>Resumen</h2>
<table>
<tr><th>Tema</th><th>Regla clave</th></tr>
<tr><td>Matriz inversa</td><td>X = A⁻¹B · inversa 3 × 3 con [A | I] → [I | A⁻¹]</td></tr>
<tr><td>Cramer</td><td>x_i = det(A_i) / det(A) · reemplaza la columna por B</td></tr>
<tr><td>Despeje directo</td><td>b = 0 → despeja x² → ±√</td></tr>
<tr><td>Factorización</td><td>Producto igual a cero → cada factor igual a cero</td></tr>
<tr><td>Fórmula general</td><td>x = (−b ± √(b² − 4ac)) / 2a · el discriminante decide</td></tr>
</table>

<section/> `;