Entrega - Sistema de Cifrado
Integrantes del grupo
Julián Andrés Remolina Zambrano (y Santiago Gómez)

Cómo usar el programa
Primero abrimos el `index.html` en el navegador. Luego oprimimos F12 para sacar la consola. Ahí nos sale el menú y escogemos la opción 1 para meter el archivo `.txt` y que se cifre. Para descifrar usamos la opción 2.

3. Nuestro sistema:
Para no complicarnos, decidimos combinar dos cosas sencillas que daba la guía:
- El Cifrado César (Pieza A) con clave 3.
- Invertir el texto (Pieza C).
Básicamente el programa primero le aplica el César a las letras y después coge todo el texto y lo voltea al revés.

4. Ejemplo a mano:
- Original: HOLA
- Paso 1 (César con clave 3): KRND
- Paso 2 (Invertir): DNRK (así queda cifrado).

5. Explicación del código:
- En la Parte 1 tenemos las funciones del César que recorren los grupos buscando la letra para sumarle 3 posiciones.
- También pusimos la función `invertir` que usa `.reverse()` para voltear la palabra.
- En la función `cifrar` llamamos primero al César y luego al Invertir. En `descifrar` lo hacemos al revés.

6. Cómo funciona el programa:
En la parte 3 hay un ciclo `while` para que el menú siga saliendo hasta que uno escriba "3". Se usa `await` para que la página espere a que uno seleccione el archivo sin quedarse trabada. Cuando ya hace el proceso, arma un archivo nuevo y lo descarga automático.

7. Verificación
Hicimos la prueba cifrando un archivo y luego lo desciframos. Abrimos los dos en VS Code, le dimos a "Comparar con seleccionados" y vimos que quedaron igualitos, no marcó ningún error.

8. Por qué es reversible
Porque no estamos borrando nada. El César se devuelve restando la misma clave (-3) y el Invertir se devuelve volviéndolo a voltear. Así recuperamos todas las letras.


10. Preguntas de la Práctica 1:
- archivo.size y texto.length son diferentes porque la letra "ñ" y las que tienen tilde pesan 2 bytes en el computador, pero JavaScript las cuenta como 1.
- La página web no puede leer archivos sola por seguridad. El navegador no la deja entrar a nuestras carpetas si nosotros no le damos permiso con el selector.
- Si le quitamos el `await` a `archivo.text()`, en la variable queda guardada una Promesa (Promise) en vez de guardar el texto real.