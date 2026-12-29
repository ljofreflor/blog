export type BloqueEnsayo =
  | { tipo: "parrafo" | "titulo" | "codigo"; texto: string }
  | { tipo: "enlace"; texto: string; url: string }

export type Ensayo = {
  slug: string
  titulo: string
  fecha: string
  resumen: string
  parrafos: string[]
  bloques?: BloqueEnsayo[]
}

/** Textos publicados al integrar sus respectivos cambios en main. */
export const ensayos: Ensayo[] = [
  {
    "slug": "hola-mundo-lean",
    "titulo": "Hola, mundo en Lean",
    "fecha": "2026-12-28",
    "resumen": "De aprender a leer una prueba formal a construir una biblioteca de resultados matemáticos reutilizables: un primer ejemplo con el Lasso adaptativo.",
    "parrafos": [],
    "bloques": [
      {
        "tipo": "parrafo",
        "texto": "Vengo de la ingeniería de software. Mi interés por Lean nació de una pregunta bastante natural: ¿podemos someter un paper matemático a algo parecido al desarrollo dirigido por pruebas? Si ya tenemos un argumento escrito en LaTeX, una IA puede ayudarnos a expresarlo en otro lenguaje, pero necesitamos distinguir muy bien una traducción plausible de una demostración formal."
      },
      {
        "tipo": "titulo",
        "texto": "1. El primer programa y la primera proposición"
      },
      {
        "tipo": "codigo",
        "texto": "#eval \"Hola, mundo\"\n#check Nat\n#check Nat.add_comm"
      },
      {
        "tipo": "parrafo",
        "texto": "#eval evalúa una expresión; #check muestra su tipo. Nat es el tipo de los números naturales. Nat.add_comm es el nombre de un teorema de la biblioteca de Lean, no una palabra reservada. La diferencia es importante: empezamos a reconocer qué pertenece al lenguaje y qué son nombres de objetos matemáticos."
      },
      {
        "tipo": "codigo",
        "texto": "theorem suma_cero (n : Nat) : n + 0 = n := by\n  rfl"
      },
      {
        "tipo": "parrafo",
        "texto": "theorem introduce una declaración; suma_cero es el nombre que elegimos. (n : Nat) declara una variable n de tipo Nat. El segundo : separa los parámetros de la proposición que queremos demostrar. := introduce la prueba. by abre un bloque de tácticas, y rfl pide resolver la meta mediante reflexividad: en este caso, n + 0 y n se reducen a la misma expresión por las definiciones. No es una búsqueda general de teoremas."
      },
      {
        "tipo": "titulo",
        "texto": "2. Reutilizar una demostración"
      },
      {
        "tipo": "codigo",
        "texto": "theorem suma_conmutativa (n m : Nat) : n + m = m + n := by\n  exact Nat.add_comm n m"
      },
      {
        "tipo": "parrafo",
        "texto": "Esta vez no hemos usado rfl. exact proporciona una prueba que debe tener el tipo de la meta. Nat.add_comm ya contiene una demostración general de la conmutatividad; n y m son los argumentos con que la instanciamos. Un paper nuevo puede hacer algo semejante con los resultados de un paper anterior."
      },
      {
        "tipo": "codigo",
        "texto": "-- Descomentar esta línea debe producir un error:\n-- example : (2 : Nat) + 2 = 5 := by decide\n\nexample : (2 : Nat) + 2 ≠ 5 := by\n  decide"
      },
      {
        "tipo": "parrafo",
        "texto": "Lean no está ejecutando un conjunto de casos de prueba para aceptar una igualdad universal. Su núcleo comprueba que el término de prueba tiene el tipo de la proposición. Una analogía con los tests unitarios ayuda a entender el flujo, pero la garantía lógica es distinta."
      },
      {
        "tipo": "titulo",
        "texto": "3. Un paper que queremos reutilizar: el Lasso adaptativo"
      },
      {
        "tipo": "parrafo",
        "texto": "Tomemos un problema de estadística matemática. Fan y Li (2001) desarrollaron las propiedades oracle para verosimilitud penalizada no cóncava; Zou (2006) las estudió para el Lasso adaptativo. El objetivo de una formalización no sería volver a escribir un PDF ni dar por demostradas sus conclusiones, sino construir una biblioteca de resultados que puedan importarse desde investigaciones posteriores."
      },
      {
        "tipo": "parrafo",
        "texto": "En el Lasso adaptativo, la penalización tiene términos wⱼ × |βⱼ|, con pesos no negativos. Antes de formalizar los resultados asintóticos, podemos verificar una propiedad algebraica elemental que aparece al trabajar con esa penalización. Para este ejemplo necesitamos un proyecto Lean con Mathlib, que introduce los reales ℝ y varios lemas útiles. Usaremos Lean 4.37.1 y Mathlib v4.37.1."
      },
      {
        "tipo": "codigo",
        "texto": "import Mathlib.Basic.Real.Basic\n\ntheorem penalizacion_no_negativa (w β : ℝ) (hw : 0 ≤ w) :\n    0 ≤ w * |β| := by\n  exact mul_nonneg hw (abs_nonneg β)"
      },
      {
        "tipo": "parrafo",
        "texto": "Aquí w y β son variables reales, y hw es una hipótesis: una prueba de que w no es negativo. abs_nonneg β prueba que |β| es no negativo. mul_nonneg combina ambas pruebas y entrega la conclusión. Si se elimina hw, la afirmación deja de ser válida para todos los pesos. Se trata de un lema introductorio, no de una demostración de la propiedad oracle."
      },
      {
        "tipo": "titulo",
        "texto": "4. El contrato de un teorema y el control de la biblioteca"
      },
      {
        "tipo": "codigo",
        "texto": "#print axioms suma_cero\n#print axioms suma_conmutativa\n-- En el archivo con Mathlib:\n#print axioms penalizacion_no_negativa"
      },
      {
        "tipo": "parrafo",
        "texto": "sorry permite dejar una prueba pendiente; que Lean acepte un archivo con sorry no significa que el resultado esté demostrado. #print axioms ayuda a auditar los supuestos transitivos del teorema: no debe aparecer sorryAx ni un axioma adicional que se limite a postular lo que queríamos probar. En los ejemplos comprobados con Lean 4.37.1, los dos teoremas sobre Nat no dependen de axiomas y el lema real depende únicamente de propext, Classical.choice y Quot.sound. Hay que leer igualmente el enunciado: un teorema correcto con hipótesis equivocadas no verifica el argumento del paper."
      },
      {
        "tipo": "parrafo",
        "texto": "La siguiente etapa sería formalizar las hipótesis del modelo, la consistencia del estimador inicial, el comportamiento de los pesos y las condiciones sobre λₙ. Solo después podremos abordar la selección consistente del soporte y la distribución asintótica sobre las variables activas. En cada paso mantendría una explicación matemática, la referencia al resultado original y sus dependencias. Una biblioteca muy grande de pruebas verificadas puede perder legibilidad; una demostración verificada no necesariamente es una demostración comprendida."
      },
      {
        "tipo": "titulo",
        "texto": "Código y lecturas"
      },
      {
        "tipo": "enlace",
        "texto": "Archivo de introducción a Lean",
        "url": "https://github.com/ljofreflor/blog/blob/main/examples/HolaMundo.lean"
      },
      {
        "tipo": "enlace",
        "texto": "Lema inicial del Lasso adaptativo (Mathlib)",
        "url": "https://github.com/ljofreflor/blog/blob/main/examples/AdaptiveLassoPrimer.lean"
      },
      {
        "tipo": "enlace",
        "texto": "Theorem Proving in Lean 4",
        "url": "https://lean-lang.org/theorem_proving_in_lean4/"
      },
      {
        "tipo": "enlace",
        "texto": "Fan y Li (2001), Variable Selection via Nonconcave Penalized Likelihood and Its Oracle Properties",
        "url": "https://doi.org/10.1198/016214501753382273"
      },
      {
        "tipo": "enlace",
        "texto": "Zou (2006), The Adaptive Lasso and Its Oracle Properties",
        "url": "https://doi.org/10.1198/016214506000000735"
      }
    ]
  }
]

export function getEnsayos(): Ensayo[] {
  return [...ensayos].sort((a, b) => (a.fecha < b.fecha ? 1 : -1))
}

export function getEnsayo(slug: string): Ensayo | undefined {
  return ensayos.find((ensayo) => ensayo.slug === slug)
}

export function formatearFecha(iso: string): string {
  const fecha = new Date(`${iso}T12:00:00`)
  return new Intl.DateTimeFormat("es", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(fecha)
}
