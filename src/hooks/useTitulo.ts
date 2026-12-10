import { useEffect } from 'react'

/** Cambia el título de la pestaña al entrar a una página. */
export function useTitulo(titulo: string) {
  // useEffect corre después de dibujar: aquí sí se puede tocar algo fuera de React, como document.title.
  useEffect(() => {
    document.title = titulo
  }, [titulo])
}
