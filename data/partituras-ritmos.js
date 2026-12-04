// ============================================================
//  SECCIÓN 4: las 6 partituras (A a F), de 2 compases de 4 tiempos
//  Figuras posibles: 'negra', 'corcheas', 'semicorcheas', 'silencio'
//   - bpm: velocidad
//   - patrones: los 8 tiempos de cada partitura, en orden
//   - orden: qué partitura suena en cada número (el 1.º es el número 1, etc.)
//  Los alumnos ven las partituras y escuchan los números, pero no se
//  les muestra el orden: lo anotan en su hoja.
// ============================================================
window.Musica=window.Musica||{};
window.Musica.partituras={
 bpm:76,
 patrones:{
  A:['negra','negra','corcheas','silencio','semicorcheas','negra','corcheas','negra'],
  B:['corcheas','negra','silencio','negra','negra','semicorcheas','corcheas','silencio'],
  C:['negra','semicorcheas','negra','silencio','corcheas','corcheas','negra','semicorcheas'],
  D:['silencio','negra','corcheas','semicorcheas','negra','silencio','corcheas','negra'],
  E:['semicorcheas','corcheas','silencio','negra','corcheas','negra','silencio','semicorcheas'],
  F:['corcheas','silencio','negra','semicorcheas','semicorcheas','negra','corcheas','silencio']
 },
 orden:['D','A','F','C','B','E']
};
