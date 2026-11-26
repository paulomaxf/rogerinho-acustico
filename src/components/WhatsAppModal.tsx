'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { ScrollReveal } from './ui/ScrollReveal';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '554399540669';

const eventTypes = [
  { value: 'casamento', label: '💍 Casamento' },
  { value: 'formatura', label: '🎓 Formatura' },
  { value: 'corporativo', label: '🏢 Evento Corporativo' },
  { value: 'aniversario', label: '🎂 Aniversário' },
  { value: 'festa-junina', label: '🎪 Festa Junina' },
  { value: 'bodas', label: '💎 Bodas' },
  { value: 'show-bar', label: '🎤 Show em Bar/Casa Noturna' },
  { value: 'festival', label: '🎪 Festival' },
  { value: 'outro', label: '📋 Outro' },
];

const budgetRanges = [
  { value: '', label: 'Selecione uma faixa' },
  { value: 'ate-3000', label: 'Até R$ 3.000' },
  { value: '3000-5000', label: 'R$ 3.000 - R$ 5.000' },
  { value: '5000-8000', label: 'R$ 5.000 - R$ 8.000' },
  { value: '8000-12000', label: 'R$ 8.000 - R$ 12.000' },
  { value: '12000+', label: 'Acima de R$ 12.000' },
  { value: 'a-combinar', label: 'A combinar' },
];

export default function WhatsAppModal({ isOpen, onClose }: WhatsAppModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    eventCity: '',
    guests: '',
    budget: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Handle external events (from other components)
  useEffect(() => {
    const handleOpenWhatsApp = (e: CustomEvent) => {
      if (e.detail?.message) {
        setFormData(prev => ({ ...prev, message: e.detail.message }));
      }
      if (!isOpen) {
        // We can't directly open from here since we're controlled by parent
        // Parent should listen to this event too
      }
    };
    window.addEventListener('open-whatsapp', handleOpenWhatsApp as EventListener);
    return () => window.removeEventListener('open-whatsapp', handleOpenWhatsApp as EventListener);
  }, [isOpen]);

  // Focus trap and escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    // Focus first input
    setTimeout(() => {
      const firstInput = modalRef.current?.querySelector('input, select, textarea') as HTMLElement;
      firstInput?.focus();
    }, 100);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
    if (!formData.phone.trim()) newErrors.phone = 'WhatsApp é obrigatório';
    else if (!/^[\d\s\(\)\-\+]{10,}$/.test(formData.phone)) newErrors.phone = 'WhatsApp inválido';
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    if (!formData.eventType) newErrors.eventType = 'Selecione o tipo de evento';
    if (!formData.eventDate) newErrors.eventDate = 'Data do evento é obrigatória';
    if (!formData.eventCity.trim()) newErrors.eventCity = 'Cidade é obrigatória';
    if (!formData.guests.trim()) newErrors.guests = 'Número de convidados é obrigatório';
    if (!formData.budget) newErrors.budget = 'Selecione a faixa de investimento';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppMessage = (): string => {
    const lines = [
      '🎤 *NOVO ORÇAMENTO - JOÃO SILVA*',
      '',
      `👤 *Nome:* ${formData.name}`,
      `📱 *WhatsApp:* ${formData.phone}`,
      formData.email ? `📧 *E-mail:* ${formData.email}` : '',
      '',
      `🎭 *Tipo de Evento:* ${eventTypes.find(t => t.value === formData.eventType)?.label || formData.eventType}`,
      `📅 *Data:* ${new Date(formData.eventDate).toLocaleDateString('pt-BR')}`,
      `📍 *Cidade:* ${formData.eventCity}`,
      `👥 *Convidados:* ${formData.guests}`,
      `💰 *Investimento:* ${budgetRanges.find(b => b.value === formData.budget)?.label || formData.budget}`,
    ];

    if (formData.message.trim()) {
      lines.push('', `💬 *Mensagem:* ${formData.message}`);
    }

    lines.push('', '---', 'Enviado pelo site: joaosilva.com.br');

    return lines.filter(Boolean).join('\n');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setSubmitSuccess(true);
    setIsSubmitting(false);

    // Reset form after success
    setTimeout(() => {
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: '',
        eventDate: '',
        eventCity: '',
        guests: '',
        budget: '',
        message: '',
      });
      setSubmitSuccess(false);
      onClose();
    }, 2000);
  };

  const formatPhone = (value: string): string => {
    const digits = value.replace(/\D/g, '');
    if (digits.length <= 11) {
      if (digits.length <= 2) return `(${digits}`;
      if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }
    return value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stage-950/95 backdrop-blur-sm animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      ref={modalRef}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-stage-900 to-stage-950 border border-stage-700/50 rounded-2xl shadow-stage">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stage-700/30 sticky top-0 bg-stage-900/95 backdrop-blur-sm rounded-t-2xl z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold-glow">
              <svg className="w-7 h-7 text-stage-950" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
              </svg>
            </div>
            <div>
              <h2 id="modal-title" className="font-display text-xl font-bold text-stage-50">
                {submitSuccess ? 'Enviando para WhatsApp...' : 'Solicitar Orçamento'}
              </h2>
              <p className="text-sm text-stage-500">Respondo em até 2 horas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSubmitting || submitSuccess}
            className="p-2 rounded-xl bg-stage-800/50 text-stage-400 hover:text-gold-500 hover:bg-gold-500/10 transition-all duration-300 disabled:opacity-50"
            aria-label="Fechar formulário"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-6" noValidate>
          {submitSuccess && (
            <div className="text-center py-8 animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-stage-50 mb-2">Redirecionando...</h3>
              <p className="text-stage-400">Abrindo WhatsApp com sua mensagem preenchida</p>
            </div>
          )}

          {!submitSuccess && (
            <>
              {/* Row 1: Name */}
              <ScrollReveal delay={0}>
                <div>
                  <label htmlFor="name" className="label-field">
                    Nome Completo <span className="text-gold-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                    placeholder="Seu nome completo"
                    autoComplete="name"
                    disabled={isSubmitting}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">{errors.name}</p>
                  )}
                </div>
              </ScrollReveal>

              {/* Row 2: Phone & Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <ScrollReveal delay={50}>
                  <div>
                    <label htmlFor="phone" className="label-field">
                      WhatsApp <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className={`input-field ${errors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="(11) 99999-9999"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      maxLength={15}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1 text-sm text-red-500" role="alert">{errors.phone}</p>
                    )}
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={100}>
                  <div>
                    <label htmlFor="email" className="label-field">
                      E-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="seu@email.com"
                      autoComplete="email"
                      disabled={isSubmitting}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-sm text-red-500" role="alert">{errors.email}</p>
                    )}
                  </div>
                </ScrollReveal>
              </div>

              {/* Row 3: Event Type & Date */}
              <div className="grid sm:grid-cols-2 gap-4">
                <ScrollReveal delay={150}>
                  <div>
                    <label htmlFor="eventType" className="label-field">
                      Tipo de Evento <span className="text-gold-500">*</span>
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className={`input-field ${errors.eventType ? 'border-red-500 focus:ring-red-500' : ''}`}
                      disabled={isSubmitting}
                      aria-invalid={errors.eventType ? 'true' : 'false'}
                      aria-describedby={errors.eventType ? 'eventType-error' : undefined}
                    >
                      <option value="">Selecione o tipo</option>
                      {eventTypes.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p id="eventType-error" className="mt-1 text-sm text-red-500" role="alert">{errors.eventType}</p>
                    )}
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <div>
                    <label htmlFor="eventDate" className="label-field">
                      Data do Evento <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="date"
                      id="eventDate"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className={`input-field ${errors.eventDate ? 'border-red-500 focus:ring-red-500' : ''}`}
                      min={new Date().toISOString().split('T')[0]}
                      disabled={isSubmitting}
                      aria-invalid={errors.eventDate ? 'true' : 'false'}
                      aria-describedby={errors.eventDate ? 'eventDate-error' : undefined}
                    />
                    {errors.eventDate && (
                      <p id="eventDate-error" className="mt-1 text-sm text-red-500" role="alert">{errors.eventDate}</p>
                    )}
                  </div>
                </ScrollReveal>
              </div>

              {/* Row 4: City & Guests */}
              <div className="grid sm:grid-cols-2 gap-4">
                <ScrollReveal delay={250}>
                  <div>
                    <label htmlFor="eventCity" className="label-field">
                      Cidade do Evento <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="eventCity"
                      name="eventCity"
                      value={formData.eventCity}
                      onChange={handleChange}
                      className={`input-field ${errors.eventCity ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="São Paulo - SP"
                      disabled={isSubmitting}
                      aria-invalid={errors.eventCity ? 'true' : 'false'}
                      aria-describedby={errors.eventCity ? 'eventCity-error' : undefined}
                    />
                    {errors.eventCity && (
                      <p id="eventCity-error" className="mt-1 text-sm text-red-500" role="alert">{errors.eventCity}</p>
                    )}
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={300}>
                  <div>
                    <label htmlFor="guests" className="label-field">
                      Nº de Convidados <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className={`input-field ${errors.guests ? 'border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="100"
                      min="1"
                      max="10000"
                      disabled={isSubmitting}
                      aria-invalid={errors.guests ? 'true' : 'false'}
                      aria-describedby={errors.guests ? 'guests-error' : undefined}
                    />
                    {errors.guests && (
                      <p id="guests-error" className="mt-1 text-sm text-red-500" role="alert">{errors.guests}</p>
                    )}
                  </div>
                </ScrollReveal>
              </div>

              {/* Row 5: Budget */}
              <ScrollReveal delay={350}>
                <div>
                  <label htmlFor="budget" className="label-field">
                    Faixa de Investimento <span className="text-gold-500">*</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={`input-field ${errors.budget ? 'border-red-500 focus:ring-red-500' : ''}`}
                    disabled={isSubmitting}
                    aria-invalid={errors.budget ? 'true' : 'false'}
                    aria-describedby={errors.budget ? 'budget-error' : undefined}
                  >
                    {budgetRanges.map(range => (
                      <option key={range.value} value={range.value}>{range.label}</option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p id="budget-error" className="mt-1 text-sm text-red-500" role="alert">{errors.budget}</p>
                  )}
                </div>
              </ScrollReveal>

              {/* Row 6: Message */}
              <ScrollReveal delay={400}>
                <div>
                  <label htmlFor="message" className="label-field">
                    Detalhes do Evento
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="input-field min-h-[120px] resize-y"
                    placeholder="Conte-me sobre seu evento: estilo musical preferido, músicas especiais, horário previsto, necessidades especiais..."
                    disabled={isSubmitting}
                    rows={4}
                  />
                  <p className="mt-1 text-xs text-stage-600">Opcional - ajuda a personalizar seu orçamento</p>
                </div>
              </ScrollReveal>

              {/* Privacy Note */}
              <ScrollReveal delay={450}>
                <p className="text-xs text-stage-600 text-center">
                  Seus dados são usados apenas para envio do orçamento via WhatsApp.
                  <a href="#" className="text-gold-500 hover:underline">Política de Privacidade</a>
                </p>
              </ScrollReveal>

              {/* Submit Button */}
              <ScrollReveal delay={500}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-lg disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Preparando WhatsApp...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.372-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a22.52 22.52 0 0 1-4.897-.43 50.023 50.023 0 0 1-4.766-3.718c-.597-.781-.845-1.685-.841-1.778a15.4 15.4 0 0 1 .337-2.036 46.53 46.53 0 0 1 2.34-5.526c.597-1.134 1.18-2.252 1.666-3.18.14-.252.207-.51.14-.74-.08-.295-.944-1.275-1.148-1.44-.204-.166-.447-.293-.686-.352-.238-.058-.477-.092-.716-.112-.35-.03-.696-.043-1.042-.063-.733-.04-1.395-.25-1.955-.673-1.045-.783-1.646-2.203-1.646-2.852 0-.667.606-1.22 1.842-1.844.465-.235.987-.41 1.45-.54.46-.13.92-.24 1.38-.31.75-.11 1.277-.18 1.557-.21.42-.04.84-.047 1.26-.047.347 0 .694.023 1.042.067.346.044.702.124 1.028.25.56.213.96.623 1.14 1.067.257.635.163 1.293-.07 1.784-.42.895-1.39 2.27-2.226 3.25-.58.678-.974 1.225-1.198 1.527-.14.195-.257.37-.36.535-.076.11-.138.208-.18.292-.06.12-.046.163.04.253.15.16.41.38.613.456.603.21 1.307.374 1.842.374.16 0 .332-.02.497-.044.194-.03.36-.06.53-.105.33-.07.64-.158.93-.28.546-.22 1.03-.44 1.44-.718.52-.354.84-.81.84-1.067 0-.25-.278-.512-.667-.82-.39-.308-.89-.518-1.39-.674-.5-.156-1.07-.24-1.58-.274-.48-.03-.96-.035-1.38-.035-.81 0-1.42.09-1.97.138-.74.06-1.28.225-1.56.39-.29.165-.5.39-.66.632-.17.25-.303.58-.34.996-.056.617.19 1.127.544 1.47.466.453.897.83 1.297 1.23.396.397.722.807.97 1.234.25.425.32.87.32 1.316 0 .458-.077.91-.227 1.36-.202.597-.57 1.1-1.09 1.49-.41.31-.89.54-1.38.72-.36.14-.78.27-1.1.38-.53.18-1.016.28-1.2.28h-.043c-.84 0-2.01-.147-3.842-.706-2.73-.832-4.392-2.682-4.506-2.84-.175-.23-.173-.456.025-.707.26-.326.82-.807 1.113-1.047.3-.24.58-.46.93-.66.36-.2.7-.39 1.04-.58.48-.27.92-.5.1.36-.81.86-1.16 1.46-1.176 1.67-.244.17-.53.34-.784.492-.384.24-.74.465-1.05.67-.31.2-.57.38-.79.52-.43.26-.82.5-.945.5-.13 0-.25-.02-.36-.06a3.17 3.17 0 0 1-.66-.312 2.53 2.53 0 0 1-.52-.45 1.38 1.38 0 0 1-.37-.45c-.18-.23-.3-.48-.36-.73-.05-.25-.02-.5.04-.74.07-.23.2-.46.4-.66.48-.44 1.24-.87 1.94-1.37 1.34-.94 2.27-1.92 2.94-2.83.44-.6.8-.8 1.34-.98.78-.25 1.58-.27 2.22-.17.77.13 1.29.52 1.57 1.02.24.43.24.88.13 1.29-.12.42-.5.71-.95.83-.6.15-1.19.19-1.61.19-.88 0-1.92-.19-3.07-.54-1.14-.35-2.19-.87-3.14-1.56-.54-.4-1.03-.85-1.43-1.37l-.05-.055H4.559v.588c0 1.107.858 2.007 1.915 2.007.43 0 .83-.08 1.21-.22l.48-.18c.26-.1.5-.2.72-.28.54-.19 1.05-.44 1.52-.76.31-.22.58-.47.8-.75.43-.54.64-1.17.64-1.88 0-.46-.12-.89-.35-1.28-.25-.42-.63-.73-1.1-.9-.37-.14-.74-.27-1.1-.39-.63-.2-.88-.25-.88-.25" />
                      </svg>
                      Enviar para WhatsApp
                    </span>
                  )}
                </button>
              </ScrollReveal>
            </>
          )}
        </form>
      </div>
    </div>
  );
}