import { useEffect, useRef } from 'react';

/**
 * Hook de acessibilidade para navegação em SPA (R6):
 * Atualiza o título do separador (document.title) e move o foco para o <h1> da vista ativa.
 */
export function usePageFocus(pageTitle) {
  const headingRef = useRef(null);

  useEffect(() => {
    document.title = `${pageTitle} · Gestão de stock de armazém`;
    headingRef.current?.focus();
  }, [pageTitle]);

  return headingRef;
}
