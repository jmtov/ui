// Clic que el navegador resolvería solo: botón principal, sin modificadores y
// sin abrir otra pestaña. Con un enlace, el resto se deja al navegador.
export function isPlainClick(event: MouseEvent, target?: string): boolean {
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  return !target || target === '_self';
}

// Une las clases que existan (un string vacío en classList lanza en Safari).
export function joinClasses(...names: (string | false | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}
