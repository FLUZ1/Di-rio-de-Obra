import { createContext, useContext, useReducer, useCallback } from 'react';

/**
 * DailyReportContext - Contexto para gerenciar o estado global do formulário RDO
 * Responsabilidade: Prover estado e ações para todos os componentes do formulário
 */

// Estado inicial completo conforme modelo JSON esperado
const initialState = {
  // Cabeçalho
  header: {
    project: '',           // Nome da obra
    date: new Date().toISOString().split('T')[0], // Data atual
    responsible: ''        // Responsável pelo preenchimento
  },
  
  // Condições climáticas (Manhã, Tarde, Noite)
  weather: {
    morning: { condition: '', temperature: '', notes: '' },
    afternoon: { condition: '', temperature: '', notes: '' },
    night: { condition: '', temperature: '', notes: '' }
  },
  
  // Efetivo (Próprio e Terceirizado por função)
  workforce: {
    own: [],        // { function: '', quantity: '' }
    outsourced: []  // { function: '', quantity: '', company: '' }
  },
  
  // Equipamentos (Trabalhando/Parado)
  equipment: {
    working: [],   // { name: '', quantity: '', hours: '' }
    stopped: []    // { name: '', quantity: '', reason: '' }
  },
  
  // Atividades do Dia
  activities: [],  // { location: '', description: '', progress: '' }
  
  // Materiais Recebidos
  materials: [],   // { name: '', quantity: '', unit: '', supplier: '' }
  
  // Ocorrências/Observações
  occurrences: [], // { title: '', description: '', severity: 'low'|'medium'|'high' }
  
  // Fotos
  photos: []       // { id: '', file: null, preview: '', caption: '' }
};

// Tipos de ação para o reducer
const ActionTypes = {
  UPDATE_HEADER: 'UPDATE_HEADER',
  UPDATE_WEATHER: 'UPDATE_WEATHER',
  ADD_WORKFORCE: 'ADD_WORKFORCE',
  REMOVE_WORKFORCE: 'REMOVE_WORKFORCE',
  UPDATE_WORKFORCE: 'UPDATE_WORKFORCE',
  ADD_EQUIPMENT: 'ADD_EQUIPMENT',
  REMOVE_EQUIPMENT: 'REMOVE_EQUIPMENT',
  UPDATE_EQUIPMENT: 'UPDATE_EQUIPMENT',
  ADD_ACTIVITY: 'ADD_ACTIVITY',
  REMOVE_ACTIVITY: 'REMOVE_ACTIVITY',
  UPDATE_ACTIVITY: 'UPDATE_ACTIVITY',
  ADD_MATERIAL: 'ADD_MATERIAL',
  REMOVE_MATERIAL: 'REMOVE_MATERIAL',
  UPDATE_MATERIAL: 'UPDATE_MATERIAL',
  ADD_OCCURRENCE: 'ADD_OCCURRENCE',
  REMOVE_OCCURRENCE: 'REMOVE_OCCURRENCE',
  UPDATE_OCCURRENCE: 'UPDATE_OCCURRENCE',
  ADD_PHOTO: 'ADD_PHOTO',
  REMOVE_PHOTO: 'REMOVE_PHOTO',
  UPDATE_PHOTO_CAPTION: 'UPDATE_PHOTO_CAPTION',
  RESET_FORM: 'RESET_FORM',
  LOAD_DATA: 'LOAD_DATA'
};

// Reducer para gerenciar o estado complexo do formulário
function dailyReportReducer(state, action) {
  switch (action.type) {
    case ActionTypes.UPDATE_HEADER:
      return {
        ...state,
        header: { ...state.header, ...action.payload }
      };
      
    case ActionTypes.UPDATE_WEATHER:
      return {
        ...state,
        weather: {
          ...state.weather,
          [action.payload.period]: { 
            ...state.weather[action.payload.period], 
            ...action.payload.data 
          }
        }
      };
      
    case ActionTypes.ADD_WORKFORCE:
      return {
        ...state,
        workforce: {
          ...state.workforce,
          [action.payload.type]: [
            ...state.workforce[action.payload.type],
            action.payload.data
          ]
        }
      };
      
    case ActionTypes.REMOVE_WORKFORCE:
      return {
        ...state,
        workforce: {
          ...state.workforce,
          [action.payload.type]: state.workforce[action.payload.type].filter(
            (_, index) => index !== action.payload.index
          )
        }
      };
      
    case ActionTypes.UPDATE_WORKFORCE:
      const updatedWorkforce = [...state.workforce[action.payload.type]];
      updatedWorkforce[action.payload.index] = action.payload.data;
      return {
        ...state,
        workforce: {
          ...state.workforce,
          [action.payload.type]: updatedWorkforce
        }
      };
      
    case ActionTypes.ADD_EQUIPMENT:
      return {
        ...state,
        equipment: {
          ...state.equipment,
          [action.payload.status]: [
            ...state.equipment[action.payload.status],
            action.payload.data
          ]
        }
      };
      
    case ActionTypes.REMOVE_EQUIPMENT:
      return {
        ...state,
        equipment: {
          ...state.equipment,
          [action.payload.status]: state.equipment[action.payload.status].filter(
            (_, index) => index !== action.payload.index
          )
        }
      };
      
    case ActionTypes.UPDATE_EQUIPMENT:
      const updatedEquipment = [...state.equipment[action.payload.status]];
      updatedEquipment[action.payload.index] = action.payload.data;
      return {
        ...state,
        equipment: {
          ...state.equipment,
          [action.payload.status]: updatedEquipment
        }
      };
      
    case ActionTypes.ADD_ACTIVITY:
      return {
        ...state,
        activities: [...state.activities, action.payload]
      };
      
    case ActionTypes.REMOVE_ACTIVITY:
      return {
        ...state,
        activities: state.activities.filter((_, index) => index !== action.payload)
      };
      
    case ActionTypes.UPDATE_ACTIVITY:
      const updatedActivities = [...state.activities];
      updatedActivities[action.payload.index] = action.payload.data;
      return {
        ...state,
        activities: updatedActivities
      };
      
    case ActionTypes.ADD_MATERIAL:
      return {
        ...state,
        materials: [...state.materials, action.payload]
      };
      
    case ActionTypes.REMOVE_MATERIAL:
      return {
        ...state,
        materials: state.materials.filter((_, index) => index !== action.payload)
      };
      
    case ActionTypes.UPDATE_MATERIAL:
      const updatedMaterials = [...state.materials];
      updatedMaterials[action.payload.index] = action.payload.data;
      return {
        ...state,
        materials: updatedMaterials
      };
      
    case ActionTypes.ADD_OCCURRENCE:
      return {
        ...state,
        occurrences: [...state.occurrences, action.payload]
      };
      
    case ActionTypes.REMOVE_OCCURRENCE:
      return {
        ...state,
        occurrences: state.occurrences.filter((_, index) => index !== action.payload)
      };
      
    case ActionTypes.UPDATE_OCCURRENCE:
      const updatedOccurrences = [...state.occurrences];
      updatedOccurrences[action.payload.index] = action.payload.data;
      return {
        ...state,
        occurrences: updatedOccurrences
      };
      
    case ActionTypes.ADD_PHOTO:
      return {
        ...state,
        photos: [...state.photos, action.payload]
      };
      
    case ActionTypes.REMOVE_PHOTO:
      return {
        ...state,
        photos: state.photos.filter((_, index) => index !== action.payload)
      };
      
    case ActionTypes.UPDATE_PHOTO_CAPTION:
      const updatedPhotos = [...state.photos];
      updatedPhotos[action.payload.index] = {
        ...updatedPhotos[action.payload.index],
        caption: action.payload.caption
      };
      return {
        ...state,
        photos: updatedPhotos
      };
      
    case ActionTypes.RESET_FORM:
      return initialState;
      
    case ActionTypes.LOAD_DATA:
      return { ...initialState, ...action.payload };
      
    default:
      return state;
  }
}

// Criação do Context
const DailyReportContext = createContext(null);

// Provider component
export function DailyReportProvider({ children }) {
  const [state, dispatch] = useReducer(dailyReportReducer, initialState);
  
  // Ações para o cabeçalho
  const updateHeader = useCallback((data) => {
    dispatch({ type: ActionTypes.UPDATE_HEADER, payload: data });
  }, []);
  
  // Ações para condições climáticas
  const updateWeather = useCallback((period, data) => {
    dispatch({ type: ActionTypes.UPDATE_WEATHER, payload: { period, data } });
  }, []);
  
  // Ações para efetivo
  const addWorkforce = useCallback((type, data) => {
    dispatch({ type: ActionTypes.ADD_WORKFORCE, payload: { type, data } });
  }, []);
  
  const removeWorkforce = useCallback((type, index) => {
    dispatch({ type: ActionTypes.REMOVE_WORKFORCE, payload: { type, index } });
  }, []);
  
  const updateWorkforce = useCallback((type, index, data) => {
    dispatch({ type: ActionTypes.UPDATE_WORKFORCE, payload: { type, index, data } });
  }, []);
  
  // Ações para equipamentos
  const addEquipment = useCallback((status, data) => {
    dispatch({ type: ActionTypes.ADD_EQUIPMENT, payload: { status, data } });
  }, []);
  
  const removeEquipment = useCallback((status, index) => {
    dispatch({ type: ActionTypes.REMOVE_EQUIPMENT, payload: { status, index } });
  }, []);
  
  const updateEquipment = useCallback((status, index, data) => {
    dispatch({ type: ActionTypes.UPDATE_EQUIPMENT, payload: { status, index, data } });
  }, []);
  
  // Ações para atividades
  const addActivity = useCallback((data) => {
    dispatch({ type: ActionTypes.ADD_ACTIVITY, payload: data });
  }, []);
  
  const removeActivity = useCallback((index) => {
    dispatch({ type: ActionTypes.REMOVE_ACTIVITY, payload: index });
  }, []);
  
  const updateActivity = useCallback((index, data) => {
    dispatch({ type: ActionTypes.UPDATE_ACTIVITY, payload: { index, data } });
  }, []);
  
  // Ações para materiais
  const addMaterial = useCallback((data) => {
    dispatch({ type: ActionTypes.ADD_MATERIAL, payload: data });
  }, []);
  
  const removeMaterial = useCallback((index) => {
    dispatch({ type: ActionTypes.REMOVE_MATERIAL, payload: index });
  }, []);
  
  const updateMaterial = useCallback((index, data) => {
    dispatch({ type: ActionTypes.UPDATE_MATERIAL, payload: { index, data } });
  }, []);
  
  // Ações para ocorrências
  const addOccurrence = useCallback((data) => {
    dispatch({ type: ActionTypes.ADD_OCCURRENCE, payload: data });
  }, []);
  
  const removeOccurrence = useCallback((index) => {
    dispatch({ type: ActionTypes.REMOVE_OCCURRENCE, payload: index });
  }, []);
  
  const updateOccurrence = useCallback((index, data) => {
    dispatch({ type: ActionTypes.UPDATE_OCCURRENCE, payload: { index, data } });
  }, []);
  
  // Ações para fotos
  const addPhoto = useCallback((data) => {
    dispatch({ type: ActionTypes.ADD_PHOTO, payload: data });
  }, []);
  
  const removePhoto = useCallback((index) => {
    dispatch({ type: ActionTypes.REMOVE_PHOTO, payload: index });
  }, []);
  
  const updatePhotoCaption = useCallback((index, caption) => {
    dispatch({ type: ActionTypes.UPDATE_PHOTO_CAPTION, payload: { index, caption } });
  }, []);
  
  // Resetar formulário
  const resetForm = useCallback(() => {
    dispatch({ type: ActionTypes.RESET_FORM });
  }, []);
  
  // Carregar dados existentes (para edição)
  const loadData = useCallback((data) => {
    dispatch({ type: ActionTypes.LOAD_DATA, payload: data });
  }, []);
  
  // Validação básica dos campos obrigatórios
  const validateForm = useCallback(() => {
    const errors = [];
    
    if (!state.header.project.trim()) {
      errors.push('Nome da obra é obrigatório');
    }
    
    if (!state.header.date) {
      errors.push('Data é obrigatória');
    }
    
    if (!state.header.responsible.trim()) {
      errors.push('Responsável é obrigatório');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }, [state.header]);
  
  // Preparar payload para envio à API
  const getPayload = useCallback(() => {
    return {
      ...state,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }, [state]);
  
  const value = {
    state,
    updateHeader,
    updateWeather,
    addWorkforce,
    removeWorkforce,
    updateWorkforce,
    addEquipment,
    removeEquipment,
    updateEquipment,
    addActivity,
    removeActivity,
    updateActivity,
    addMaterial,
    removeMaterial,
    updateMaterial,
    addOccurrence,
    removeOccurrence,
    updateOccurrence,
    addPhoto,
    removePhoto,
    updatePhotoCaption,
    resetForm,
    loadData,
    validateForm,
    getPayload
  };
  
  return (
    <DailyReportContext.Provider value={value}>
      {children}
    </DailyReportContext.Provider>
  );
}

// Hook customizado para usar o contexto
export function useDailyReport() {
  const context = useContext(DailyReportContext);
  
  if (!context) {
    throw new Error('useDailyReport deve ser usado dentro de um DailyReportProvider');
  }
  
  return context;
}

export { ActionTypes };
