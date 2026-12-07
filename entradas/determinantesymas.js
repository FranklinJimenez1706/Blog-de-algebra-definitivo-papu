

contenidoEntrada = `
<h2>¿Qué es un determinante?</h2>
<p>El <b>determinante</b> es un solo número que se calcula a partir de una matriz <b>cuadrada</b>. Se escribe det(A) o |A| y te dice si la matriz tiene inversa: <b>si es 0, no la tiene</b>.</p>
<ul>
  <li>Las barras | | aquí no son valor absoluto: un determinante puede ser negativo.</li>
  <li>Solo existe para matrices cuadradas (2 × 2, 3 × 3, 4 × 4, …).</li>
</ul>

<h2>Determinante de 2 × 2</h2>
<p>Diagonal principal menos diagonal secundaria.</p>
<pre>| a  b |
| c  d |  =  ad − bc</pre>
<h3>Ejemplo 1 (fácil)</h3>
<pre>| 3  2 |
| 1  4 |  =  (3)(4) − (2)(1) = 12 − 2 = 10</pre>
<h3>Ejemplo 2 (medio)</h3>
<pre>| −2   5 |
|  3  −1 |  =  (−2)(−1) − (5)(3) = 2 − 15 = −13</pre>
<h3>Ejemplo 3 (difícil)</h3>
<pre>| 6  4 |
| 3  2 |  =  (6)(2) − (4)(3) = 12 − 12 = 0</pre>
<p>Determinante 0: no tiene inversa. El renglón 1 es el doble del renglón 2.</p>

<h2>¿Qué significa? El determinante mide áreas</h2>
<p>Cuando aplicas una matriz a una figura, el <b>área se multiplica por el determinante</b>. Con A = [[2, 0], [0, 3]], un cuadrado de área 1 se convierte en un rectángulo de área 6.</p>
<table>
<tr><th>Si det(A) es…</th><th>La figura…</th></tr>
<tr><td>Mayor que 1</td><td>crece</td></tr>
<tr><td>Entre 0 y 1</td><td>se encoge</td></tr>
<tr><td>Negativo</td><td>se voltea como en un espejo</td></tr>
<tr><td>Cero</td><td>se aplasta en una línea o un punto: se pierde información</td></tr>
</table>
<p>Por eso un determinante 0 no tiene inversa: lo aplastado ya no se puede "desaplastar".</p>

<h2>Regla de Sarrus (solo 3 × 3)</h2>
<p>Copia las dos primeras filas abajo. Suma los productos de las 3 diagonales que bajan y resta los productos de las 3 diagonales que suben.</p>
<pre>| a  b  c |
| d  e  f |
| g  h  i |
-----------
| a  b  c |
| d  e  f |

(+) a·e·i + d·h·c + g·b·f
(−) g·e·c + a·h·f + d·b·i

det(A) = (aei + dhc + gbf) − (gec + ahf + dbi)</pre>
<p><b>Cuidado:</b> Sarrus no funciona para 4 × 4 ni más grandes. Para esas se usan los cofactores.</p>
<h3>Ejemplo 1 (fácil)</h3>
<pre>A = [1 2 3]
    [0 1 4]
    [5 6 0]</pre>
<ol>
  <li>Bajan: (1)(1)(0) + (0)(6)(3) + (5)(2)(4) = 0 + 0 + 40 = 40</li>
  <li>Suben: (5)(1)(3) + (1)(6)(4) + (0)(2)(0) = 15 + 24 + 0 = 39</li>
  <li>Resta: 40 − 39</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 1</code></p>
<h3>Ejemplo 2 (medio)</h3>
<pre>A = [2 -1  3]
    [1  4 -2]
    [0  5  1]</pre>
<ol>
  <li>Bajan: (2)(4)(1) + (1)(5)(3) + (0)(−1)(−2) = 8 + 15 + 0 = 23</li>
  <li>Suben: (0)(4)(3) + (2)(5)(−2) + (1)(−1)(1) = 0 − 20 − 1 = −21</li>
  <li>Resta: 23 − (−21) = 23 + 21</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 44</code></p>
<p><b>El error más común:</b> olvidar que restas toda la suma de las que suben. Si esa suma es negativa, el signo cambia.</p>
<h3>Ejemplo 3 (difícil)</h3>
<pre>A = [1 2 3]
    [4 5 6]
    [7 8 9]</pre>
<ol>
  <li>Bajan: (1)(5)(9) + (4)(8)(3) + (7)(2)(6) = 45 + 96 + 84 = 225</li>
  <li>Suben: (7)(5)(3) + (1)(8)(6) + (4)(2)(9) = 105 + 48 + 72 = 225</li>
  <li>Resta: 225 − 225</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 0</code>, no tiene inversa.</p>
<p>¿Por qué? El renglón 3 se puede armar con los otros dos: 2·R₂ − R₁ = (7, 8, 9). Ese renglón no aporta información nueva.</p>
<h3>Sarrus en código</h3>
<pre><code>def det2(M):
    return M[0][0] * M[1][1] - M[0][1] * M[1][0]

def sarrus(M):
    (a, b, c), (d, e, f), (g, h, i) = M
    bajan = a*e*i + d*h*c + g*b*f
    suben = g*e*c + a*h*f + d*b*i
    return bajan - suben

print(sarrus([[2, -1, 3], [1, 4, -2], [0, 5, 1]]))   # 44</code></pre>
<p>El código es exactamente la regla: si sabes hacerlo en papel, sabes programarlo.</p>

<h2>Método de cofactores</h2>
<p>Elige <b>un renglón o una columna</b>. Multiplica cada elemento por su cofactor y suma. Funciona para cualquier tamaño.</p>
<ol>
  <li><b>Menor</b> M<sub>ij</sub>: el determinante que queda al tachar el renglón i y la columna j.</li>
  <li><b>Cofactor</b> C<sub>ij</sub> = (−1)<sup>i+j</sup> · M<sub>ij</sub>: el menor con el signo del tablero.</li>
</ol>
<pre>Tablero de signos:
[+ − +]
[− + −]
[+ − +]

det(A) = a_i1·C_i1 + a_i2·C_i2 + … + a_in·C_in</pre>
<p><b>Truco:</b> elige el renglón o columna con más ceros. Cada cero es un cofactor que no tienes que calcular.</p>
<h3>Ejemplo 1 (fácil)</h3>
<p>Misma matriz del Ejemplo 2 de Sarrus. La columna 1 tiene un cero:</p>
<pre>A = [2 -1  3]
    [1  4 -2]
    [0  5  1]</pre>
<ol>
  <li>a₁₁ = 2, signo +: tacha renglón 1 y columna 1 → |[[4, −2], [5, 1]]| = 4 + 10 = 14</li>
  <li>a₂₁ = 1, signo −: tacha renglón 2 y columna 1 → |[[−1, 3], [5, 1]]| = −1 − 15 = −16</li>
  <li>a₃₁ = 0: no se calcula</li>
  <li>Suma: (2)(14) + (1)(−1)(−16) + 0 = 28 + 16</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 44</code>, el mismo que con Sarrus.</p>
<h3>Ejemplo 2 (medio)</h3>
<pre>A = [3 0  2]
    [2 0 -2]
    [0 1  1]</pre>
<p>La columna 2 tiene dos ceros: solo hay que calcular un cofactor.</p>
<ol>
  <li>a₃₂ = 1, posición (3, 2) → signo (−1)<sup>3+2</sup> = −</li>
  <li>Tacha renglón 3 y columna 2: |[[3, 2], [2, −2]]| = −6 − 4 = −10</li>
  <li>Cofactor: C₃₂ = −(−10) = 10</li>
  <li>det(A) = (1)(10)</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 10</code></p>
<h3>Ejemplo 3 (difícil): una 4 × 4</h3>
<pre>A = [1 0 2 0]
    [3 1 0 1]
    [0 2 1 0]
    [1 0 0 2]</pre>
<p>El renglón 1 tiene dos ceros: solo calculas C₁₁ y C₁₃ (los dos con signo +).</p>
<ol>
  <li>C₁₁: tacha R1 y C1 → |[[1, 0, 1], [2, 1, 0], [0, 0, 2]]| = 2</li>
  <li>C₁₃: tacha R1 y C3 → |[[3, 1, 1], [0, 2, 0], [1, 0, 2]]| = 10</li>
  <li>det(A) = (1)(2) + (2)(10) = 2 + 20</li>
</ol>
<p><b>Resultado:</b> <code>det(A) = 22</code></p>
<p>Cada 3 × 3 que sale lo resuelves con Sarrus o con cofactores otra vez. Una 4 × 4 se convierte en varias 3 × 3.</p>

<h2>Propiedades que te ahorran trabajo</h2>
<table>
<tr><th>Si la matriz…</th><th>Entonces det(A)…</th></tr>
<tr><td>Tiene un renglón (o columna) de ceros</td><td>= 0</td></tr>
<tr><td>Tiene dos renglones iguales o proporcionales</td><td>= 0</td></tr>
<tr><td>Es triangular (o diagonal)</td><td>= producto de la diagonal</td></tr>
<tr><td>Intercambias dos renglones</td><td>cambia de signo</td></tr>
<tr><td>Multiplicas un renglón por k</td><td>se multiplica por k</td></tr>
<tr><td>Transpones</td><td>no cambia: det(Aᵀ) = det(A)</td></tr>
<tr><td>Multiplicas dos matrices</td><td>det(AB) = det(A)·det(B)</td></tr>
</table>
<p>Ejemplo: |[[2, 5, −1], [0, 3, 4], [0, 0, 6]]| = (2)(3)(6) = 36. Es triangular, no hace falta Sarrus.</p>

<h2>Resumen</h2>
<table>
<tr><th>Método</th><th>Sirve para</th><th>Cómo</th></tr>
<tr><td>2 × 2</td><td>Solo 2 × 2</td><td>ad − bc</td></tr>
<tr><td>Sarrus</td><td>Solo 3 × 3</td><td>Copia 2 filas: bajan (+) menos suben (−)</td></tr>
<tr><td>Cofactores</td><td>Cualquier tamaño</td><td>Elemento × cofactor sobre una fila o columna</td></tr>
</table>
<p>Si det(A) = 0: la matriz no tiene inversa, aplasta las figuras y su sistema de ecuaciones no tiene solución única.</p>

<section/> `;
