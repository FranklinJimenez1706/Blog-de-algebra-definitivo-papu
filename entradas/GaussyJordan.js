
contenidoEntrada = `

<h2>Sistemas con tres o más incógnitas</h2>
<pre>x +  y + z = 6
2x − y + z = 3
x + 2y − z = 2</pre>
<p>La <b>solución</b> es un conjunto de valores que hace verdaderas <b>todas</b> las ecuaciones a la vez. Aquí es x = 1, y = 2, z = 3.</p>
<p>Comprobación, sustituye en las tres: 1 + 2 + 3 = 6; 2(1) − 2 + 3 = 3; 1 + 2(2) − 3 = 2.</p>

<h2>¿Cuántas soluciones puede tener?</h2>
<p>Cada ecuación con 3 incógnitas es un plano en el espacio. La solución es donde se cruzan todos.</p>
<table>
<tr><th>Tipo de sistema</th><th>Soluciones</th><th>Cómo se ve al resolverlo</th></tr>
<tr><td>Compatible determinado</td><td>Una sola</td><td>Llegas a valores concretos</td></tr>
<tr><td>Compatible indeterminado</td><td>Infinitas</td><td>Aparece un renglón 0 = 0</td></tr>
<tr><td>Incompatible</td><td>Ninguna</td><td>Aparece un renglón imposible, como 0 = 3</td></tr>
</table>
<p>El determinante te avisa: si det(A) ≠ 0, hay una sola solución. Si det(A) = 0, hay infinitas o ninguna.</p>

<h2>Matriz de coeficientes y aumentada</h2>
<p>Un sistema se escribe como <b>AX = B</b>: la matriz de coeficientes A, el vector de incógnitas X y el vector de constantes B.</p>
<pre>[1  1  1] [x]   [6]          [1  1  1 | 6]
[2 -1  1] [y] = [3]          [2 -1  1 | 3]
[1  2 -1] [z]   [2]          [1  2 -1 | 2]
    A      X     B           aumentada [A|B]</pre>
<p>La aumentada pega B a la derecha de A, con una línea en medio. Multiplicar A · X renglón por columna te regresa las ecuaciones originales.</p>
<h3>Cuidado al armar la aumentada</h3>
<pre>2x + 3z = 7            [2 0  3 | 7]
y − z = 1       →      [0 1 -1 | 1]
x + y = 4              [1 1  0 | 4]</pre>
<ol>
  <li>Ordena las incógnitas igual en todas las ecuaciones: x, y, z.</li>
  <li>Si falta una incógnita, su coeficiente es 0: no la saltes.</li>
  <li>Si la incógnita está sola, su coeficiente es 1 (o −1 si tiene signo menos).</li>
  <li>Las constantes van del lado derecho del igual.</li>
</ol>

<h2>Operaciones elementales de renglón</h2>
<p>Son los únicos tres movimientos permitidos. No cambian la solución del sistema:</p>
<table>
<tr><th>Operación</th><th>Notación</th><th>Ejemplo</th></tr>
<tr><td>Intercambiar dos renglones</td><td>R₁ ↔ R₂</td><td>Poner arriba el renglón que empieza con 1</td></tr>
<tr><td>Multiplicar un renglón por k ≠ 0</td><td>R₂ → (1/3)R₂</td><td>Convertir un 3 en 1</td></tr>
<tr><td>Sumar a un renglón un múltiplo de otro</td><td>R₂ → R₂ − 2R₁</td><td>Hacer un cero</td></tr>
</table>
<p>Es lo mismo que hacías con "suma y resta" de ecuaciones, pero sin escribir las x, y, z.</p>

<h2>Método de Gauss</h2>
<p>Usa operaciones de renglón para dejar la aumentada en <b>forma escalonada</b>: ceros debajo de la diagonal (triangular superior). Luego resuelve de abajo hacia arriba (sustitución hacia atrás).</p>
<pre>[* * * | *]        [* * * | *]
[* * * | *]   →    [0 * * | *]
[* * * | *]        [0 0 * | *]</pre>
<ol>
  <li>Usa el renglón 1 para hacer ceros en la columna 1.</li>
  <li>Usa el renglón 2 para hacer cero en la columna 2.</li>
  <li>El último renglón ya te da z. Sustituye hacia arriba.</li>
</ol>
<h3>Ejemplo 1 — Gauss (fácil)</h3>
<pre>[1  1  1 | 6]   R2→R2−2R1   [1  1  1 |  6]
[2 -1  1 | 3]   R3→R3−R1    [0 -3 -1 | -9]
[1  2 -1 | 2]   ─────────→   [0  1 -2 | -4]

                R3→3R3+R2   [1  1  1 |   6]
                ─────────→  [0 -3 -1 |  -9]
                            [0  0 -7 | -21]</pre>
<p>Sustitución hacia atrás:</p>
<ol>
  <li>Renglón 3: −7z = −21 → z = 3</li>
  <li>Renglón 2: −3y − 3 = −9 → −3y = −6 → y = 2</li>
  <li>Renglón 1: x + 2 + 3 = 6 → x = 1</li>
</ol>
<p><b>Resultado:</b> <code>(x, y, z) = (1, 2, 3)</code></p>
<h3>Ejemplo 2 — Gauss (medio)</h3>
<pre>2x +  y −  z =   8        [ 2  1 -1 |   8]
−3x −  y + 2z = −11        [-3 -1  2 | -11]
−2x +  y + 2z =  −3        [-2  1  2 |  -3]

R2→2R2+3R1, R3→R3+R1:     [2 1 -1 | 8]
                           [0 1  1 | 2]
                           [0 2  1 | 5]

R3→R3−2R2:                 [2 1 -1 | 8]
                           [0 1  1 | 2]
                           [0 0 -1 | 1]</pre>
<ol>
  <li>−z = 1 → z = −1</li>
  <li>y + (−1) = 2 → y = 3</li>
  <li>2x + 3 − (−1) = 8 → 2x = 4 → x = 2</li>
</ol>
<p><b>Resultado:</b> <code>(x, y, z) = (2, 3, −1)</code></p>
<p><b>Truco:</b> 2R₂ + 3R₁ evita fracciones. Multiplica los dos renglones para que el número a eliminar se cancele.</p>
<h3>Ejemplo 3 — Cuando no hay solución (difícil)</h3>
<pre> x +  y +  z =  2        [1 1 1 |  2]
 x + 2y + 3z =  5        [1 2 3 |  5]
2x + 3y + 4z = 10        [2 3 4 | 10]

R2→R2−R1, R3→R3−2R1:    [1 1 1 | 2]
                          [0 1 2 | 3]
                          [0 1 2 | 6]

R3→R3−R2:                [1 1 1 | 2]
                          [0 1 2 | 3]
                          [0 0 0 | 3]</pre>
<p>El último renglón dice 0x + 0y + 0z = 3, o sea 0 = 3. Eso es imposible.</p>
<p><b>Resultado:</b> el sistema es <b>incompatible</b>, no tiene solución.</p>
<p>Si en lugar de 10 la constante fuera 7, el último renglón sería 0 = 0 y habría infinitas soluciones. Revisa siempre el último renglón antes de despejar.</p>

<h2>Método de Gauss-Jordan</h2>
<p>Sigue haciendo ceros también <b>arriba</b> de la diagonal, y convierte cada pivote en 1. Al final, la izquierda es la identidad y la derecha es la solución, sin sustituir nada. A esta forma final se le llama <b>escalonada reducida</b>.</p>
<pre>[* * * | *]        [1 0 0 | x]
[* * * | *]   →    [0 1 0 | y]
[* * * | *]        [0 0 1 | z]</pre>
<h3>Ejemplo 1 — Gauss-Jordan (fácil)</h3>
<p>El mismo sistema del Ejemplo 1 de Gauss, para comparar:</p>
<pre>[1  1  1 | 6]   R2→R2−2R1   [1  1  1 |  6]
[2 -1  1 | 3]   R3→R3−R1    [0 -3 -1 | -9]
[1  2 -1 | 2]   ─────────→   [0  1 -2 | -4]

R2↔R3:                       [1  1  1 |  6]
                             [0  1 -2 | -4]
                             [0 -3 -1 | -9]

R1→R1−R2, R3→R3+3R2:         [1 0  3 |  10]
                             [0 1 -2 |  -4]
                             [0 0 -7 | -21]

R3→−(1/7)R3:                 [1 0  3 | 10]
                             [0 1 -2 | -4]
                             [0 0  1 |  3]

R1→R1−3R3, R2→R2+2R3:        [1 0 0 | 1]
                             [0 1 0 | 2]
                             [0 0 1 | 3]</pre>
<p><b>Resultado:</b> <code>(x, y, z) = (1, 2, 3)</code>, se lee directo de la última columna.</p>
<h3>Ejemplo 2 — Gauss-Jordan (medio)</h3>
<pre> x −  y + 2z = 9
2x +  y −  z = 0
3x + 2y +  z = 7

R2→R2−2R1, R3→R3−3R1:   [1 -1  2 |   9]
                         [0  3 -5 | -18]
                         [0  5 -5 | -20]

R3→(1/5)R3, R2↔R3:      [1 -1  2 |   9]
                         [0  1 -1 |  -4]
                         [0  3 -5 | -18]

R1→R1+R2, R3→R3−3R2:    [1 0  1 |  5]
                         [0 1 -1 | -4]
                         [0 0 -2 | -6]

R3→−(1/2)R3:             [1 0  1 |  5]
                         [0 1 -1 | -4]
                         [0 0  1 |  3]

R1→R1−R3, R2→R2+R3:     [1 0 0 |  2]
                         [0 1 0 | -1]
                         [0 0 1 |  3]</pre>
<p><b>Resultado:</b> <code>(x, y, z) = (2, −1, 3)</code></p>
<p>Dividir el renglón entre 5 antes de usarlo te ahorra fracciones. Busca siempre el pivote más cómodo.</p>
<h3>Ejemplo 3 — Cuatro incógnitas (difícil)</h3>
<pre>w + x + y + z = 10        [1  1  1  1 | 10]
2w + x − y + z = 5        [2  1 -1  1 |  5]
w − x + 2y     = 5        [1 -1  2  0 |  5]
    x + y − z  = 1        [0  1  1 -1 |  1]</pre>
<p>Mismo procedimiento, una columna más. Columna 1 y cambio de renglón para tener pivote 1:</p>
<pre>R2→R2−2R1, R3→R3−R1:   [1  1  1  1 |  10]
                       [0 -1 -3 -1 | -15]
                       [0 -2  1 -1 |  -5]
                       [0  1  1 -1 |   1]

R2↔R4:                 [1  1  1  1 |  10]
                       [0  1  1 -1 |   1]
                       [0 -2  1 -1 |  -5]
                       [0 -1 -3 -1 | -15]</pre>
<p>Columnas 2 y 3, ceros debajo:</p>
<pre>R3→R3+2R2, R4→R4+R2:   [1 1  1  1 |  10]
                       [0 1  1 -1 |   1]
                       [0 0  3 -3 |  -3]
                       [0 0 -2 -2 | -14]

R3→(1/3)R3, R4→R4+2R3: [1 1  1  1 |  10]
                       [0 1  1 -1 |   1]
                       [0 0  1 -1 |  -1]
                       [0 0  0 -4 | -16]</pre>
<p>De abajo hacia arriba: pivote 1 (R4 → −(1/4)R4) y ceros arriba de cada pivote:</p>
<pre>[1 0 0 0 | 1]
[0 1 0 0 | 2]
[0 0 1 0 | 3]
[0 0 0 1 | 4]</pre>
<p><b>Resultado:</b> <code>(w, x, y, z) = (1, 2, 3, 4)</code></p>

<h2>Gauss vs. Gauss-Jordan</h2>
<table>
<tr><th></th><th>Gauss</th><th>Gauss-Jordan</th></tr>
<tr><td>Forma final</td><td>Escalonada (ceros abajo)</td><td>Escalonada reducida (identidad)</td></tr>
<tr><td>Último paso</td><td>Sustitución hacia atrás</td><td>Leer la última columna</td></tr>
<tr><td>Operaciones</td><td>Menos</td><td>Más</td></tr>
<tr><td>Mejor para…</td><td>Resolver a mano rápido</td><td>Programarlo y sacar inversas</td></tr>
</table>
<h3>Gauss-Jordan en código</h3>
<pre><code>def gauss_jordan(M):                       # M: matriz aumentada
    n = len(M)
    for i in range(n):
        p = next(r for r in range(i, n) if M[r][i] != 0)
        M[i], M[p] = M[p], M[i]            # intercambio si el pivote es 0
        M[i] = [v / M[i][i] for v in M[i]] # pivote → 1
        for r in range(n):
            if r != i:                     # ceros arriba y abajo
                M[r] = [a - M[r][i] * b for a, b in zip(M[r], M[i])]
    return [fila[-1] for fila in M]</code></pre>

<h2>Resumen</h2>
<table>
<tr><th>Paso</th><th>Qué haces</th></tr>
<tr><td>1. Ordenar</td><td>Mismas incógnitas en el mismo orden; las que faltan valen 0</td></tr>
<tr><td>2. Aumentada</td><td>[A | B]</td></tr>
<tr><td>3. Operar</td><td>Intercambiar, multiplicar por k ≠ 0, sumar múltiplos</td></tr>
<tr><td>4a. Gauss</td><td>Ceros abajo, luego sustitución hacia atrás</td></tr>
<tr><td>4b. Gauss-Jordan</td><td>Identidad a la izquierda, solución a la derecha</td></tr>
<tr><td>5. Revisar</td><td>0 = número: sin solución · 0 = 0: infinitas</td></tr>
<tr><td>6. Comprobar</td><td>Sustituye en todas las ecuaciones originales</td></tr>
</table>

<section/> `;