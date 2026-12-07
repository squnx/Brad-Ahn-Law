import React, { useState, useRef } from 'react';
import { Modal } from 'react-bootstrap';
import { copy, languages, layoutCopy } from './translations';
import { sendCaseEvaluation } from './caseEvaluationService';
const initial = { type: '', date: '', location: '', injury: '', treatment: '', attorney: '', police: '', description: '', fullName: '', email: '', phone: '', method: '', consent: false };

// ==================================================
// Format Phone Number (XXX-XXX-XXXX)
// ==================================================
const formatPhone = (value) => {
  // Remove non-numeric characters and limit to 10 digits
  const digits = value.replace(/\D/g, '').slice(0, 10);

  // Return the area code without formatting
  if (digits.length <= 3) {
    return digits;
  }

  // Insert the first dash after the area code
  if (digits.length <= 6) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }

  // Insert the second dash to complete the US phone format
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export default function CaseEvaluationModal({ show, onHide }) {
  const [lang, setLang] = useState('en');
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const lock = useRef(false);
  const [attempted, setAttempted] = useState(false);
  const formRef = useRef(null);
  const t = copy[lang];
  const ui = layoutCopy[lang];
  const messages = {
    en: {
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      phone: 'Enter a 10-digit phone number.',
      date: 'Enter a valid date that is not in the future.',
      consent: 'Please confirm your agreement.'
    },
    ko: {
      required: '필수 입력 항목입니다.',
      email: '올바른 이메일 주소를 입력해 주세요.',
      phone: '10자리 전화번호를 입력해 주세요.',
      date: '오늘 또는 이전 날짜를 입력해 주세요.',
      consent: '동의 여부를 확인해 주세요.'
    },
    es: {
      required: 'Este campo es obligatorio.',
      email: 'Ingrese un correo electrónico válido.',
      phone: 'Ingrese un número de teléfono de 10 dígitos.',
      date: 'Ingrese una fecha válida que no sea futura.',
      consent: 'Confirme su consentimiento.'
    }
  }[lang];
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const radioKeys = ['type', 'injury', 'treatment', 'attorney', 'police', 'method'];
  const issue = key => {
    if (key === 'consent') return data.consent ? '' : messages.consent;
    if (!String(data[key] ?? '').trim()) return radioKeys.includes(key) ? t[36] : messages.required;
    if (key === 'email' && !/^[^\s@]+@[^\s@]+$/.test(data.email.trim())) return messages.email;
    if (key === 'date' && data.date > today) return messages.date;
    if (
      key === 'phone' &&
      !/^\d{3}-\d{3}-\d{4}$/.test(data.phone)
    ) {
      return messages.phone;
    }
    return '';
  };
  const invalid = key => attempted && !!issue(key);
  const errorId = key => `ce-validation-${key}`;
  const hint = key => invalid(key) && <span id={errorId(key)} className="ce-validation-message">{issue(key)}</span>;
  const attrs = key => ({ 'aria-invalid': invalid(key) || undefined, 'aria-describedby': invalid(key) ? errorId(key) : undefined });
  const section = (key, base) => `${base}${invalid(key) ? ' ce-invalid-section' : ''}`;
  const requiredKeys = step === 1 ? ['type'] : step === 2 ? [...(data.type !== '2' ? ['date', 'location', 'injury', 'treatment'] : []), 'attorney', ...(data.type === '0' ? ['police'] : ['description'])] : ['fullName', 'email', 'phone', 'method', 'consent'];
  const update = (key, value) => setData(prev => key === "type" && prev.type !== value ? { ...prev, type: value, date: "", location: "", injury: "", treatment: "", attorney: "", police: "", description: "" } : { ...prev, [key]: value });
  const close = () => { if (!lock.current) onHide(); };
  const reset = () => { setAttempted(false); setStep(1); setLang('en'); setData(initial); setError(false); };
  const submit = async e => {
    e.preventDefault();
    if (lock.current) return;
    const firstInvalid = requiredKeys.find(key => issue(key));
    if (firstInvalid) {
      setAttempted(true);
      requestAnimationFrame(() => {
        const target = formRef.current?.querySelector(`[data-ce-field="${firstInvalid}"]`);
        target?.querySelector('input, textarea')?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'nearest' });
      });
      return;
    }
    setAttempted(false);
    if (step < 3) { setStep(step + 1); return; }
    lock.current = true; setBusy(true); setError(false);
    try { await sendCaseEvaluation(data, lang); setStep(4); setData(initial); }
    catch { setError(true); }
    finally { lock.current = false; setBusy(false); }
  };
  const field = (key, index, type = 'text') => (
    <label
      data-ce-field={key}
      className={section(key, "ce-field")}
    >
      {index === 15 ? ui.name : t[index]} *
      <input
        className="form-control"
        type={type}
        required
        max={type === 'date' ? today : undefined}
        value={data[key]}
        maxLength={
          key === 'phone' || type === 'date'
            ? undefined
            : 160
        }
        placeholder={
          key === 'phone' ? '123-456-7890' : undefined
        }
        inputMode={
          key === 'phone' ? 'tel' : undefined
        }
        autoComplete={
          key === 'phone' ? 'tel-national' : undefined
        }
        onChange={e =>
          update(
            key,
            key === 'phone'
              ? formatPhone(e.target.value)
              : e.target.value
          )
        }
        {...attrs(key)}
      />
      {hint(key)}
    </label>
  );
  const choices = (key, index, options) => <fieldset data-ce-field={key} className={section(key, `ce-field ce-choice-${key}`)}><legend>{t[index]} *</legend><div className="ce-options">{options.map(([value, label]) => <label key={value} className="ce-option"><input type="radio" name={`ce-${key}`} required checked={data[key] === value} onChange={() => update(key, value)} {...attrs(key)} />{key === "type" && <i aria-hidden="true" className={`bi ${["bi-car-front", "bi-bandaid", "bi-briefcase"][Number(value)]}`} />}{label}</label>)}</div>{hint(key)}</fieldset>;
  const yesNo = key => choices(key, { injury: 10, treatment: 11, attorney: 12, police: 13 }[key], [['Yes', t[23]], ['No', t[24]]]);
  return <Modal show={show} onHide={close} onExited={reset} centered scrollable size="lg" backdrop={busy ? 'static' : true} keyboard={!busy} className="case-evaluation-modal" aria-labelledby="ce-title">
    <Modal.Header closeButton={!busy} closeLabel={t[34]}><Modal.Title id="ce-title"><img src="/logo-700x200.png" alt="Law Offices of Brad Ahn" /><span>{t[0]}</span></Modal.Title></Modal.Header>
    <Modal.Body lang={lang}>
      {step === 4 ? <div className="ce-success" role="status"><div aria-hidden="true">✓</div><h3>{t[31]}</h3><p>{t[32]}</p><button className="ce-primary" onClick={close}>{t[34]}</button></div> : <>
        <p className="ce-count">{ui.count(step)}</p>
        <ol className="ce-progress">{[1, 2, 3].map(n => <li key={n} aria-current={step === n ? 'step' : undefined} className={step >= n ? 'active' : ''}><span>{step > n ? '✓' : `0${n}`}</span>{t[n]}</li>)}</ol>
        <form key={step} ref={formRef} noValidate onSubmit={submit}>
          <div className="ce-intro"><h2>{ui.headings[step - 1]}</h2><p>{ui.intros[step - 1]}</p></div>
          <fieldset disabled={busy} className="ce-fields">
            {step === 1 && <><div className="ce-language-field"><p>{ui.language} *</p><div className="ce-languages" aria-label={ui.language}>{Object.entries(languages).map(([key, label]) => <button key={key} type="button" disabled={busy} aria-pressed={lang === key} onClick={() => setLang(key)}>{label}</button>)}</div></div>{choices('type', 4, [['0', t[5]], ['1', t[6]], ['2', t[7]]])}</>}
            {step === 2 && <>{data.type !== '2' && <>{field('date', 8, 'date')}{field('location', 9)}{yesNo('injury')}{yesNo('treatment')}</>}{yesNo('attorney')}{data.type === '0' && yesNo('police')}{data.type !== '0' && <label data-ce-field="description" className={section("description", "ce-field")}>{t[14]} *<textarea className="form-control" required maxLength={1000} rows={3} value={data.description} onChange={e => update('description', e.target.value)} {...attrs("description")} />{hint("description")}</label>}</>}
            {step === 3 && <>{field('fullName', 15)}{field('email', 17, 'email')}{field('phone', 18, 'tel')}{choices('method', 19, [['Phone', t[20]], ['Email', t[21]], ['SMS', t[22]]])}<div data-ce-field="consent" className={section("consent", "ce-consent-validation")}><label className="ce-option"><input type="checkbox" required checked={data.consent} onChange={e => update('consent', e.target.checked)} {...attrs("consent")} />{t[25]}</label>{hint("consent")}</div></>}
          </fieldset>
          {error && <p role="alert" className="ce-error">{t[33]}</p>}
          <div className="ce-actions">{step > 1 && <button type="button" disabled={busy} onClick={() => { setAttempted(false); setError(false); setStep(step - 1); }}>← {t[27]}</button>}<button className="ce-primary" type="submit" disabled={busy}>{busy ? t[30] : step === 3 ? t[29] : t[28]} {!busy && " →"}</button></div>
        </form><footer className="ce-footer"><p>{t[35]}</p><p>{t[26]}</p></footer></>}
    </Modal.Body>
  </Modal>;
}
