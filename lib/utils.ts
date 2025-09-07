// Función simple para combinar clases CSS
export function combineClasses(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Mantener cn para compatibilidad con componentes existentes si es necesario
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return combineClasses(...classes);
}