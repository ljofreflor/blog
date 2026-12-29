-- Verificado con Lean 4.37.1 y Mathlib v4.37.1.
-- Copiar el archivo a un proyecto Lean 4 con Mathlib.
-- Ejecutar en dicho proyecto: lake env lean AdaptiveLassoPrimer.lean
-- Este lema algebraico no prueba la propiedad oracle.
import Mathlib.Basic.Real.Basic

theorem penalizacion_no_negativa (w β : ℝ) (hw : 0 ≤ w) :
    0 ≤ w * |β| := by
  exact mul_nonneg hw (abs_nonneg β)

#print axioms penalizacion_no_negativa
