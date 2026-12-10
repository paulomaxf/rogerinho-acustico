'use client';

import { useState, useEffect, useCallback } from 'react';
import { getAdminSession } from '../components/admin/AdminStorage';
import { getSiteDataSync, setSiteData } from '../components/admin/AdminStorage';
import type { EventItem, SiteData } from '../components/admin/AdminTypes';

const DEFAULT_EVENT: EventItem = {
  id: 'default-1',
  title: 'Show de Fim de Ano',
  date: '2024-12-29',
  time: '20:00',
  venue: 'Aguativa Resort',
  city: 'Nova Fátima - PR',
  type: 'Show Ao Vivo',
  genre: 'Sertanejo / Pagode / Samba / MPB',
  status: 'Confirmado',
  statusColor: 'text-green-500 bg-green-500/10 border-green-500/20',
  featured: true,
  notes: 'Show de Fim de Ano - Aguativa Resort com MPB, Pop Rock, Samba, Reggae e Sertanejo',
};

export default function AdminPanel() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [formData, setFormData] = useState<Omit<EventItem, 'id'>>({
    title: '',
    date: '',
    time: '',
    venue: '',
    city: '',
    type: 'Show Ao Vivo',
    genre: 'Sertanejo / Pagode / Samba / MPB',
    status: 'Confirmado',
    statusColor: 'text-green-500 bg-green-500/10 border-green-500/20',
    featured: false,
    notes: '',
  });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Load events from siteData on mount (syncs with main site data)
  useEffect(() => {
    const siteData = getSiteDataSync();
    const storedEvents = siteData.events?.events;
    if (storedEvents && storedEvents.length > 0) {
      setEvents(storedEvents);
    } else {
      // Initialize with default event if empty
      setEvents([DEFAULT_EVENT]);
      // Don't auto-save here - wait for explicit user action
    }
  }, []);

  // Listen for external updates (from AdminDashboard or other tabs)
  // This is CRITICAL: without this, AdminPanel has stale state and overwrites Supabase with old data
  useEffect(() => {
    const handleUpdate = (e: CustomEvent<SiteData>) => {
      const newData = e.detail;
      const newEvents = newData.events?.events;
      console.log('[AdminPanel] 📥 Recebido site-data-updated, syncing events:', newEvents?.length || 0);
      if (newEvents && newEvents.length > 0) {
        setEvents(newEvents);
      }
    };
    window.addEventListener('site-data-updated', handleUpdate as EventListener);
    return () => window.removeEventListener('site-data-updated', handleUpdate as EventListener);
  }, []);

  // Save events to siteData (which persists to localStorage and Supabase)
  // Uses ALREADY SYNCED local state - does NOT call getSiteDataSync() again (would be stale read!)
  const saveToSiteData = useCallback(async (newEvents: EventItem[]) => {
    try {
      // Build complete SiteData from current local state (which is synced via event listener)
      // We need to get the full current siteData to preserve all other sections
      const currentSiteData = getSiteDataSync(); // This is safe here - we're the source of truth for events
      const updatedData: SiteData = {
        ...currentSiteData,
        events: {
          ...currentSiteData.events,
          events: newEvents,
        },
        updatedAt: new Date().toISOString(),
      };
      await setSiteData(updatedData);
      console.log('[AdminPanel] ✅ Events saved to Supabase, count:', newEvents.length);
    } catch (error) {
      console.error('[AdminPanel] ❌ Error saving events to siteData:', error);
      showToast('Erro ao salvar eventos', 'error');
    }
  }, []);

  // Save to Supabase ONLY on explicit user actions (form submit, import, delete, reset)
  // Removed the auto-save useEffect that caused the stale-write loop!

  // Keyboard shortcut to toggle panel (Ctrl+Shift+A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        // Check admin session before opening
        const session = getAdminSession();
        if (!session) {
          // No valid session - redirect to admin login
          if (window.confirm('Sessão administrativa expirada ou inexistente. Deseja ir para a página de login?')) {
            window.location.href = '/admin';
          }
          return;
        }
        setIsOpen(!isOpen);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setEditingEvent(null);
        resetForm();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  
  const resetForm = () => {
    setFormData({
      title: '',
      date: '',
      time: '',
      venue: '',
      city: '',
      type: 'Show Ao Vivo',
      genre: 'Sertanejo / Pagode / Samba / MPB',
      status: 'Confirmado',
      statusColor: 'text-green-500 bg-green-500/10 border-green-500/20',
      featured: false,
      notes: '',
    });
    setEditingEvent(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.date || !formData.time || !formData.venue || !formData.city) {
      showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }

    if (editingEvent) {
      // Update existing event
      setEvents(prev => {
        const updated = prev.map(ev =>
          ev.id === editingEvent.id ? { ...ev, ...formData } : ev
        );
        // Explicit save after state update
        saveToSiteData(updated);
        return updated;
      });
      showToast('Evento atualizado e salvo!', 'success');
    } else {
      // Add new event
      const newEvent: EventItem = {
        ...formData,
        id: `event-${Date.now()}`,
      };
      setEvents(prev => {
        const updated = [...prev, newEvent];
        // Explicit save after state update
        saveToSiteData(updated);
        return updated;
      });
      showToast('Evento adicionado e salvo!', 'success');
    }
    resetForm();
  };

  const handleEdit = (event: EventItem) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      venue: event.venue,
      city: event.city,
      type: event.type,
      genre: event.genre,
      status: event.status,
      statusColor: event.statusColor,
      featured: event.featured,
      notes: event.notes,
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este evento?')) {
      setEvents(prev => {
        const updated = prev.filter(ev => ev.id !== id);
        // Explicit save after state update
        saveToSiteData(updated);
        return updated;
      });
      showToast('Evento excluído e salvo!', 'success');
    }
  };

  const handleExport = () => {
    const json = JSON.stringify(events, null, 2);
    navigator.clipboard.writeText(json).then(() => {
      showToast('Eventos copiados para a área de transferência!', 'success');
    }).catch(() => {
      // Fallback: create download
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `eventos-rogerinho-acustico-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Arquivo JSON baixado!', 'success');
    });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported) && imported.every(isValidEvent)) {
          setEvents(() => {
            const updated = imported;
            // Explicit save after import
            saveToSiteData(updated);
            return updated;
          });
          showToast(`${imported.length} eventos importados e salvos!`, 'success');
        } else {
          showToast('Formato de arquivo inválido', 'error');
        }
      } catch {
        showToast('Erro ao ler arquivo JSON', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const formatDayOfWeek = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return days[date.getDay()];
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stage-950/95 backdrop-blur-sm animate-fade-in" onClick={() => { setIsOpen(false); resetForm(); }}>
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-stage-900 to-stage-950 border border-stage-700/50 rounded-2xl shadow-stage"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stage-700/30 sticky top-0 bg-stage-900/95 backdrop-blur-sm rounded-t-2xl z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold-glow">
              <svg className="w-6 h-6 text-stage-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.6-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.57.24-1.1.56-1.6.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.6.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .43-.17.47-.41l.36-2.54c.57-.24 1.1-.56 1.6-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
              </svg>
            </div>
            <div>
              <h2 id="admin-title" className="font-display text-xl font-bold text-stage-50">Painel de Eventos</h2>
              <p className="text-sm text-stage-500">Gerencie a agenda de shows</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="px-4 py-2 rounded-lg bg-stage-800/50 text-stage-300 hover:text-gold-500 hover:bg-gold-500/10 border border-stage-700/50 transition-all text-sm font-medium"
            >
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Exportar JSON
            </button>
            <label className="px-4 py-2 rounded-lg bg-stage-800/50 text-stage-300 hover:text-gold-500 hover:bg-gold-500/10 border border-stage-700/50 transition-all text-sm font-medium cursor-pointer">
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Importar
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button
              onClick={() => { setIsOpen(false); resetForm(); }}
              className="p-2 rounded-xl bg-stage-800/50 text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 transition-all"
              aria-label="Fechar painel"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className={`fixed top-6 right-6 z-60 px-4 py-3 rounded-xl shadow-lg animate-slide-up ${toast.type === 'success' ? 'bg-green-500/90' : 'bg-red-500/90'} text-white font-medium`}>
            {toast.message}
          </div>
        )}

        {/* Form Section */}
        <div className="p-4 lg:p-6 border-b border-stage-700/30">
          <h3 className="font-semibold text-stage-50 mb-3 lg:mb-4 flex items-center gap-2">
            {editingEvent ? (
              <>
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Editar Evento
              </>
            ) : (
              <>
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Novo Evento
              </>
            )}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-4">
            <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
              <div>
                <label htmlFor="date" className="label-field">
                  Data <span className="text-gold-500">*</span>
                </label>
                <input
                  type="date"
                  id="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="input-field"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label htmlFor="time" className="label-field">
                  Horário <span className="text-gold-500">*</span>
                </label>
                <input
                  type="time"
                  id="time"
                  value={formData.time}
                  onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                  className="input-field"
                  required
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
              <div>
                <label htmlFor="venue" className="label-field">
                  Local / Casa de Shows <span className="text-gold-500">*</span>
                </label>
                <input
                  type="text"
                  id="venue"
                  value={formData.venue}
                  onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                  className="input-field"
                  placeholder="Ex: Bar do Luiz Mauro"
                  required
                />
              </div>
              <div>
                <label htmlFor="city" className="label-field">
                  Cidade <span className="text-gold-500">*</span>
                </label>
                <input
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  className="input-field"
                  placeholder="Ex: Nova Fátima - PR"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="notes" className="label-field">
                Observações
              </label>
              <textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="input-field min-h-[80px] lg:min-h-[100px] resize-y"
                placeholder="Detalhes extras: tipo de evento, repertório especial, estrutura necessária, contato local..."
                rows={3}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-1 lg:pt-2">
              <button
                type="submit"
                className="btn-primary flex-1 py-2.5 lg:py-3 text-sm lg:text-base"
              >
                {editingEvent ? 'Salvar Alterações' : 'Adicionar Evento'}
              </button>
              {editingEvent && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary px-4 lg:px-6 py-2.5 lg:py-3 text-sm lg:text-base"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Events List */}
        <div className="p-4 lg:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 lg:mb-4">
            <h3 className="font-semibold text-stage-50 flex items-center gap-2">
              <svg className="w-4 h-4 lg:w-5 lg:h-5 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Eventos Cadastrados ({events.length})
            </h3>
            <span className="text-xs text-stage-500 bg-stage-800/50 px-2 py-1 rounded whitespace-nowrap">Ctrl+Shift+A para fechar</span>
          </div>

          {events.length === 0 ? (
            <div className="card-stage text-center py-8 lg:py-12">
              <svg className="w-10 h-10 lg:w-12 lg:h-12 mx-auto text-stage-600 mb-3 lg:mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-stage-500">Nenhum evento cadastrado</p>
              <p className="text-stage-600 text-sm mt-1">Adicione seu primeiro evento acima</p>
            </div>
          ) : (
            <div className="space-y-2 lg:space-y-3 max-h-[500px] overflow-y-auto">
              {events.map((event) => (
                <div key={event.id} className="card-stage group hover:border-gold-500/30 transition-all">
                  <div className="p-3 lg:p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 lg:gap-4">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="flex-shrink-0 w-14 h-14 lg:w-16 lg:h-16 rounded-xl bg-gold-gradient/20 flex items-center justify-center border border-gold-500/30">
                          <div className="text-center">
                            <span className="font-display text-xl lg:text-2xl font-bold text-gold-500">
                              {event.date.split('-')[2]}
                            </span>
                            <span className="block text-[10px] lg:text-xs font-medium text-gold-500 uppercase">
                              {event.date.split('-')[1]}
                            </span>
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 lg:gap-2 flex-wrap mb-1">
                            <h4 className="font-display text-base lg:text-lg font-bold text-stage-50 truncate">
                              {event.venue}
                            </h4>
                            {event.id === 'default-1' && (
                              <span className="px-1.5 lg:px-2 py-0.5 rounded text-[10px] lg:text-xs font-bold bg-gold-500 text-stage-950 flex items-center gap-1 whitespace-nowrap">
                                <svg className="w-2.5 h-2.5 lg:w-3 lg:h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                Padrão
                              </span>
                            )}
                          </div>
                          <p className="text-stage-400 text-xs lg:text-sm">{event.city}</p>
                          <p className="text-stage-500 text-xs lg:text-sm flex items-center gap-1">
                            <svg className="w-3 h-3 lg:w-3.5 lg:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {event.time} • {formatDayOfWeek(event.date)}, {formatDate(event.date)}
                          </p>
                          {event.notes && (
                            <p className="text-stage-600 text-xs lg:text-sm mt-1.5 lg:mt-2 line-clamp-2 italic">{event.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 lg:gap-2 sm:flex-col sm:items-end w-full sm:w-auto">
                        <button
                          onClick={() => handleEdit(event)}
                          className="px-2.5 lg:px-3 py-1.5 rounded-lg bg-stage-800/50 text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 border border-stage-700/50 transition-all text-xs lg:text-sm font-medium flex items-center gap-1 w-full sm:w-auto justify-center"
                          aria-label={`Editar evento ${event.venue}`}
                        >
                          <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          <span className="hidden sm:inline">Editar</span>
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          disabled={event.id === 'default-1'}
                          className="px-2.5 lg:px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/30 transition-all text-xs lg:text-sm font-medium flex items-center gap-1 w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label={`Excluir evento ${event.venue}`}
                        >
                          <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span className="hidden sm:inline">Excluir</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-stage-700/30">
            <h4 className="font-medium text-stage-400 mb-2 lg:mb-3">Ações Rápidas</h4>
            <div className="flex flex-col sm:flex-row gap-2 lg:gap-3">
              <button
                onClick={handleExport}
                className="px-3 lg:px-4 py-2 rounded-lg bg-stage-800/50 text-stage-300 hover:text-gold-500 hover:bg-gold-500/10 border border-stage-700/50 transition-all text-xs lg:text-sm font-medium flex items-center gap-1.5 lg:gap-2 w-full sm:w-auto justify-center"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="hidden sm:inline">Copiar JSON para Área de Transferência</span>
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Restaurar apenas o evento padrão (Aniversário Bar do Luiz Mauro)?')) {
                    setEvents(() => {
                      const updated = [DEFAULT_EVENT];
                      // Explicit save after restore
                      saveToSiteData(updated);
                      return updated;
                    });
                    showToast('Evento padrão restaurado e salvo!', 'success');
                  }
                }}
                className="px-3 lg:px-4 py-2 rounded-lg bg-stage-800/50 text-stage-300 hover:text-gold-500 hover:bg-gold-500/10 border border-stage-700/50 transition-all text-xs lg:text-sm font-medium flex items-center gap-1.5 lg:gap-2 w-full sm:w-auto justify-center"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="hidden sm:inline">Restaurar Padrão</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function isValidEvent(obj: unknown): obj is EventItem {
  if (!obj || typeof obj !== 'object') return false;
  const e = obj as Record<string, unknown>;
  return (
    typeof e.id === 'string' &&
    typeof e.date === 'string' &&
    typeof e.time === 'string' &&
    typeof e.venue === 'string' &&
    typeof e.city === 'string' &&
    typeof e.type === 'string' &&
    typeof e.genre === 'string' &&
    typeof e.status === 'string' &&
    typeof e.statusColor === 'string' &&
    typeof e.featured === 'boolean' &&
    typeof e.notes === 'string'
  );
}