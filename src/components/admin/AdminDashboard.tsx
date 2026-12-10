'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getSiteData,
  getSiteDataSync,
  setSiteData,
  resetSiteData,
  exportSiteData,
  importSiteData,
  downloadSiteData,
  copyToClipboard,
  clearAdminSession,
  changeAdminPassword,
  uploadMediaFile,
  deleteMediaFile,
  getSyncStatus,
  isLegacyRelativeUrl,
} from './AdminStorage';
import type { SiteData, EventItem } from './AdminTypes';

// Deep equality comparison (ignores updatedAt)
function deepEqual(a: unknown, b: unknown, path = ''): boolean {
  if (a === b) return true;
  if (a === null || b === null) return a === b;
  if (a === undefined || b === undefined) return a === b;
  if (path.endsWith('.updatedAt') || path === 'updatedAt') return true;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof Date && typeof b === 'string') return a.toISOString() === b;
  if (typeof a === 'string' && b instanceof Date) return a === b.toISOString();
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index], `${path}[${index}]`));
  }
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a as Record<string, unknown>).filter(k => k !== 'updatedAt');
    const keysB = Object.keys(b as Record<string, unknown>).filter(k => k !== 'updatedAt');
    if (keysA.length !== keysB.length) return false;
    const sortedKeys = keysA.sort();
    return sortedKeys.every(key =>
      deepEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], path ? `${path}.${key}` : key)
    );
  }
  return false;
}

// ============ UI COMPONENTS ============

function AdminLayout({ children, title, subtitle, onLogout, activeTab, setActiveTab }: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  return (
    <div className="min-h-screen bg-stage-950 flex flex-col">
      {/* Header */}
      <header className="bg-stage-900/95 backdrop-blur-sm border-b border-stage-800 sticky top-0 z-40">
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold-glow">
                <svg className="w-6 h-6 text-stage-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-stage-50">{title}</h1>
                <p className="text-xs text-stage-500">{subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-stage-500 hidden sm:block">Admin</span>
              <button
                onClick={onLogout}
                className="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 transition-all text-sm font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-stage-900/95 backdrop-blur-sm border-b border-stage-800 sticky top-16 z-30" aria-label="Abas do painel administrativo">
        <div className="section-container">
          <AdminTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 section-container py-8" role="main">
        <div className="space-y-6">
          {children}
        </div>
      </main>
    </div>
  );
}

function AdminTabs({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (tab: string) => void }) {
  const tabs = [
    { id: 'hero', label: '🎭 Hero / Capa', desc: 'Título, imagem, vídeo, stats' },
    { id: 'about', label: '📖 Sobre', desc: 'Bio, destaques, jornada' },
    { id: 'repertoire', label: '🎵 Repertório', desc: 'Gêneros e músicas' },
    { id: 'gallery', label: '🖼️ Galeria', desc: 'Vídeos e fotos' },
    { id: 'events', label: '📅 Agenda', desc: 'Eventos e shows' },
    { id: 'testimonials', label: '💬 Depoimentos', desc: 'Depoimentos e stats' },
    { id: 'whatsapp', label: '📱 WhatsApp', desc: 'Número e mensagens' },
    { id: 'footer', label: '🔗 Rodapé', desc: 'Contato, links, redes' },
    { id: 'settings', label: '⚙️ Configurações', desc: 'Exportar, importar, senha' },
  ];

  return (
    <div className="flex gap-1 overflow-x-auto pb-2" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-shrink-0 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
            activeTab === tab.id
              ? 'bg-gold-gradient text-stage-950 shadow-gold-glow'
              : 'text-stage-500 hover:text-stage-300 hover:bg-stage-800/50'
          }`}
          title={tab.desc}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ============ FORM FIELD COMPONENTS ============

function InputField({ label, error, required, children, helpText, className }: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  helpText?: string;
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className || ''}`}>
      <label className="label-field flex items-center gap-1">
        {label}
        {required && <span className="text-gold-500">*</span>}
      </label>
      {children}
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
      {helpText && !error && <p className="text-xs text-stage-600">{helpText}</p>}
    </div>
  );
}

function TextInput({ value, onChange, error, helpText, ...props }: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & { value: string; onChange: (v: string) => void; error?: string; helpText?: string }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      {...props}
    />
  );
}

function TextArea({ value, onChange, error, helpText, ...props }: Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value'> & { value: string; onChange: (v: string) => void; error?: string; helpText?: string }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`input-field min-h-[100px] resize-y ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      {...props}
    />
  );
}

function SelectInput({ value, onChange, options, error, ...props }: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> & {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  error?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
      {...props}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
}

function ImageUpload({ value, onChange, preview, label = 'Imagem', folder = 'hero' }: {
  value: string;
  onChange: (v: string) => void;
  preview?: string;
  label?: string;
  folder?: 'hero' | 'gallery' | 'about' | 'repertoire' | 'events';
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(preview || value || null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  // Check if current value is a legacy relative URL (e.g., /gallery-1.jpg)
  const isLegacyUrl = value && isLegacyRelativeUrl(value);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setUploadProgress(0);

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Por favor, selecione um arquivo de imagem (JPG, PNG, WebP, GIF)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Arquivo muito grande. Máximo 5MB');
      return;
    }

    setIsUploading(true);
    let progressInterval: ReturnType<typeof setInterval> | null = null;
    try {
      // Simulate progress for better UX (Supabase doesn't provide progress events)
      progressInterval = setInterval(() => {
        setUploadProgress(prev => prev !== null && prev < 90 ? prev + 10 : prev);
      }, 200);

      // Upload to Supabase Storage - returns public URL (NOT base64)
      const url = await uploadMediaFile(file, folder);

      if (progressInterval) clearInterval(progressInterval);
      setUploadProgress(100);

      onChange(url);
      setPreviewUrl(url);
      console.log('[ImageUpload] ✅ Upload successful, URL:', url);

      // Reset progress after brief delay
      setTimeout(() => setUploadProgress(null), 500);
    } catch (error) {
      if (progressInterval) clearInterval(progressInterval);
      setUploadProgress(null);
      const err = error as Error;
      console.error('[ImageUpload] ❌ Upload error:', err);
      setUploadError(err.message || 'Erro ao fazer upload da imagem. Verifique o console.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleUrlChange = (url: string) => {
    onChange(url);
    if (url) setPreviewUrl(url);
  };

  const clearImage = async () => {
    // Only delete from Supabase if it's a full HTTP URL (not legacy relative path)
    if (value && value.startsWith('http') && !isLegacyUrl) {
      await deleteMediaFile(value);
    }
    onChange('');
    setPreviewUrl(null);
  };

  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <InputField
          label={`${label} (Upload)`}
          helpText={
            isUploading && uploadProgress !== null
              ? `Enviando... ${uploadProgress}%`
              : isUploading
                ? 'Enviando...'
                : uploadError || 'Máx 5MB • JPG, PNG, WebP'
          }
          error={uploadError || undefined}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isUploading}
            className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gold-500/10 file:text-gold-500 hover:file:bg-gold-500/20 disabled:opacity-50"
          />
          {isUploading && uploadProgress !== null && (
            <div className="mt-2 h-1.5 bg-stage-800 rounded-full overflow-hidden" role="progressbar" aria-valuenow={uploadProgress} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full bg-gold-500 transition-all duration-200 ease-out"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
        </InputField>
        <InputField
          label={`${label} (URL)`}
          helpText={isLegacyUrl ? '⚠️ URL relativa legada detectada - substitua por upload ou URL absoluta' : 'Ou cole uma URL direta (https://...)'}
        >
          <TextInput value={value} onChange={(v) => handleUrlChange(v)} placeholder="https://exemplo.com/imagem.jpg" disabled={isUploading} />
        </InputField>
      </div>

      {isLegacyUrl && (
        <p className="text-xs text-amber-400 flex items-center gap-1">
          <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          URL relativa legada detectada: <code className="text-amber-300 bg-stage-800/50 px-1.5 py-0.5 rounded">{value}</code>. Faça upload de uma nova imagem ou insira uma URL absoluta (https://...).
        </p>
      )}

      {previewUrl && (
        <div className="relative max-w-xs mx-auto sm:mx-0">
          <img src={previewUrl} alt={label} className="w-full h-auto rounded-xl border border-stage-700/50 shadow-lg" />
          <button
            type="button"
            onClick={clearImage}
            disabled={isUploading}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/90 text-white hover:bg-red-500 transition-colors flex items-center justify-center disabled:opacity-50"
            aria-label="Remover imagem"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

// ============ REUSABLE LIST COMPONENTS ============

function SortableList<T extends { id: string }>({
  items,
  onChange,
  renderItem,
  addButtonLabel,
  onAdd,
  emptyMessage = 'Nenhum item cadastrado',
}: {
  items: T[];
  onChange: (items: T[]) => void;
  renderItem: (item: T, index: number, moveUp: (index: number) => void, moveDown: (index: number) => void, onDelete: (index: number) => void) => React.ReactNode;
  addButtonLabel: string;
  onAdd: () => void;
  emptyMessage?: string;
}) {
  const moveUp = useCallback((index: number) => {
    if (index > 0) {
      const newItems = [...items];
      [newItems[index - 1], newItems[index]] = [newItems[index], newItems[index - 1]];
      onChange(newItems);
    }
  }, [items, onChange]);

  const moveDown = useCallback((index: number) => {
    if (index < items.length - 1) {
      const newItems = [...items];
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
      onChange(newItems);
    }
  }, [items, onChange]);

  const handleDelete = useCallback((index: number) => {
    if (window.confirm('Excluir este item?')) {
      onChange(items.filter((_, i) => i !== index));
    }
  }, [items, onChange]);

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="card-stage text-center py-12 border-dashed border-stage-700/50">
          <svg className="w-12 h-12 mx-auto text-stage-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
          </svg>
          <p className="text-stage-500">{emptyMessage}</p>
        </div>
      ) : (
        items.map((item, index) => (
          <div key={item.id} className="card-stage group">
            <div className="p-4 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex flex-col gap-1.5 self-center sm:self-start opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => moveUp(index)} disabled={index === 0} className="p-2 rounded-lg bg-stage-800/50 text-stage-500 hover:text-gold-500 hover:bg-gold-500/10 disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Mover para cima">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <button onClick={() => moveDown(index)} disabled={index === items.length - 1} className="p-2 rounded-lg bg-stage-800/50 text-stage-500 hover:text-gold-500 hover:bg-gold-500/10 disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Mover para baixo">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                </div>
                <div className="flex-1 min-w-0">{renderItem(item, index, moveUp, moveDown, handleDelete)}</div>
              </div>
            </div>
          </div>
        ))
      )}

      <button onClick={onAdd} className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        {addButtonLabel}
      </button>
    </div>
  );
}

// ============ MAIN DASHBOARD ============

export default function AdminDashboard() {
  const [siteData, setSiteDataState] = useState<SiteData>(() => getSiteDataSync());
  const [activeTab, setActiveTab] = useState('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [saveProgress, setSaveProgress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [syncStatus, setSyncStatus] = useState({ supabase: false, localStorage: true });
  const lastKnownUpdatedAt = useRef<string | null>(null);
  // Ref to always have the latest siteData (avoids stale closure in handleSave)
  const siteDataRef = useRef(siteData);
  // Update ref after render to avoid "refs during render" warning
  useEffect(() => { siteDataRef.current = siteData; }, [siteData]);

// Initialize the ref from localStorage on mount
useEffect(() => {
  try {
    const stored = localStorage.getItem('rogerinho-site-data');
    if (stored) {
      const parsed = JSON.parse(stored) as { updatedAt?: string };
      lastKnownUpdatedAt.current = parsed.updatedAt || null;
      console.log('[AdminDashboard] Initialized lastKnownUpdatedAt from localStorage:', lastKnownUpdatedAt.current);
    }
  } catch (e) {
    console.error('[AdminDashboard] Error reading localStorage for updatedAt:', e);
  }
}, []);

  // Load initial data from Supabase (async) - ONLY if newer than local
  useEffect(() => {
    let mounted = true;
    getSiteData().then(data => {
      if (mounted) {
        const currentUpdatedAt = lastKnownUpdatedAt.current;
        const fetchedUpdatedAt = data.updatedAt;

        console.log('[AdminDashboard] 📊 Initial load comparison:', {
          fetchedUpdatedAt,
          currentUpdatedAt,
          isNewer: currentUpdatedAt ? fetchedUpdatedAt > currentUpdatedAt : 'N/A (first load)',
          isDifferent: !deepEqual(data, siteData)
        });

        // Only update if fetched data is newer OR different
        const shouldUpdate = !currentUpdatedAt ||
          fetchedUpdatedAt > currentUpdatedAt ||
          !deepEqual(data, siteData);

        if (shouldUpdate) {
          console.log('[AdminDashboard] ✅ Updating state with Supabase data');
          lastKnownUpdatedAt.current = fetchedUpdatedAt;
          setSiteDataState(data);
        } else {
          console.log('[AdminDashboard] ⏭️ Keeping local data - Supabase data is not newer');
        }
        setIsLoading(false);
      }
    }).catch((e) => {
      console.error('[AdminDashboard] ❌ Initial Supabase fetch failed:', e);
      if (mounted) setIsLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  // Listen for external updates
  useEffect(() => {
    const handleUpdate = (e: CustomEvent<SiteData>) => {
      const newData = e.detail;
      console.log('[AdminDashboard] 📥 Recebido site-data-updated, updatedAt:', newData.updatedAt);
      lastKnownUpdatedAt.current = newData.updatedAt;
      setSiteDataState(newData);
    };
    window.addEventListener('site-data-updated', handleUpdate as EventListener);
    return () => window.removeEventListener('site-data-updated', handleUpdate as EventListener);
  }, []);

  // Check sync status
  useEffect(() => {
    setSyncStatus(getSyncStatus());
  }, []);

  // Helper function to parse date from multiple formats and convert to YYYY-MM-DD
  const parseDateToISO = (dateStr: string): string | null => {
    if (!dateStr) return null;

    // Already in YYYY-MM-DD format
    const isoRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (isoRegex.test(dateStr)) {
      return dateStr;
    }

    // Try DD/MM/YYYY or DD-MM-YYYY
    const dmyRegex = /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/;
    const dmyMatch = dateStr.match(dmyRegex);
    if (dmyMatch) {
      const day = dmyMatch[1].padStart(2, '0');
      const month = dmyMatch[2].padStart(2, '0');
      const year = dmyMatch[3];
      return `${year}-${month}-${day}`;
    }

    console.warn('[AdminDashboard] ⚠️ Formato de data não reconhecido:', dateStr);
    return null;
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveProgress('Preparando dados...');
    try {
      // Sync hero.nextEvent to events.events (append to agenda as history)
      // Use siteDataRef.current to avoid stale closure - always get latest state
      const currentSiteData = siteDataRef.current;
      let updatedData = { ...currentSiteData, updatedAt: new Date().toISOString() };

      // If hero.nextEvent is enabled and has a title, append to agenda (with default date if missing)
      if (updatedData.hero?.nextEvent?.enabled && updatedData.hero.nextEvent.title) {
        const nextEvent = updatedData.hero.nextEvent;

        // Parse date from multiple formats - fallback to TODAY if missing/invalid
        const todayISO = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const parsedDate = parseDateToISO(nextEvent.date) || todayISO;

        if (!nextEvent.date) {
          console.log('[AdminDashboard] ℹ️ Data vazia no banner, usando data de hoje:', todayISO);
        } else if (!parseDateToISO(nextEvent.date)) {
          console.warn('[AdminDashboard] ⚠️ Data inválida no banner, usando data de hoje:', nextEvent.date, '→', todayISO);
        }

        // Create an EventItem from NextEventConfig - ALL fields mapped with safe defaults
        const eventItem: EventItem = {
          id: `evt-${Date.now()}`,
          title: nextEvent.title,
          date: parsedDate,                    // Always valid YYYY-MM-DD
          time: nextEvent.time || '20:00',     // Default 20:00
          venue: nextEvent.venue || '',        // Empty string if missing
          city: nextEvent.city || '',          // Empty string if missing
          type: nextEvent.type || 'Show Ao Vivo',
          genre: 'Sertanejo / Pagode / Samba / MPB',
          status: 'Confirmado',
          statusColor: 'text-green-500 bg-green-500/10 border-green-500/20',
          featured: true,
          notes: 'Adicionado automaticamente do banner do próximo evento',
          ctaText: nextEvent.ctaText,
          ctaHref: nextEvent.ctaHref,
        };

        console.log('[AdminDashboard] 📋 Mapeamento do banner para agenda:', {
          title: eventItem.title,
          date: eventItem.date,
          time: eventItem.time,
          venue: eventItem.venue,
          city: eventItem.city,
          type: eventItem.type,
        });

        // Check if this event already exists in the agenda (by date + title + venue)
        const existingEvents = updatedData.events?.events || [];
        const isDuplicate = existingEvents.some(
          (e) => e.date === eventItem.date && e.title === eventItem.title && e.venue === eventItem.venue
        );

        if (!isDuplicate) {
          // Append to events array (agenda works as history - append only)
          updatedData.events = {
            ...updatedData.events,
            events: [...existingEvents, eventItem],
          };
          console.log('[AdminDashboard] ✅ Evento do banner adicionado à agenda:', eventItem);
        } else {
          console.log('[AdminDashboard] ⏭️ Evento já existe na agenda, não duplicando');
        }
      }

      console.log('[AdminDashboard] handleSave - data being saved:', {
        galleryPhotosCount: updatedData.gallery?.photos?.length,
        galleryPhotosIds: updatedData.gallery?.photos?.map(p => p.id),
        galleryVideosCount: updatedData.gallery?.videos?.length,
        siteDataGalleryPhotosCount: currentSiteData.gallery?.photos?.length,
        eventsCount: updatedData.events?.events?.length,
      });

      setSaveProgress('Enviando para Supabase...');
      await setSiteData(updatedData);

      setSaveProgress('Verificando gravação...');
      // Small delay to let verification complete
      await new Promise(r => setTimeout(r, 200));

      setSaveProgress('Atualizando interface...');
      setSiteDataState(updatedData);

      setSaveProgress('Salvo com sucesso!');
      setTimeout(() => setSaveProgress(null), 2000);
    } catch (error) {
      console.error('Save error:', error);
      setSaveProgress(null);
      alert('Erro ao salvar. Verifique o console para detalhes.');
    }
    setIsSaving(false);
  };

  const handleReset = async () => {
    if (window.confirm('Tem certeza? Isso vai restaurar todos os padrões e perder as alterações não salvas.')) {
      const defaultData = await resetSiteData();
      setSiteDataState(defaultData);
    }
  };

  const handleExport = async () => {
    try {
      const json = exportSiteData();
      const copied = await copyToClipboard(json);
      if (!copied) {
        downloadSiteData();
      }
      alert(copied ? 'JSON copiado para a área de transferência!' : 'JSON baixado como arquivo!');
    } catch (error) {
      alert('Erro ao exportar');
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = importSiteData(event.target?.result as string);
        setSiteDataState(imported);
        alert('Dados importados com sucesso!');
      } catch (err) {
        alert('Erro ao importar: ' + (err as Error).message);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleChangePassword = () => {
    const { current, new: newPass, confirm } = passwordForm;
    if (!current || !newPass || !confirm) {
      alert('Preencha todos os campos');
      return;
    }
    if (newPass !== confirm) {
      alert('As novas senhas não coincidem');
      return;
    }
    if (newPass.length < 6) {
      alert('A nova senha deve ter pelo menos 6 caracteres');
      return;
    }
    if (changeAdminPassword(current, newPass)) {
      alert('Senha alterada com sucesso!');
      setShowPasswordModal(false);
      setPasswordForm({ current: '', new: '', confirm: '' });
    } else {
      alert('Senha atual incorreta');
    }
  };

  const logout = () => {
    clearAdminSession();
    window.location.href = '/admin';
  };

  return (
    <AdminLayout title="Painel Administrativo" subtitle="Gerencie todo o conteúdo do site" onLogout={logout} activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* Hero Tab */}
      {activeTab === 'hero' && (
        <HeroTab data={siteData.hero} onChange={(data) => setSiteDataState(prev => ({ ...prev, hero: data }))} />
      )}

      {/* About Tab */}
      {activeTab === 'about' && (
        <AboutTab data={siteData.about} onChange={(data) => setSiteDataState(prev => ({ ...prev, about: data }))} />
      )}

      {/* Repertoire Tab */}
      {activeTab === 'repertoire' && (
        <RepertoireTab data={siteData.repertoire} onChange={(data) => setSiteDataState(prev => ({ ...prev, repertoire: data }))} />
      )}

      {/* Gallery Tab */}
      {activeTab === 'gallery' && (
        <GalleryTab
          data={siteData.gallery}
          onChange={(galleryData) => {
            console.log('[AdminDashboard] GalleryTab onChange received:', {
              title: galleryData.title,
              subtitle: galleryData.subtitle,
              videosCount: galleryData.videos?.length,
              photosCount: galleryData.photos?.length,
              photosIds: galleryData.photos?.map(p => p.id),
              currentSiteDataPhotosCount: siteData.gallery?.photos?.length,
            });
            setSiteDataState(prev => ({ ...prev, gallery: galleryData }));
          }}
        />
      )}

      {/* Events Tab */}
      {activeTab === 'events' && (
        <EventsTab data={siteData.events} onChange={(data) => setSiteDataState(prev => ({ ...prev, events: data }))} />
      )}

      {/* Testimonials Tab */}
      {activeTab === 'testimonials' && (
        <TestimonialsTab data={siteData.testimonials} onChange={(data) => setSiteDataState(prev => ({ ...prev, testimonials: data }))} />
      )}

      {/* WhatsApp Tab */}
      {activeTab === 'whatsapp' && (
        <WhatsAppTab data={siteData.whatsapp} onChange={(data) => setSiteDataState(prev => ({ ...prev, whatsapp: data }))} />
      )}

      {/* Footer Tab */}
      {activeTab === 'footer' && (
        <FooterTab data={siteData.footer} onChange={(data) => setSiteDataState(prev => ({ ...prev, footer: data }))} />
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <SettingsTab
          onExport={handleExport}
          onImport={handleImport}
          onReset={handleReset}
          onSave={handleSave}
          isSaving={isSaving}
          showPasswordModal={showPasswordModal}
          setShowPasswordModal={setShowPasswordModal}
          passwordForm={passwordForm}
          setPasswordForm={setPasswordForm}
          handleChangePassword={handleChangePassword}
        />
      )}

      {/* Save Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-stage-900/95 backdrop-blur-sm border-t border-stage-800 p-4 z-50">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm text-stage-500">Alterações não salvas serão perdidas ao sair</span>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-stage-800/50 border border-stage-700/50">
                <span className={`w-2 h-2 rounded-full ${syncStatus.supabase ? 'bg-green-500' : 'bg-gray-500'}`} />
                <span className={syncStatus.supabase ? 'text-green-400' : 'text-gray-500'}>
                  Supabase: {syncStatus.supabase ? 'Conectado' : 'Desconectado'}
                </span>
              </span>
              <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-stage-800/50 border border-stage-700/50">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-green-400">LocalStorage: Ativo</span>
              </span>
              {isLoading && (
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400">
                  <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Carregando...
                </span>
              )}
              {isSaving && saveProgress && (
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-400">
                  <svg className="w-3 h-3 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {saveProgress}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleSave} disabled={isSaving || isLoading} className="btn-primary py-3 px-8">
              {isSaving ? (saveProgress || 'Salvando...') : isLoading ? 'Carregando...' : 'Salvar Todas as Alterações'}
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

// ============ TAB COMPONENTS ============

function HeroTab({ data, onChange }: { data: SiteData['hero']; onChange: (data: SiteData['hero']) => void }) {
  const [stats, setStats] = useState(data.stats || []);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações do Hero / Banner Principal</h2>
        <div className="space-y-4">
          <InputField label="Título Principal" required>
            <TextInput value={data.title} onChange={(v) => onChange({ ...data, title: v })} placeholder="Rogerinho Acústico" />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextArea value={data.subtitle} onChange={(v) => onChange({ ...data, subtitle: v })} placeholder="Descrição principal..." rows={2} />
          </InputField>
          <InputField label="Localização" required>
            <TextInput value={data.location} onChange={(v) => onChange({ ...data, location: v })} placeholder="Nova Fátima - Paraná" />
          </InputField>
          <InputField label="Texto do Botão CTA" required>
            <TextInput value={data.ctaText} onChange={(v) => onChange({ ...data, ctaText: v })} placeholder="Solicitar Orçamento" />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Mídia de Fundo</h2>
        <div className="space-y-4">
          <ImageUpload
            value={data.backgroundImage}
            onChange={(v) => onChange({ ...data, backgroundImage: v })}
            preview={data.backgroundImage}
            label="Foto de Capa"
            folder="hero"
          />
          <InputField label="Vídeo de Capa (URL YouTube ou MP4)" helpText="Opcional - YouTube embed URL ou link direto para MP4">
            <TextInput value={data.backgroundVideo || ''} onChange={(v) => onChange({ ...data, backgroundVideo: v })} placeholder="https://youtube.com/embed/..." />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Badges de Estatísticas</h2>
        <SortableList
          items={stats}
          onChange={setStats}
          addButtonLabel="Adicionar Badge"
          onAdd={() => setStats([...stats, { id: `stat-${Date.now()}`, value: '', label: '' }])}
          renderItem={(stat, index, _moveUp, _moveDown, _onDelete) => (
            <div className="flex flex-col sm:flex-row gap-3">
              <InputField label="Valor" className="flex-1">
                <TextInput value={stat.value} onChange={(v) => {
                  const newStats = [...stats];
                  newStats[index] = { ...stat, value: v };
                  setStats(newStats);
                }} placeholder="15+" />
              </InputField>
              <InputField label="Rótulo" className="flex-1">
                <TextInput value={stat.label} onChange={(v) => {
                  const newStats = [...stats];
                  newStats[index] = { ...stat, label: v };
                  setStats(newStats);
                }} placeholder="Anos de Música" />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, stats })} className="btn-secondary">Aplicar Badges</button>
        </div>
      </section>

      {/* Next Event Banner Section */}
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Banner do Próximo Evento (Hero)</h2>
        <div className="space-y-4">
          <InputField label="Ativar Banner do Próximo Evento">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <label className="flex items-center gap-3 cursor-pointer flex-1">
                <input
                  type="checkbox"
                  checked={data.nextEvent?.enabled || false}
                  onChange={(e) => onChange({
                    ...data,
                    nextEvent: {
                      ...(data.nextEvent || { enabled: false, title: '', date: '', time: '', venue: '', city: '', type: '', ctaText: '', ctaHref: '' }),
                      enabled: e.target.checked
                    }
                  })}
                  className="w-4 h-4 rounded border-stage-700 text-gold-500 focus:ring-gold-500"
                />
                <span className="text-stage-300 font-medium">Exibir banner do próximo evento na capa do site</span>
              </label>
              {data.nextEvent?.enabled && (
                <button
                  type="button"
                  onClick={() => onChange({
                    ...data,
                    nextEvent: {
                      enabled: false,
                      title: '',
                      date: '',
                      time: '',
                      venue: '',
                      city: '',
                      type: '',
                      ctaText: '',
                      ctaHref: '',
                    }
                  })}
                  className="btn-danger text-sm whitespace-nowrap"
                  title="Remove o evento do banner principal sem apagar o histórico da agenda"
                >
                  🗑️ Limpar Banner
                </button>
              )}
            </div>
          </InputField>

          {data.nextEvent?.enabled && (
            <>
              <InputField label="Título do Evento" required>
                <TextInput
                  value={data.nextEvent?.title || ''}
                  onChange={(v) => onChange({
                    ...data,
                    nextEvent: { ...data.nextEvent!, title: v }
                  })}
                  placeholder="Show de Fim de Ano"
                />
              </InputField>

              <div className="grid sm:grid-cols-2 gap-4">
                <InputField label="Data (YYYY-MM-DD)" required>
                  <TextInput
                    value={data.nextEvent?.date || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, date: v }
                    })}
                    placeholder="2024-12-29"
                    type="date"
                  />
                </InputField>

                <InputField label="Horário (HH:MM)" required>
                  <TextInput
                    value={data.nextEvent?.time || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, time: v }
                    })}
                    placeholder="20:00"
                    type="time"
                  />
                </InputField>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <InputField label="Local/Estabelecimento" required>
                  <TextInput
                    value={data.nextEvent?.venue || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, venue: v }
                    })}
                    placeholder="Aguativa Resort"
                  />
                </InputField>

                <InputField label="Cidade/Estado" required>
                  <TextInput
                    value={data.nextEvent?.city || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, city: v }
                    })}
                    placeholder="Nova Fátima - PR"
                  />
                </InputField>
              </div>

              <InputField label="Tipo do Evento" required>
                <TextInput
                  value={data.nextEvent?.type || ''}
                  onChange={(v) => onChange({
                    ...data,
                    nextEvent: { ...data.nextEvent!, type: v }
                  })}
                  placeholder="Show Ao Vivo"
                />
              </InputField>

              <div className="grid sm:grid-cols-2 gap-4">
                <InputField label="Texto do Botão CTA" helpText="Opcional">
                  <TextInput
                    value={data.nextEvent?.ctaText || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, ctaText: v }
                    })}
                    placeholder="Reservar Ingresso"
                  />
                </InputField>

                <InputField label="Link do Botão CTA" helpText="Opcional - URL completa (ex: WhatsApp, bilheteria)">
                  <TextInput
                    value={data.nextEvent?.ctaHref || ''}
                    onChange={(v) => onChange({
                      ...data,
                      nextEvent: { ...data.nextEvent!, ctaHref: v }
                    })}
                    placeholder="https://wa.me/554399540669"
                  />
                </InputField>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function AboutTab({ data, onChange }: { data: SiteData['about']; onChange: (data: SiteData['about']) => void }) {
  const [highlights, setHighlights] = useState(data.highlights || []);
  const [journey, setJourney] = useState(data.journey || []);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações Gerais</h2>
        <div className="space-y-4">
          <InputField label="Título da Seção" required>
            <TextInput value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextInput value={data.subtitle} onChange={(v) => onChange({ ...data, subtitle: v })} />
          </InputField>
          <InputField label="Biografia (HTML permitido)" required>
            <TextArea value={data.bio} onChange={(v) => onChange({ ...data, bio: v })} rows={8} helpText="Use tags HTML como <strong>, <em>, <br> para formatação" />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Destaques (4 cards)</h2>
        <SortableList
          items={highlights}
          onChange={setHighlights}
          addButtonLabel="Adicionar Destaque"
          onAdd={() => setHighlights([...highlights, { id: `hl-${Date.now()}`, icon: '⭐', title: '', description: '' }])}
          renderItem={(hl, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-3 gap-3">
              <InputField label="Ícone/Emoji" className="sm:col-span-1">
                <TextInput value={hl.icon} onChange={(v) => {
                  const newH = [...highlights];
                  newH[index] = { ...hl, icon: v };
                  setHighlights(newH);
                }} placeholder="🎤" maxLength={4} />
              </InputField>
              <InputField label="Título" className="sm:col-span-1">
                <TextInput value={hl.title} onChange={(v) => {
                  const newH = [...highlights];
                  newH[index] = { ...hl, title: v };
                  setHighlights(newH);
                }} />
              </InputField>
              <InputField label="Descrição" className="sm:col-span-2">
                <TextInput value={hl.description} onChange={(v) => {
                  const newH = [...highlights];
                  newH[index] = { ...hl, description: v };
                  setHighlights(newH);
                }} />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, highlights })} className="btn-secondary">Aplicar Destaques</button>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Linha do Tempo (Jornada)</h2>
        <SortableList
          items={journey}
          onChange={setJourney}
          addButtonLabel="Adicionar Marco"
          onAdd={() => setJourney([...journey, { id: `jr-${Date.now()}`, year: '', title: '', description: '' }])}
          renderItem={(jr, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-4 gap-3">
              <InputField label="Ano" className="sm:col-span-1">
                <TextInput value={jr.year} onChange={(v) => {
                  const newJ = [...journey];
                  newJ[index] = { ...jr, year: v };
                  setJourney(newJ);
                }} placeholder="2024" maxLength={4} />
              </InputField>
              <InputField label="Título" className="sm:col-span-1">
                <TextInput value={jr.title} onChange={(v) => {
                  const newJ = [...journey];
                  newJ[index] = { ...jr, title: v };
                  setJourney(newJ);
                }} />
              </InputField>
              <InputField label="Descrição" className="sm:col-span-2">
                <TextInput value={jr.description} onChange={(v) => {
                  const newJ = [...journey];
                  newJ[index] = { ...jr, description: v };
                  setJourney(newJ);
                }} />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, journey })} className="btn-secondary">Aplicar Jornada</button>
        </div>
      </section>
    </div>
  );
}

function RepertoireTab({ data, onChange }: { data: SiteData['repertoire']; onChange: (data: SiteData['repertoire']) => void }) {
  const [genres, setGenres] = useState(data.genres || []);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações Gerais</h2>
        <div className="space-y-4">
          <InputField label="Título da Seção" required>
            <TextInput value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextInput value={data.subtitle} onChange={(v) => onChange({ ...data, subtitle: v })} />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Gêneros Musicais</h2>
        <SortableList
          items={genres}
          onChange={setGenres}
          addButtonLabel="Adicionar Gênero"
          onAdd={() => setGenres([...genres, { id: `gn-${Date.now()}`, label: '', icon: '🎵', color: 'from-gray-500 to-gray-600', bgColor: 'bg-gray-500/10 border-gray-500/20', songs: [] }])}
          renderItem={(genre, index, _moveUp, _moveDown, _onDelete) => (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-4 gap-3">
                <InputField label="Nome" className="sm:col-span-1">
                  <TextInput value={genre.label} onChange={(v) => {
                    const newG = [...genres];
                    newG[index] = { ...genre, label: v };
                    setGenres(newG);
                  }} />
                </InputField>
                <InputField label="Ícone" className="sm:col-span-1">
                  <TextInput value={genre.icon} onChange={(v) => {
                    const newG = [...genres];
                    newG[index] = { ...genre, icon: v };
                    setGenres(newG);
                  }} maxLength={4} placeholder="🎵" />
                </InputField>
                <InputField label="Cor Gradiente" className="sm:col-span-1">
                  <TextInput value={genre.color} onChange={(v) => {
                    const newG = [...genres];
                    newG[index] = { ...genre, color: v };
                    setGenres(newG);
                  }} placeholder="from-amber-500 to-orange-500" />
                </InputField>
                <InputField label="Cor do Card" className="sm:col-span-1">
                  <TextInput value={genre.bgColor} onChange={(v) => {
                    const newG = [...genres];
                    newG[index] = { ...genre, bgColor: v };
                    setGenres(newG);
                  }} placeholder="bg-amber-500/10 border-amber-500/20" />
                </InputField>
              </div>
              <div className="border-t border-stage-700/30 pt-4">
                <h4 className="font-medium text-stage-400 mb-3">Músicas ({(genre.songs || []).length})</h4>
                <SongList songs={genre.songs || []} onChange={(songs) => {
                  const newG = [...genres];
                  newG[index] = { ...genre, songs };
                  setGenres(newG);
                }} />
              </div>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, genres })} className="btn-secondary">Aplicar Gêneros</button>
        </div>
      </section>
    </div>
  );
}

function SongList({ songs, onChange }: { songs: string[]; onChange: (songs: string[]) => void }) {
  const safeSongs = songs || [];
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const startEdit = (index: number) => {
    setEditingIndex(index);
    setEditValue(safeSongs[index]);
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      const newSongs = [...songs];
      newSongs[editingIndex] = editValue;
      onChange(newSongs);
      setEditingIndex(null);
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
  };

  return (
    <div className="space-y-2">
      {safeSongs.map((song, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className="w-8 text-center text-stage-500">{index + 1}.</span>
          {editingIndex === index ? (
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                onBlur={saveEdit}
                autoFocus
                className="input-field flex-1"
              />
              <button onClick={saveEdit} className="p-2 text-green-500 hover:bg-green-500/10 rounded" aria-label="Salvar">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </button>
              <button onClick={cancelEdit} className="p-2 text-red-500 hover:bg-red-500/10 rounded" aria-label="Cancelar">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          ) : (
            <>
              <span className="flex-1 text-stage-300 cursor-pointer hover:text-gold-500" onClick={() => startEdit(index)}>{song}</span>
              <button onClick={() => onChange(safeSongs.filter((_, i) => i !== index))} className="p-2 text-red-500 hover:bg-red-500/10 rounded" aria-label="Excluir música">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </>
          )}
        </div>
      ))}
      <button onClick={() => onChange([...safeSongs, 'Nova música - Artista'])} className="btn-secondary text-sm w-full sm:w-auto">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Adicionar Música
      </button>
    </div>
  );
}

function GalleryTab({ data, onChange }: { data: SiteData['gallery']; onChange: (data: SiteData['gallery']) => void }) {
  const [videos, setVideos] = useState(data.videos || []);
  const [photos, setPhotos] = useState(data.photos || []);

  // Refs to always have latest state for sync (avoids stale closures)
  const videosRef = useRef(videos);
  const photosRef = useRef(photos);
  videosRef.current = videos;
  photosRef.current = photos;

  // Sync to parent using refs for latest state - always sends complete gallery
  const syncToParent = useCallback((partial: Partial<SiteData['gallery']>) => {
    const payload = {
      title: partial.title ?? data.title,
      subtitle: partial.subtitle ?? data.subtitle,
      videos: partial.videos ?? videosRef.current,
      photos: partial.photos ?? photosRef.current,
    };
    console.log('[GalleryTab] syncToParent payload:', {
      title: payload.title,
      subtitle: payload.subtitle,
      videosCount: payload.videos.length,
      photosCount: payload.photos.length,
      photosIds: payload.photos.map(p => p.id),
      partialPhotosCount: partial.photos?.length,
      photosRefCount: photosRef.current.length,
    });
    onChange(payload);
  }, [data, onChange]);

  // Sync videos to parent - accepts either new array or updater function
  const handleVideosChange = useCallback((updater: typeof videos | ((prev: typeof videos) => typeof videos)) => {
    setVideos(prev => {
      const newVideos = typeof updater === 'function' ? updater(prev) : updater;
      console.log('[GalleryTab] handleVideosChange:', { prevCount: prev.length, newCount: newVideos.length, newIds: newVideos.map(v => v.id) });
      syncToParent({ videos: newVideos });
      return newVideos;
    });
  }, [syncToParent]);

  // Sync photos to parent - accepts either new array or updater function
  const handlePhotosChange = useCallback((updater: typeof photos | ((prev: typeof photos) => typeof photos)) => {
    setPhotos(prev => {
      const newPhotos = typeof updater === 'function' ? updater(prev) : updater;
      console.log('[GalleryTab] handlePhotosChange:', { prevCount: prev.length, newCount: newPhotos.length, newIds: newPhotos.map(p => p.id), updaterIsFn: typeof updater === 'function' });
      syncToParent({ photos: newPhotos });
      return newPhotos;
    });
  }, [syncToParent]);

  // Sync title/subtitle using refs for latest videos/photos
  const handleTitleChange = useCallback((title: string) => {
    syncToParent({ title });
  }, [syncToParent]);

  const handleSubtitleChange = useCallback((subtitle: string) => {
    syncToParent({ subtitle });
  }, [syncToParent]);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações Gerais</h2>
        <div className="space-y-4">
          <InputField label="Título da Seção" required>
            <TextInput value={data.title} onChange={handleTitleChange} />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextInput value={data.subtitle} onChange={handleSubtitleChange} />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Vídeos do YouTube</h2>
        <SortableList
          items={videos}
          onChange={handleVideosChange}
          addButtonLabel="Adicionar Vídeo"
          onAdd={() => handleVideosChange(prev => [...prev, { id: `vid-${Date.now()}`, youtubeId: '', title: '', thumbnail: '' }])}
          renderItem={(video, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-3 gap-3">
              <InputField label="ID do YouTube" className="sm:col-span-1">
                <TextInput value={video.youtubeId} onChange={(v) => handleVideosChange(prev => {
                  const newV = [...prev];
                  newV[index] = { ...newV[index], youtubeId: v };
                  return newV;
                })} placeholder="dQw4w9WgXcQ" helpText="Apenas o ID: youtube.com/watch?v=ID" />
              </InputField>
              <InputField label="Título" className="sm:col-span-1">
                <TextInput value={video.title} onChange={(v) => handleVideosChange(prev => {
                  const newV = [...prev];
                  newV[index] = { ...newV[index], title: v };
                  return newV;
                })} />
              </InputField>
              <InputField label="Thumbnail (opcional)" className="sm:col-span-1">
                <TextInput value={video.thumbnail || ''} onChange={(v) => handleVideosChange(prev => {
                  const newV = [...prev];
                  newV[index] = { ...newV[index], thumbnail: v };
                  return newV;
                })} placeholder="URL da thumbnail" />
              </InputField>
            </div>
          )}
        />
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Fotos da Galeria</h2>
        <SortableList
          items={photos}
          onChange={handlePhotosChange}
          addButtonLabel="Adicionar Foto"
          onAdd={() => handlePhotosChange(prev => [...prev, { id: `ph-${Date.now()}`, src: '', alt: '', caption: '' }])}
          renderItem={(photo, index, _moveUp, _moveDown, _onDelete) => (
            <div className="space-y-3">
              <ImageUpload
                value={photo.src}
                onChange={(v) => handlePhotosChange(prev => {
                  const newP = [...prev];
                  newP[index] = { ...newP[index], src: v };
                  return newP;
                })}
                preview={photo.src}
                label="Foto"
                folder="gallery"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <InputField label="Texto Alternativo (alt)">
                  <TextInput value={photo.alt} onChange={(v) => handlePhotosChange(prev => {
                    const newP = [...prev];
                    newP[index] = { ...newP[index], alt: v };
                    return newP;
                  })} placeholder="Descrição da imagem" />
                </InputField>
                <InputField label="Legenda">
                  <TextInput value={photo.caption || ''} onChange={(v) => handlePhotosChange(prev => {
                    const newP = [...prev];
                    newP[index] = { ...newP[index], caption: v };
                    return newP;
                  })} placeholder="Legenda opcional" />
                </InputField>
              </div>
            </div>
          )}
        />
      </section>
    </div>
  );
}

function EventsTab({ data, onChange }: { data: SiteData['events']; onChange: (data: SiteData['events']) => void }) {
  // Simple local state for editing - ALWAYS syncs from props when they change
  const [events, setEvents] = useState<EventItem[]>(data.events || []);

  // Simple, robust sync: whenever parent data.events changes, update local state
  // No isDirty blocking, no complex logic - parent is the source of truth
  useEffect(() => {
    if (data.events) {
      setEvents(data.events);
    }
  }, [data.events]);

  const statusOptions = [
    { value: 'Confirmado', label: '✅ Confirmado' },
    { value: 'Venda Antecipada', label: '🎫 Venda Antecipada' },
    { value: 'Últimos Ingressos', label: '⚠️ Últimos Ingressos' },
    { value: 'Esgotado', label: '❌ Esgotado' },
    { value: 'Evento Privado', label: '🔒 Evento Privado' },
    { value: 'Em Breve', label: '📅 Em Breve' },
    { value: 'Cancelado', label: '🚫 Cancelado' },
  ];

  const statusColorOptions = [
    { value: 'text-green-500 bg-green-500/10 border-green-500/20', label: 'Verde (Confirmado)' },
    { value: 'text-amber-500 bg-amber-500/10 border-amber-500/20', label: 'Âmbar (Venda/Últimos)' },
    { value: 'text-red-500 bg-red-500/10 border-red-500/20', label: 'Vermelho (Esgotado/Cancelado)' },
    { value: 'text-blue-500 bg-blue-500/10 border-blue-500/20', label: 'Azul (Privado)' },
    { value: 'text-purple-500 bg-purple-500/10 border-purple-500/20', label: 'Roxo (Em Breve)' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações Gerais</h2>
        <div className="space-y-4">
          <InputField label="Título da Seção" required>
            <TextInput value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextInput value={data.subtitle} onChange={(v) => onChange({ ...data, subtitle: v })} />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Eventos / Agenda</h2>
        <SortableList
          items={events}
          onChange={setEvents}
          addButtonLabel="Adicionar Evento"
          onAdd={() => setEvents([...events, { id: `evt-${Date.now()}`, date: '', time: '20:00', venue: '', city: '', type: 'Show Ao Vivo', genre: 'Sertanejo / Pagode / Samba / MPB', status: 'Confirmado', statusColor: 'text-green-500 bg-green-500/10 border-green-500/20', featured: false, notes: '' }])}
          renderItem={(event, index, _moveUp, _moveDown, onDelete) => (
            <div className="space-y-3">
              {/* Delete button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Excluir evento "${event.title || 'sem título'}" (${event.date})?`)) {
                      // 1. Remove do estado local (UI imediata)
                      onDelete(index);
                      // 2. Persiste no Supabase + localStorage via onChange
                      const newEvents = events.filter((_, i) => i !== index);
                      onChange({ ...data, events: newEvents });
                    }
                  }}
                  className="btn-danger text-sm px-3 py-1 hover:opacity-80 transition-opacity"
                  title="Excluir este evento da agenda (salva no banco)"
                >
                  🗑️ Excluir
                </button>
              </div>
              <div className="grid sm:grid-cols-4 gap-3">
                <InputField label="Data" className="sm:col-span-1">
                  <input type="date" value={event.date} onChange={(e) => {
                    const newE = [...events];
                    newE[index] = { ...event, date: e.target.value };
                    setEvents(newE);
                  }} className="input-field" />
                </InputField>
                <InputField label="Horário" className="sm:col-span-1">
                  <input type="time" value={event.time} onChange={(e) => {
                    const newE = [...events];
                    newE[index] = { ...event, time: e.target.value };
                    setEvents(newE);
                  }} className="input-field" />
                </InputField>
                <InputField label="Tipo" className="sm:col-span-1">
                  <TextInput value={event.type} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, type: v };
                    setEvents(newE);
                  }} placeholder="Show Ao Vivo" />
                </InputField>
                <InputField label="Status" className="sm:col-span-1">
                  <SelectInput value={event.status || ''} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, status: v };
                    setEvents(newE);
                  }} options={statusOptions} />
                </InputField>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <InputField label="Local / Casa">
                  <TextInput value={event.venue} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, venue: v };
                    setEvents(newE);
                  }} placeholder="Bar do Luiz Mauro" />
                </InputField>
                <InputField label="Cidade">
                  <TextInput value={event.city} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, city: v };
                    setEvents(newE);
                  }} placeholder="Nova Fátima - PR" />
                </InputField>
                <InputField label="Gêneros">
                  <TextInput value={event.genre || ''} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, genre: v };
                    setEvents(newE);
                  }} placeholder="Sertanejo / Pagode / Samba / MPB" />
                </InputField>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <InputField label="Cor do Status">
                  <SelectInput value={event.statusColor || ''} onChange={(v) => {
                    const newE = [...events];
                    newE[index] = { ...event, statusColor: v };
                    setEvents(newE);
                  }} options={statusColorOptions} />
                </InputField>
                <InputField label="Destaque" className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer w-full">
                    <input
                      type="checkbox"
                      checked={event.featured}
                      onChange={(e) => {
                        const newE = [...events];
                        newE[index] = { ...event, featured: e.target.checked };
                        setEvents(newE);
                      }}
                      className="w-4 h-4 rounded border-stage-700 text-gold-500 focus:ring-gold-500"
                    />
                    <span className="text-sm text-stage-300">Evento em destaque</span>
                  </label>
                </InputField>
              </div>
              <InputField label="Observações">
                <TextArea value={event.notes || ''} onChange={(v) => {
                  const newE = [...events];
                  newE[index] = { ...event, notes: v };
                  setEvents(newE);
                }} rows={2} placeholder="Notas internas, repertório especial, estrutura necessária..." />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, events })} className="btn-secondary">Aplicar Eventos</button>
        </div>
      </section>
    </div>
  );
}

function TestimonialsTab({ data, onChange }: { data: SiteData['testimonials']; onChange: (data: SiteData['testimonials']) => void }) {
  const [testimonials, setTestimonials] = useState(data.testimonials || []);
  const [stats, setStats] = useState(data.stats || []);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações Gerais</h2>
        <div className="space-y-4">
          <InputField label="Título da Seção" required>
            <TextInput value={data.title} onChange={(v) => onChange({ ...data, title: v })} />
          </InputField>
          <InputField label="Subtítulo" required>
            <TextInput value={data.subtitle} onChange={(v) => onChange({ ...data, subtitle: v })} />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Depoimentos</h2>
        <SortableList
          items={testimonials}
          onChange={setTestimonials}
          addButtonLabel="Adicionar Depoimento"
          onAdd={() => setTestimonials([...testimonials, { id: `test-${Date.now()}`, name: '', role: '', date: new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }), avatar: '', rating: 5, text: '', eventType: '', highlight: '' }])}
          renderItem={(testimonial, index, _moveUp, _moveDown, _onDelete) => (
            <div className="space-y-3">
              <div className="grid sm:grid-cols-3 gap-3">
                <InputField label="Nome" className="sm:col-span-1">
                  <TextInput value={testimonial.name} onChange={(v) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, name: v };
                    setTestimonials(newT);
                  }} />
                </InputField>
                <InputField label="Função/Evento" className="sm:col-span-1">
                  <TextInput value={testimonial.role} onChange={(v) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, role: v };
                    setTestimonials(newT);
                  }} />
                </InputField>
                <InputField label="Data" className="sm:col-span-1">
                  <TextInput value={testimonial.date} onChange={(v) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, date: v };
                    setTestimonials(newT);
                  }} placeholder="Dezembro 2024" />
                </InputField>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <InputField label="Avatar URL" className="sm:col-span-1">
                  <TextInput value={testimonial.avatar} onChange={(v) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, avatar: v };
                    setTestimonials(newT);
                  }} placeholder="https://..." />
                </InputField>
                <InputField label="Avaliação (1-5)" className="sm:col-span-1">
                  <input type="number" min="1" max="5" value={testimonial.rating} onChange={(e) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, rating: parseInt(e.target.value) || 5 };
                    setTestimonials(newT);
                  }} className="input-field" />
                </InputField>
                <InputField label="Tipo de Evento" className="sm:col-span-1">
                  <TextInput value={testimonial.eventType} onChange={(v) => {
                    const newT = [...testimonials];
                    newT[index] = { ...testimonial, eventType: v };
                    setTestimonials(newT);
                  }} placeholder="Casamento, Corporativo, etc" />
                </InputField>
              </div>
              <InputField label="Destaque">
                <TextInput value={testimonial.highlight} onChange={(v) => {
                  const newT = [...testimonials];
                  newT[index] = { ...testimonial, highlight: v };
                  setTestimonials(newT);
                }} placeholder="Ex: Entrada dos noivos com 'Evidências'" />
              </InputField>
              <InputField label="Texto do Depoimento">
                <TextArea value={testimonial.text} onChange={(v) => {
                  const newT = [...testimonials];
                  newT[index] = { ...testimonial, text: v };
                  setTestimonials(newT);
                }} rows={4} />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, testimonials })} className="btn-secondary">Aplicar Depoimentos</button>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Estatísticas do Rodapé</h2>
        <SortableList
          items={stats}
          onChange={setStats}
          addButtonLabel="Adicionar Stat"
          onAdd={() => setStats([...stats, { id: `st-${Date.now()}`, value: '', label: '', icon: '⭐' }])}
          renderItem={(stat, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-4 gap-3">
              <InputField label="Valor" className="sm:col-span-1">
                <TextInput value={stat.value} onChange={(v) => {
                  const newS = [...stats];
                  newS[index] = { ...stat, value: v };
                  setStats(newS);
                }} placeholder="4.9/5" />
              </InputField>
              <InputField label="Rótulo" className="sm:col-span-1">
                <TextInput value={stat.label} onChange={(v) => {
                  const newS = [...stats];
                  newS[index] = { ...stat, label: v };
                  setStats(newS);
                }} placeholder="Avaliação Média" />
              </InputField>
              <InputField label="Ícone/Emoji" className="sm:col-span-1">
                <TextInput value={stat.icon || ''} onChange={(v) => {
                  const newS = [...stats];
                  newS[index] = { ...stat, icon: v };
                  setStats(newS);
                }} maxLength={4} placeholder="⭐" />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, stats })} className="btn-secondary">Aplicar Stats</button>
        </div>
      </section>
    </div>
  );
}

function WhatsAppTab({ data, onChange }: { data: SiteData['whatsapp']; onChange: (data: SiteData['whatsapp']) => void }) {
  const [preFilled, setPreFilled] = useState(data.preFilledMessages || {});

  return (
    <div className="space-y-6 max-w-2xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Configurações do WhatsApp</h2>
        <div className="space-y-4">
          <InputField label="Número do WhatsApp" required helpText="Formato: 55 + DDD + número (ex: 554399540669)">
            <TextInput value={data.phoneNumber} onChange={(v) => onChange({ ...data, phoneNumber: v })} placeholder="554399540669" />
          </InputField>
          <InputField label="Mensagem Padrão" required>
            <TextArea value={data.defaultMessage} onChange={(v) => onChange({ ...data, defaultMessage: v })} rows={3} placeholder="Mensagem inicial ao abrir o WhatsApp..." />
          </InputField>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Mensagens Pré-preenchidas</h2>
        <div className="space-y-4">
          {Object.entries(preFilled).map(([key, value]) => (
            <InputField key={key} label={key.charAt(0).toUpperCase() + key.slice(1)} helpText={`Chave: ${key}`}>
              <TextArea value={value} onChange={(v) => {
                setPreFilled({ ...preFilled, [key]: v });
              }} rows={2} />
            </InputField>
          ))}
        </div>
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, preFilledMessages: preFilled })} className="btn-secondary">Aplicar Mensagens</button>
        </div>
      </section>
    </div>
  );
}

function FooterTab({ data, onChange }: { data: SiteData['footer']; onChange: (data: SiteData['footer']) => void }) {
  const [socialLinks, setSocialLinks] = useState(data.socialLinks || []);
  const [navLinks, setNavLinks] = useState(data.navigationLinks || {});
  const [servicesLinks, setServicesLinks] = useState(data.servicesLinks || []);

  return (
    <div className="space-y-6 max-w-4xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Marca e Contato</h2>
        <div className="space-y-4">
          <InputField label="Nome da Marca" required>
            <TextInput value={data.brandName} onChange={(v) => onChange({ ...data, brandName: v })} />
          </InputField>
          <InputField label="Descrição" required>
            <TextArea value={data.description} onChange={(v) => onChange({ ...data, description: v })} rows={3} />
          </InputField>
          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="E-mail" required>
              <TextInput type="email" value={data.email} onChange={(v) => onChange({ ...data, email: v })} placeholder="contato@exemplo.com" />
            </InputField>
            <InputField label="Endereço/Cidade" required>
              <TextInput value={data.address} onChange={(v) => onChange({ ...data, address: v })} placeholder="Nova Fátima - PR" />
            </InputField>
          </div>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Redes Sociais</h2>
        <SortableList
          items={socialLinks}
          onChange={setSocialLinks}
          addButtonLabel="Adicionar Rede Social"
          onAdd={() => setSocialLinks([...socialLinks, { id: `sl-${Date.now()}`, name: '', href: '', icon: '' }])}
          renderItem={(link, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-3 gap-3">
              <InputField label="Nome" className="sm:col-span-1">
                <TextInput value={link.name} onChange={(v) => {
                  const newL = [...socialLinks];
                  newL[index] = { ...link, name: v };
                  setSocialLinks(newL);
                }} placeholder="Instagram" />
              </InputField>
              <InputField label="URL" className="sm:col-span-1">
                <TextInput value={link.href} onChange={(v) => {
                  const newL = [...socialLinks];
                  newL[index] = { ...link, href: v };
                  setSocialLinks(newL);
                }} placeholder="https://instagram.com/..." />
              </InputField>
              <InputField label="Ícone (nome)" className="sm:col-span-1">
                <TextInput value={link.icon} onChange={(v) => {
                  const newL = [...socialLinks];
                  newL[index] = { ...link, icon: v };
                  setSocialLinks(newL);
                }} placeholder="instagram, youtube, spotify, facebook" />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, socialLinks })} className="btn-secondary">Aplicar Redes Sociais</button>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Links de Navegação</h2>
        <div className="space-y-4">
          {Object.entries(navLinks).map(([category, links]) => (
            <div key={category} className="border border-stage-700/30 rounded-xl p-4">
              <h4 className="font-semibold text-stage-50 mb-3">{category}</h4>
              <SortableList
                items={links}
                onChange={(newLinks) => setNavLinks({ ...navLinks, [category]: newLinks })}
                addButtonLabel={`Adicionar a ${category}`}
                onAdd={() => setNavLinks({ ...navLinks, [category]: [...links, { id: `nl-${Date.now()}`, label: '', href: '#' }] })}
                renderItem={(link, index, _moveUp, _moveDown, _onDelete) => (
                  <div className="grid sm:grid-cols-2 gap-3">
                    <InputField label="Rótulo">
                      <TextInput value={link.label} onChange={(v) => {
                        const newCategoryLinks = [...links];
                        newCategoryLinks[index] = { ...link, label: v };
                        setNavLinks({ ...navLinks, [category]: newCategoryLinks });
                      }} />
                    </InputField>
                    <InputField label="URL/Href">
                      <TextInput value={link.href} onChange={(v) => {
                        const newCategoryLinks = [...links];
                        newCategoryLinks[index] = { ...link, href: v };
                        setNavLinks({ ...navLinks, [category]: newCategoryLinks });
                      }} placeholder="#secao ou https://..." />
                    </InputField>
                  </div>
                )}
              />
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, navigationLinks: navLinks })} className="btn-secondary">Aplicar Navegação</button>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Links de Serviços</h2>
        <SortableList
          items={servicesLinks}
          onChange={setServicesLinks}
          addButtonLabel="Adicionar Serviço"
          onAdd={() => setServicesLinks([...servicesLinks, { id: `svc-${Date.now()}`, label: '', href: '#' }])}
          renderItem={(link, index, _moveUp, _moveDown, _onDelete) => (
            <div className="grid sm:grid-cols-2 gap-3">
              <InputField label="Rótulo">
                <TextInput value={link.label} onChange={(v) => {
                  const newL = [...servicesLinks];
                  newL[index] = { ...link, label: v };
                  setServicesLinks(newL);
                }} />
              </InputField>
              <InputField label="URL/Href">
                <TextInput value={link.href} onChange={(v) => {
                  const newL = [...servicesLinks];
                  newL[index] = { ...link, href: v };
                  setServicesLinks(newL);
                }} placeholder="# ou https://..." />
              </InputField>
            </div>
          )}
        />
        <div className="pt-4 border-t border-stage-700/30 flex justify-end">
          <button onClick={() => onChange({ ...data, servicesLinks })} className="btn-secondary">Aplicar Serviços</button>
        </div>
      </section>
    </div>
  );
}

function SettingsTab({
  onExport,
  onImport,
  onReset,
  onSave,
  isSaving,
  showPasswordModal,
  setShowPasswordModal,
  passwordForm,
  setPasswordForm,
  handleChangePassword,
}: {
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  onSave: () => void;
  isSaving: boolean;
  showPasswordModal: boolean;
  setShowPasswordModal: (v: boolean) => void;
  passwordForm: { current: string; new: string; confirm: string };
  setPasswordForm: (v: { current: string; new: string; confirm: string }) => void;
  handleChangePassword: () => void;
}) {
  return (
    <div className="space-y-6 max-w-2xl">
      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Backup e Restauração</h2>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={onExport} className="btn-primary flex-1" disabled={isSaving}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Exportar JSON (Copiar/Download)
            </button>
            <label className="btn-secondary flex-1 cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Importar JSON
              <input type="file" accept=".json" onChange={onImport} className="hidden" />
            </label>
          </div>
          <p className="text-sm text-stage-500">O backup inclui todo o conteúdo do site: Hero, Sobre, Repertório, Galeria, Agenda, Depoimentos, WhatsApp e Rodapé.</p>
        </div>
      </section>

      <section className="card-stage p-6 border border-red-500/30 bg-red-500/5">
        <h2 className="font-display text-xl font-bold text-red-400 mb-6">⚠️ Zona de Perigo</h2>
        <div className="space-y-4">
          <p className="text-stage-400">Essas ações são irreversíveis. Use com cuidado.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={onReset} className="btn-secondary border-red-500/30 text-red-400 hover:bg-red-500/10 flex-1" disabled={isSaving}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Restaurar Padrões de Fábrica
            </button>
            <button onClick={onSave} className="btn-primary flex-1" disabled={isSaving}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
              Salvar Tudo Agora
            </button>
          </div>
        </div>
      </section>

      <section className="card-stage p-6">
        <h2 className="font-display text-xl font-bold text-stage-50 mb-6">Segurança</h2>
        <div className="space-y-4">
          <button onClick={() => setShowPasswordModal(true)} className="btn-secondary w-full sm:w-auto">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Alterar Senha do Admin
          </button>
          <p className="text-sm text-stage-500">Senha atual: rogerinho2024 (padrão) - Recomenda-se alterar no primeiro acesso.</p>
        </div>
      </section>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stage-950/95 backdrop-blur-sm" onClick={() => setShowPasswordModal(false)}>
          <div className="card-stage w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-bold text-stage-50 mb-6">Alterar Senha</h3>
            <div className="space-y-4">
              <InputField label="Senha Atual" required>
                <input type="password" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} className="input-field" placeholder="rogerinho2024" autoComplete="current-password" />
              </InputField>
              <InputField label="Nova Senha" required>
                <input type="password" value={passwordForm.new} onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })} className="input-field" placeholder="Mínimo 6 caracteres" autoComplete="new-password" minLength={6} />
              </InputField>
              <InputField label="Confirmar Nova Senha" required>
                <input type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} className="input-field" placeholder="Repita a nova senha" autoComplete="new-password" />
              </InputField>
              <div className="flex gap-3 pt-2">
                <button onClick={handleChangePassword} className="btn-primary flex-1">Alterar</button>
                <button onClick={() => { setShowPasswordModal(false); setPasswordForm({ current: '', new: '', confirm: '' }); }} className="btn-secondary flex-1">Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}