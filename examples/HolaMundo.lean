-- Ejecutar: lean examples/HolaMundo.lean
#eval "Hola, mundo"
#check Nat
#check Nat.add_comm

theorem suma_cero (n : Nat) : n + 0 = n := by
  rfl

theorem suma_conmutativa (n m : Nat) : n + m = m + n := by
  exact Nat.add_comm n m

-- Descomentar temporalmente: debe fallar.
-- example : (2 : Nat) + 2 = 5 := by decide

example : (2 : Nat) + 2 ≠ 5 := by
  decide

#print axioms suma_cero
#print axioms suma_conmutativa
