import { useContext } from 'react';
import { DailyReportContext } from '../context/DailyReportContext';

/**
 * useDailyReport - Hook customizado para gerenciar o estado do formulário RDO
 * 
 * Responsabilidade: Prover acesso ao contexto do Diário de Obras com validação de uso correto
 * Este hook encapsula a lógica de acesso ao contexto e lança erro se usado fora do Provider
 * 
 * @returns {Object} Objeto contendo estado e todas as ações disponíveis para gerenciar o RDO
 * 
 * @example
 * ```jsx
 * function MyComponent() {
 *   const { state, updateHeader, addActivity, validateForm, getPayload } = useDailyReport();
 *   
 *   const handleSubmit = () => {
 *     if (validateForm().isValid) {
 *       const payload = getPayload();
 *       // Enviar para API
 *     }
 *   };
 * }
 * ```
 */
export function useDailyReport() {
  const context = useContext(DailyReportContext);
  
  if (!context) {
    throw new Error(
      'useDailyReport deve ser usado dentro de um DailyReportProvider. ' +
      'Certifique-se de envolver sua aplicação com <DailyReportProvider>.'
    );
  }
  
  return context;
}

// Exporta também os tipos de ação para referência
export { ActionTypes } from '../context/DailyReportContext';
