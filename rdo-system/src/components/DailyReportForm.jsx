import { useState } from 'react';
import { useDailyReport } from '../context/DailyReportContext';
import PhotoUpload from './PhotoUpload';

/**
 * DailyReportForm - Componente principal do formulário RDO
 * Responsabilidade: Estruturar o formulário em abas/accordions para melhor UX mobile
 * Separação de responsabilidades: Cada seção gerencia seu próprio estado local de UI
 */

export default function DailyReportForm() {
  const { 
    state, 
    updateHeader, 
    updateWeather,
    addWorkforce, removeWorkforce, updateWorkforce,
    addEquipment, removeEquipment, updateEquipment,
    addActivity, removeActivity, updateActivity,
    addMaterial, removeMaterial, updateMaterial,
    addOccurrence, removeOccurrence, updateOccurrence,
    validateForm,
    getPayload,
    resetForm
  } = useDailyReport();
  
  // Estado para controle das abas/accordions (mobile-first)
  const [activeSection, setActiveSection] = useState('header');
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [errors, setErrors] = useState([]);
  
  // Condições climáticas disponíveis
  const weatherConditions = [
    'Ensolarado',
    'Nublado',
    'Chuvoso',
    'Parcialmente Nublado',
    'Tempestade',
    'Neblina'
  ];
  
  // Seções do formulário
  const sections = [
    { id: 'header', title: 'Cabeçalho', icon: '📋' },
    { id: 'weather', title: 'Clima', icon: '🌤️' },
    { id: 'workforce', title: 'Efetivo', icon: '👷' },
    { id: 'equipment', title: 'Equipamentos', icon: '🚜' },
    { id: 'activities', title: 'Atividades', icon: '📝' },
    { id: 'materials', title: 'Materiais', icon: '📦' },
    { id: 'occurrences', title: 'Ocorrências', icon: '⚠️' },
    { id: 'photos', title: 'Fotos', icon: '📸' }
  ];
  
  // Toggle accordion
  const toggleSection = (sectionId) => {
    setActiveSection(activeSection === sectionId ? null : sectionId);
  };
  
  // Handlers para Cabeçalho
  const handleHeaderChange = (field, value) => {
    updateHeader({ [field]: value });
  };
  
  // Handlers para Clima
  const handleWeatherChange = (period, field, value) => {
    updateWeather(period, { [field]: value });
  };
  
  // Handlers para Efetivo
  const handleAddWorkforce = (type) => {
    if (type === 'own') {
      addWorkforce('own', { function: '', quantity: '' });
    } else {
      addWorkforce('outsourced', { function: '', quantity: '', company: '' });
    }
  };
  
  const handleWorkforceChange = (type, index, field, value) => {
    const current = state.workforce[type][index];
    updateWorkforce(type, index, { ...current, [field]: value });
  };
  
  // Handlers para Equipamentos
  const handleAddEquipment = (status) => {
    if (status === 'working') {
      addEquipment('working', { name: '', quantity: '', hours: '' });
    } else {
      addEquipment('stopped', { name: '', quantity: '', reason: '' });
    }
  };
  
  const handleEquipmentChange = (status, index, field, value) => {
    const current = state.equipment[status][index];
    updateEquipment(status, index, { ...current, [field]: value });
  };
  
  // Handlers para Atividades
  const handleAddActivity = () => {
    addActivity({ location: '', description: '', progress: '' });
  };
  
  const handleActivityChange = (index, field, value) => {
    const current = state.activities[index];
    updateActivity(index, { ...current, [field]: value });
  };
  
  // Handlers para Materiais
  const handleAddMaterial = () => {
    addMaterial({ name: '', quantity: '', unit: 'un', supplier: '' });
  };
  
  const handleMaterialChange = (index, field, value) => {
    const current = state.materials[index];
    updateMaterial(index, { ...current, [field]: value });
  };
  
  // Handlers para Ocorrências
  const handleAddOccurrence = () => {
    addOccurrence({ title: '', description: '', severity: 'medium' });
  };
  
  const handleOccurrenceChange = (index, field, value) => {
    const current = state.occurrences[index];
    updateOccurrence(index, { ...current, [field]: value });
  };
  
  // Submeter formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validação
    const validation = validateForm();
    if (!validation.isValid) {
      setErrors(validation.errors);
      setActiveSection('header'); // Abre a seção com erro
      return;
    }
    
    setErrors([]);
    setSubmissionStatus('submitting');
    
    // Prepara payload
    const payload = getPayload();
    
    // Simula envio para API
    try {
      console.log('Enviando payload:', JSON.stringify(payload, null, 2));
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simula delay
      setSubmissionStatus('success');
      
      // Reset após sucesso (opcional)
      // resetForm();
    } catch (error) {
      setSubmissionStatus('error');
      console.error('Erro ao enviar:', error);
    }
  };
  
  // Renderiza cabeçalho da seção
  const renderSectionHeader = (section) => (
    <button
      type="button"
      onClick={() => toggleSection(section.id)}
      className={`
        w-full flex items-center justify-between p-4 text-left
        transition-colors duration-200 rounded-lg
        ${activeSection === section.id 
          ? 'bg-blue-50 text-blue-700' 
          : 'bg-white hover:bg-gray-50 text-gray-700'
        }
      `}
      aria-expanded={activeSection === section.id}
    >
      <span className="flex items-center gap-3 font-medium">
        <span className="text-xl">{section.icon}</span>
        {section.title}
      </span>
      <svg
        className={`w-5 h-5 transition-transform duration-200 ${
          activeSection === section.id ? 'transform rotate-180' : ''
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
  
  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Título */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Diário de Obras (RDO)
        </h1>
        <p className="text-gray-600 mt-2">
          Preencha o relatório diário da obra
        </p>
      </div>
      
      {/* Mensagens de Status */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Erros encontrados:</p>
          <ul className="list-disc list-inside mt-2 text-sm">
            {errors.map((error, idx) => (
              <li key={idx}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      
      {submissionStatus === 'success' && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Relatório enviado com sucesso!</p>
        </div>
      )}
      
      {submissionStatus === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-medium">Erro ao enviar relatório. Tente novamente.</p>
        </div>
      )}
      
      {/* Seções do Formulário (Accordion) */}
      <div className="space-y-2">
        {/* Cabeçalho */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[0])}
          {activeSection === 'header' && (
            <div className="p-4 bg-white space-y-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome da Obra *
                </label>
                <input
                  type="text"
                  value={state.header.project}
                  onChange={(e) => handleHeaderChange('project', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           transition-shadow duration-200"
                  placeholder="Ex: Edifício Central"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data *
                </label>
                <input
                  type="date"
                  value={state.header.date}
                  onChange={(e) => handleHeaderChange('date', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           transition-shadow duration-200"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Responsável *
                </label>
                <input
                  type="text"
                  value={state.header.responsible}
                  onChange={(e) => handleHeaderChange('responsible', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           transition-shadow duration-200"
                  placeholder="Ex: João Silva"
                  required
                />
              </div>
            </div>
          )}
        </div>
        
        {/* Clima */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[1])}
          {activeSection === 'weather' && (
            <div className="p-4 bg-white space-y-6 border-t border-gray-200">
              {['morning', 'afternoon', 'night'].map((period) => (
                <div key={period} className="space-y-3">
                  <h4 className="font-medium text-gray-800 capitalize">
                    {period === 'morning' ? 'Manhã' : period === 'afternoon' ? 'Tarde' : 'Noite'}
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Condição</label>
                      <select
                        value={state.weather[period].condition}
                        onChange={(e) => handleWeatherChange(period, 'condition', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Selecione...</option>
                        {weatherConditions.map(condition => (
                          <option key={condition} value={condition}>{condition}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Temperatura (°C)</label>
                      <input
                        type="number"
                        value={state.weather[period].temperature}
                        onChange={(e) => handleWeatherChange(period, 'temperature', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="25"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Observações</label>
                      <input
                        type="text"
                        value={state.weather[period].notes}
                        onChange={(e) => handleWeatherChange(period, 'notes', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md 
                                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Ex: Vento forte"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Efetivo */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[2])}
          {activeSection === 'workforce' && (
            <div className="p-4 bg-white space-y-6 border-t border-gray-200">
              {/* Efetivo Próprio */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800">Efetivo Próprio</h4>
                  <button
                    type="button"
                    onClick={() => handleAddWorkforce('own')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Adicionar
                  </button>
                </div>
                
                {state.workforce.own.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">Nenhum registro</p>
                ) : (
                  <div className="space-y-2">
                    {state.workforce.own.map((item, index) => (
                      <div key={index} className="flex gap-2 items-start">
                        <input
                          type="text"
                          value={item.function}
                          onChange={(e) => handleWorkforceChange('own', index, 'function', e.target.value)}
                          placeholder="Função"
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleWorkforceChange('own', index, 'quantity', e.target.value)}
                          placeholder="Qtd"
                          className="w-20 px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => removeWorkforce('own', index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Efetivo Terceirizado */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800">Efetivo Terceirizado</h4>
                  <button
                    type="button"
                    onClick={() => handleAddWorkforce('outsourced')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Adicionar
                  </button>
                </div>
                
                {state.workforce.outsourced.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">Nenhum registro</p>
                ) : (
                  <div className="space-y-2">
                    {state.workforce.outsourced.map((item, index) => (
                      <div key={index} className="flex flex-col gap-2 p-3 bg-gray-50 rounded-md">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={item.function}
                            onChange={(e) => handleWorkforceChange('outsourced', index, 'function', e.target.value)}
                            placeholder="Função"
                            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                          />
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleWorkforceChange('outsourced', index, 'quantity', e.target.value)}
                            placeholder="Qtd"
                            className="w-20 px-3 py-2 text-sm border border-gray-300 rounded-md"
                          />
                        </div>
                        <input
                          type="text"
                          value={item.company}
                          onChange={(e) => handleWorkforceChange('outsourced', index, 'company', e.target.value)}
                          placeholder="Empresa"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => removeWorkforce('outsourced', index)}
                          className="self-end text-sm text-red-600 hover:text-red-700"
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Equipamentos */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[3])}
          {activeSection === 'equipment' && (
            <div className="p-4 bg-white space-y-6 border-t border-gray-200">
              {/* Trabalhando */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800">Trabalhando</h4>
                  <button
                    type="button"
                    onClick={() => handleAddEquipment('working')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Adicionar
                  </button>
                </div>
                
                {state.equipment.working.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">Nenhum equipamento</p>
                ) : (
                  <div className="space-y-2">
                    {state.equipment.working.map((item, index) => (
                      <div key={index} className="flex gap-2 items-start">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => handleEquipmentChange('working', index, 'name', e.target.value)}
                          placeholder="Equipamento"
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleEquipmentChange('working', index, 'quantity', e.target.value)}
                          placeholder="Qtd"
                          className="w-16 px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <input
                          type="number"
                          value={item.hours}
                          onChange={(e) => handleEquipmentChange('working', index, 'hours', e.target.value)}
                          placeholder="Horas"
                          className="w-20 px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => removeEquipment('working', index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Parados */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-800">Parados</h4>
                  <button
                    type="button"
                    onClick={() => handleAddEquipment('stopped')}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    + Adicionar
                  </button>
                </div>
                
                {state.equipment.stopped.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">Nenhum equipamento parado</p>
                ) : (
                  <div className="space-y-2">
                    {state.equipment.stopped.map((item, index) => (
                      <div key={index} className="flex flex-col gap-2 p-3 bg-gray-50 rounded-md">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleEquipmentChange('stopped', index, 'name', e.target.value)}
                            placeholder="Equipamento"
                            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                          />
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleEquipmentChange('stopped', index, 'quantity', e.target.value)}
                            placeholder="Qtd"
                            className="w-16 px-3 py-2 text-sm border border-gray-300 rounded-md"
                          />
                        </div>
                        <input
                          type="text"
                          value={item.reason}
                          onChange={(e) => handleEquipmentChange('stopped', index, 'reason', e.target.value)}
                          placeholder="Motivo da parada"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={() => removeEquipment('stopped', index)}
                          className="self-end text-sm text-red-600 hover:text-red-700"
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        
        {/* Atividades */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[4])}
          {activeSection === 'activities' && (
            <div className="p-4 bg-white space-y-4 border-t border-gray-200">
              {state.activities.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Nenhuma atividade registrada</p>
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    + Adicionar Atividade
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.activities.map((activity, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-gray-800">Atividade #{index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeActivity(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remover
                        </button>
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Local</label>
                        <input
                          type="text"
                          value={activity.location}
                          onChange={(e) => handleActivityChange(index, 'location', e.target.value)}
                          placeholder="Ex: Pavimento 3"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Descrição</label>
                        <textarea
                          value={activity.description}
                          onChange={(e) => handleActivityChange(index, 'description', e.target.value)}
                          placeholder="Descreva a atividade realizada..."
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Progresso (%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={activity.progress}
                          onChange={(e) => handleActivityChange(index, 'progress', e.target.value)}
                          placeholder="0-100"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="w-full px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-500 hover:text-blue-600"
                  >
                    + Adicionar Atividade
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Materiais */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[5])}
          {activeSection === 'materials' && (
            <div className="p-4 bg-white space-y-4 border-t border-gray-200">
              {state.materials.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Nenhum material recebido</p>
                  <button
                    type="button"
                    onClick={handleAddMaterial}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    + Adicionar Material
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.materials.map((material, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-gray-800">Material #{index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeMaterial(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remover
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Nome</label>
                          <input
                            type="text"
                            value={material.name}
                            onChange={(e) => handleMaterialChange(index, 'name', e.target.value)}
                            placeholder="Ex: Cimento"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                          />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Quantidade</label>
                            <input
                              type="number"
                              value={material.quantity}
                              onChange={(e) => handleMaterialChange(index, 'quantity', e.target.value)}
                              placeholder="0"
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-xs text-gray-600 mb-1">Unidade</label>
                            <select
                              value={material.unit}
                              onChange={(e) => handleMaterialChange(index, 'unit', e.target.value)}
                              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                            >
                              <option value="un">un</option>
                              <option value="kg">kg</option>
                              <option value="t">t</option>
                              <option value="m">m</option>
                              <option value="m²">m²</option>
                              <option value="m³">m³</option>
                              <option value="sc">sc</option>
                              <option value="vl">vl</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Fornecedor</label>
                        <input
                          type="text"
                          value={material.supplier}
                          onChange={(e) => handleMaterialChange(index, 'supplier', e.target.value)}
                          placeholder="Nome do fornecedor"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={handleAddMaterial}
                    className="w-full px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-500 hover:text-blue-600"
                  >
                    + Adicionar Material
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Ocorrências */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[6])}
          {activeSection === 'occurrences' && (
            <div className="p-4 bg-white space-y-4 border-t border-gray-200">
              {state.occurrences.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">Nenhuma ocorrência registrada</p>
                  <button
                    type="button"
                    onClick={handleAddOccurrence}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    + Adicionar Ocorrência
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.occurrences.map((occurrence, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-gray-800">Ocorrência #{index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeOccurrence(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remover
                        </button>
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Título</label>
                        <input
                          type="text"
                          value={occurrence.title}
                          onChange={(e) => handleOccurrenceChange(index, 'title', e.target.value)}
                          placeholder="Resumo da ocorrência"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Descrição</label>
                        <textarea
                          value={occurrence.description}
                          onChange={(e) => handleOccurrenceChange(index, 'description', e.target.value)}
                          placeholder="Detalhes da ocorrência..."
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">Gravidade</label>
                        <div className="flex gap-2">
                          {[
                            { value: 'low', label: 'Baixa', color: 'bg-green-100 text-green-800' },
                            { value: 'medium', label: 'Média', color: 'bg-yellow-100 text-yellow-800' },
                            { value: 'high', label: 'Alta', color: 'bg-red-100 text-red-800' }
                          ].map(option => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => handleOccurrenceChange(index, 'severity', option.value)}
                              className={`px-3 py-1 text-xs rounded-full font-medium transition-colors ${
                                occurrence.severity === option.value
                                  ? option.color
                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={handleAddOccurrence}
                    className="w-full px-4 py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-blue-500 hover:text-blue-600"
                  >
                    + Adicionar Ocorrência
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Fotos */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderSectionHeader(sections[7])}
          {activeSection === 'photos' && (
            <div className="p-4 bg-white border-t border-gray-200">
              <PhotoUpload />
            </div>
          )}
        </div>
      </div>
      
      {/* Botões de Ação */}
      <div className="sticky bottom-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg 
                     hover:bg-gray-50 font-medium transition-colors"
          >
            Limpar Formulário
          </button>
          
          <button
            type="submit"
            disabled={submissionStatus === 'submitting'}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg 
                     hover:bg-blue-700 font-medium transition-colors
                     disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submissionStatus === 'submitting' ? 'Enviando...' : 'Enviar Relatório'}
          </button>
        </div>
        
        {/* Preview do Payload (debug) */}
        <details className="mt-4">
          <summary className="text-sm text-gray-600 cursor-pointer hover:text-gray-800">
            Ver preview do JSON (debug)
          </summary>
          <pre className="mt-2 p-3 bg-gray-900 text-green-400 text-xs rounded-md overflow-auto max-h-96">
            {JSON.stringify(getPayload(), null, 2)}
          </pre>
        </details>
      </div>
    </form>
  );
}
