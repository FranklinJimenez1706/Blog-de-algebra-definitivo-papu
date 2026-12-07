contenidoEntrada = `

<h2>¿Por qué matrices?</h2>
<p>Cada foto en tu pantalla es una tabla de números: un número por pixel
(0 = negro, 255 = blanco). Una <b>matriz</b> son números acomodados en
<b>renglones</b> y <b>columnas</b>. Si sabes operar matrices, sabes editar
imágenes, mover personajes en un videojuego y resolver sistemas de ecuaciones.</p>
<pre>
  0    0  255  255    0    0
  0  255  255  255  255    0
255  255  255  255  255  255
  0  255    0    0  255    0
  0  255    0    0  255    0</pre>
<h2>¿Qué es una matriz?</h2>
<p>Una matriz de orden <b>m × n</b> tiene m renglones y n columnas. Cada elemento
se nombra a<sub>ij</sub>: renglón i, columna j. El orden siempre se dice
<b>renglones × columnas</b>.</p>
<pre>A = [ 1  2  3 ]      orden 2 × 3,  a₂₃ = 6
    [ 4  5  6 ]</pre>
<pre><code>A = [[1, 2, 3],
     [4, 5, 6]]
print(A[1][2])   # 6 → renglón 2, columna 3 </code></pre>
<h2>Tipos de matrices por su forma</h2>
<ul>
  <li><b>Renglón</b> (1 × n): <code>[ 3  −1  7 ]</code></li>
  <li><b>Columna</b> (m × 1): un solo renglón "parado", por ejemplo [2, 0, 5] en vertical.</li>
  <li><b>Cuadrada</b> (n × n): mismo número de renglones y columnas.</li>
  <li><b>Rectangular</b> (m × n, m ≠ n): cualquiera que no sea cuadrada.</li>
</ul>
<h2>Tipos de matrices cuadradas especiales</h2>
<p>La <b>diagonal principal</b> va de la esquina superior izquierda a la inferior
derecha: a₁₁, a₂₂, a₃₃, …</p>
<ul>
  <li><b>Nula:</b> todos sus elementos son cero.</li>
  <li><b>Diagonal:</b> todo es cero fuera de la diagonal principal.</li>
  <li><b>Escalar:</b> diagonal con el mismo número repetido.</li>
  <li><b>Identidad (I):</b> diagonal de puros 1. Es el "1" de las matrices.</li>
  <li><b>Triangular superior:</b> ceros debajo de la diagonal.</li>
  <li><b>Triangular inferior:</b> ceros arriba de la diagonal.</li>
  <li><b>Simétrica:</b> la diagonal funciona como espejo: a<sub>ij</sub> = a<sub>ji</sub>.</li>
</ul>
<pre>Diagonal        Escalar        Identidad
[4  0  0]       [5 0 0]        [1 0 0]
[0 -1  0]       [0 5 0]        [0 1 0]
[0  0  7]       [0 0 5]        [0 0 1]

Triangular sup.   Triangular inf.   Simétrica
[2  5 -1]         [ 2 0 0]          [1  7  3]
[0  3  4]         [ 5 3 0]          [7  4 -5]
[0  0  6]         [-1 4 6]          [3 -5  0]</pre>
<h2>Suma y resta de matrices</h2>
<p>Solo se suman (o restan) matrices del <b>mismo orden</b>, elemento con elemento
(posición ij con posición ij). Una 2×3 <b>no</b> se puede sumar con una 3×2: la
operación no existe (no es que dé cero).</p>
<pre>[a b]   [e f]   [a±e  b±f]
[c d] ± [g h] = [c±g  d±h]</pre>
<h3>Fácil — Suma</h3>
<pre>[1 2]   [5 6]   [1+5  2+6]   [ 6  8]
[3 4] + [7 8] = [3+7  4+8] = [10 12]</pre>
<p>1) Verifica el orden: ambas 2×2 . 2) Suma posición por posición.</p>
<p><b>Resultado:</b> <code>[[6, 8], [10, 12]]</code></p>
<h3>Medio — Resta</h3>
<pre>[3 -1  0]   [ 1 2 -3]   [3-1     -1-2   0-(-3)]
[2  5 -4] - [-2 0  6] = [2-(-2)  5-0    -4-6  ]</pre>
<p>Cuidado al restar negativos: <code>0 − (−3) = +3</code>.</p>
<p><b>Resultado:</b> <code>[[2, -3, 3], [4, 5, -10]]</code></p>
<h2>Multiplicación escalar</h2>
<p>Un <b>escalar</b> es un número solo (no una matriz). Multiplicar k·A es multiplicar
<b>cada elemento</b> de A por k.</p>
<pre>  [ 2 -1]   [ 6 -3]
3 [ 0  4] = [ 0 12]</pre>
<p><b>En una imagen:</b> multiplicar los pixeles por 1.5 la aclara; por 0.5 la oscurece.
Eso es el control de brillo.</p>
<h3>Difícil — Combinación 2A − 3B</h3>
<pre>A = [ 1 4]     B = [2 -1]
    [-2 3]         [0  1]</pre>
<p>1) Escalar primero: <code>2A = [[2, 8], [-4, 6]]</code> y
<code>3B = [[6, -3], [0, 3]]</code>.</p>
<p>2) Resta elemento con elemento:</p>
<pre>2A − 3B = [ 2−6    8−(−3)]
          [−4−0    6−3   ]</pre>
<p><b>Resultado:</b> <code>[[-4, 11], [-4, 3]]</code></p>
<p>Igual que en álgebra: primero las multiplicaciones, después sumas y restas.</p>
<h2>Matriz transpuesta</h2>
<p>La transpuesta Aᵀ convierte los <b>renglones en columnas</b>. Si A es m × n,
Aᵀ es n × m y (Aᵀ)<sub>ij</sub> = a<sub>ji</sub>. Una matriz es <b>simétrica</b>
si Aᵀ = A.</p>
<pre>A = [1 2 3]      Aᵀ = [1 4]
    [4 5 6]           [2 5]
              [3 6]</pre>
<p><b>En una imagen:</b> transponer la refleja sobre su diagonal. Combinada con un
volteo horizontal, la gira 90°.</p>
<h2>Multiplicación matricial</h2>
<p><b>Renglón por columna:</b> el elemento ij del resultado sale de multiplicar el
renglón i de A por la columna j de B, término a término, y sumar.</p>
<p><b>¿Se puede multiplicar?</b> Las columnas de A deben ser iguales a los renglones de B.
Los números de afuera dan el tamaño del resultado.</p>
<pre>   A         B          A·B
(2 × 3) · (3 × 2) = (2 × 2)
     └───┬───┘
    iguales </pre>
<p>No es multiplicar posición por posición (1·5, 2·6, …): eso <b>no</b> es la
multiplicación matricial.</p>
<h3>Fácil</h3>
<pre>[1 2] [5 6]   [1·5+2·7  1·6+2·8]   [19 22]
[3 4] [7 8] = [3·5+4·7  3·6+4·8] = [43 50]</pre>
<ol>
  <li>Renglón 1 × columna 1: 5 + 14 = 19</li>
  <li>Renglón 1 × columna 2: 6 + 16 = 22</li>
  <li>Renglón 2 × columna 1: 15 + 28 = 43</li>
  <li>Renglón 2 × columna 2: 18 + 32 = 50</li>
</ol>
<p><b>Resultado:</b> <code>[[19, 22], [43, 50]]</code></p>
<h3>Medio</h3>
<pre>A = [ 1 0 2]  (2×3)     B = [3 1]  (3×2)     → AB es 2 × 2
    [-1 3 1]                [2 1]
                [1 0]</pre>
<ol>
  <li>c₁₁ = (1)(3) + (0)(2) + (2)(1) = 5</li>
  <li>c₁₂ = (1)(1) + (0)(1) + (2)(0) = 1</li>
  <li>c₂₁ = (−1)(3) + (3)(2) + (1)(1) = 4</li>
  <li>c₂₂ = (−1)(1) + (3)(1) + (1)(0) = 2</li>
</ol>
<p><b>Resultado:</b> <code>AB = [[5, 1], [4, 2]]</code></p>
<h2>La identidad</h2>
<p>La identidad es el "1" de las matrices: <b>A·I = I·A = A</b>.</p>
<pre>[ 2 5] [1 0]   [ 2 5]
[-1 3] [0 1] = [-1 3]</pre>
<h2>Matriz inversa (2 × 2)</h2>
<p>La inversa A⁻¹ "deshace" a A: <b>A·A⁻¹ = A⁻¹·A = I</b>. Solo las matrices
cuadradas pueden tener inversa, y no todas la tienen.</p>
<pre>A = [a b]   ⇒   A⁻¹ = 1/(ad − bc) · [ d -b]
    [c d]                            [-c  a]</pre>
<ol>
  <li>Intercambia los de la diagonal principal (a ↔ d).</li>
  <li>Cambia el signo de los otros dos (b, c).</li>
  <li>Divide todo entre ad − bc.</li>
</ol>
<p>Si <b>ad − bc = 0</b>, no hay inversa. Ese número es el <b>determinante</b>.</p>
<h3>Fácil</h3>
<pre>A = [3 5]    ad − bc = (3)(2) − (5)(1) = 1
    [1 2]</pre>
<p><b>Resultado:</b> <code>A⁻¹ = [[2, -5], [-1, 3]]</code></p>
<p>Comprobación:</p>
<pre>[3 5] [ 2 -5]   [6−5   −15+15]   [1 0]
[1 2] [-1  3] = [2−2    −5+6 ] = [0 1] </pre>
<h3>Medio</h3>
<pre>A = [4 7]    ad − bc = 24 − 14 = 10
    [2 6]

A⁻¹ = 1/10 · [ 6 -7]
 [-2  4]</pre>
<p><b>Resultado:</b> <code>A⁻¹ = [[0.6, -0.7], [-0.2, 0.4]]</code></p>
<p>Comprobación del primer renglón:</p>
<ul>
  <li>(4)(0.6) + (7)(−0.2) = 2.4 − 1.4 = 1 </li>
  <li>(4)(−0.7) + (7)(0.4) = −2.8 + 2.8 = 0 </li>
</ul>
<p>Si ad − bc no es 1, la inversa casi siempre trae fracciones. Es normal.</p>
<h3>Difícil — Cuando no hay inversa</h3>
<pre>A = [2 4]    ad − bc = (2)(2) − (4)(1) = 0
    [1 2]</pre>
<p><b>Resultado:</b> A no tiene inversa (tendrías que dividir entre cero).</p>
<p>¿Por qué? El renglón 1 es el doble del renglón 2: la matriz "repite" información
y lo que se pierde no se puede recuperar. En imágenes, una transformación sin inversa
aplasta la imagen y ya no hay forma de deshacerla.</p>
<h2>Resumen</h2>
<table>
<tr><th>Operación</th><th>Condición</th><th>Cómo se hace</th></tr>
<tr><td>Suma / resta</td><td>Mismo orden</td><td>Elemento con elemento</td></tr>
<tr><td>Escalar kA</td><td>Ninguna</td><td>k por cada elemento</td></tr>
<tr><td>Transpuesta Aᵀ</td><td>Ninguna</td><td>Renglones → columnas</td></tr>
<tr><td>Multiplicación AB</td><td>Columnas de A = renglones de B</td><td>Renglón por columna; AB ≠ BA</td></tr>
<tr><td>Inversa A⁻¹ (2×2)</td><td>Cuadrada y ad − bc ≠ 0</td><td>Intercambia, cambia signos, divide</td></tr>
</table>

<section/>`;