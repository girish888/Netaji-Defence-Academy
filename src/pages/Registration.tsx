import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { academy, courses } from '../data/site';
import { indiaStates } from '../data/india';
import {
  areSameMobileNumbers,
  buildWeb3FormsPayload,
  isHumanChallengeAnswerValid,
  web3FormsEndpoint,
  whatsappMessage,
  whatsappUrl,
} from '../lib/logic';

const mobileMismatchError = 'Student and father mobile numbers must not be the same.';

type EmailStatus = 'idle' | 'sending' | 'sent' | 'error';
type WhatsappChoice = 'pending' | 'accepted' | 'declined';

function createChallenge() {
  return {
    a: Math.floor(Math.random() * 8) + 2,
    b: Math.floor(Math.random() * 8) + 1,
  };
}

const fields = [
  { name: 'Full Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'Father’s Full Name', type: 'text', autoComplete: 'off', required: true },
  { name: 'Mobile Number', type: 'tel', autoComplete: 'tel-national', required: true },
  { name: 'Father’s Mobile Number', type: 'tel', autoComplete: 'off', required: false },
  { name: 'Date of Birth', type: 'date', autoComplete: 'bday', required: true },
  {
    name: 'Educational Qualification',
    type: 'text',
    autoComplete: 'off',
    required: true,
  },
  {
    name: 'Profession',
    type: 'text',
    autoComplete: 'organization-title',
    required: true,
  },
  { name: 'Email ID', type: 'email', autoComplete: 'email', required: true },
  { name: 'State', type: 'text', autoComplete: 'address-level1', required: true },
  { name: 'District', type: 'text', autoComplete: 'address-level2', required: true },
];

export default function Registration() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [link, setLink] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [emailStatus, setEmailStatus] = useState<EmailStatus>('idle');
  const [emailNote, setEmailNote] = useState('');
  const [whatsappChoice, setWhatsappChoice] = useState<WhatsappChoice>('pending');
  const [challenge, setChallenge] = useState({ a: 4, b: 3 });
  const [notRobotChecked, setNotRobotChecked] = useState(false);
  const [robotAnswer, setRobotAnswer] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const reviewRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setChallenge(createChallenge());
  }, []);

  useEffect(() => {
    const courseParam = new URLSearchParams(window.location.search).get('course');
    if (!courseParam) return;
    const match = courses.find((course) => course.id === courseParam);
    if (match) setSelectedCourse(match.name);
  }, []);

  useEffect(() => {
    if (message)
      reviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [message]);

  function checkMobileNumbers() {
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const sameMobile = areSameMobileNumbers(
      String(data.get('Mobile Number') ?? ''),
      String(data.get('Father’s Mobile Number') ?? ''),
    );
    setError((current) =>
      sameMobile ? mobileMismatchError : current === mobileMismatchError ? '' : current,
    );
    if (sameMobile) {
      setMessage('');
      setLink('');
      setEmailStatus('idle');
      setEmailNote('');
    }
  }

  async function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (emailStatus === 'sending') return;
    setError('');
    setCopied(false);
    setLink('');
    setEmailStatus('idle');
    setEmailNote('');
    setWhatsappChoice('pending');
    const data = new FormData(event.currentTarget);
    if (data.get('botcheck')) return;
    const birthDate = String(data.get('Date of Birth'));
    if (birthDate > new Date().toISOString().slice(0, 10)) {
      setError('Date of birth must not be in the future.');
      return;
    }
    for (const field of fields.filter((item) => item.required)) {
      if (!String(data.get(field.name) ?? '').trim()) {
        setError(`Please enter ${field.name.toLowerCase()}.`);
        setMessage('');
        return;
      }
    }
    if (
      areSameMobileNumbers(
        String(data.get('Mobile Number') ?? ''),
        String(data.get('Father’s Mobile Number') ?? ''),
      )
    ) {
      setError(mobileMismatchError);
      setMessage('');
      return;
    }
    if (
      !notRobotChecked ||
      !isHumanChallengeAnswerValid(challenge.a + challenge.b, robotAnswer)
    ) {
      setError('Please complete the "I am not a robot" verification correctly.');
      setMessage('');
      setChallenge(createChallenge());
      setRobotAnswer('');
      return;
    }
    const details: Record<string, string> = {};
    for (const [key, value] of data.entries()) {
      if (
        !['access_key', 'botcheck', 'consent', 'robotCheck', 'robotAnswer'].includes(key)
      )
        details[key] = String(value);
    }
    const prepared = whatsappMessage(details);
    setIsEditing(false);
    if (academy.whatsapp) {
      try {
        setLink(whatsappUrl(academy.whatsapp, prepared));
      } catch {
        setError(
          'The academy WhatsApp number needs to be verified. You can copy your enquiry below.',
        );
      }
    }

    if (academy.email && academy.web3formsKey.trim()) {
      setEmailStatus('sending');
      try {
        const response = await fetch(web3FormsEndpoint, {
          method: 'POST',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(buildWeb3FormsPayload(academy.web3formsKey, details)),
        });
        const result = (await response.json().catch(() => null)) as {
          success?: boolean;
          message?: string;
        } | null;
        if (!response.ok || result?.success !== true) {
          setEmailStatus('error');
          setEmailNote(
            'Could not send email notification right now. You can try again or send via WhatsApp below.',
          );
        } else {
          setEmailStatus('sent');
          setEmailNote(`Registration notification sent to ${academy.email}.`);
        }
      } catch {
        setEmailStatus('error');
        setEmailNote(
          'Could not send email notification right now. You can try again or send via WhatsApp below.',
        );
      }
    }

    setMessage(prepared);
  }

  function editEnquiry() {
    setIsEditing(true);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function sendToWhatsApp() {
    if (!link) return;
    setWhatsappChoice('accepted');
    window.location.assign(link);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setError(
        'Copy is unavailable in this browser. Select and copy the message text below.',
      );
    }
  }

  return (
    <section className="section container registration-layout">
      <aside className="registration-sidebar">
        <p className="eyebrow">A SIMPLE FIRST STEP</p>
        <h2>
          Let’s get to
          <br />
          know your goals.
        </h2>
        <ol>
          <li>
            <span>01</span>
            <div>
              <h3>Share your details</h3>
              <p>Tell us which pathway interests you.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Review your enquiry</h3>
              <p>Check your details before sharing.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Email & WhatsApp</h3>
              <p>
                The academy gets an email notification, and you choose whether to send on
                WhatsApp.
              </p>
            </div>
          </li>
        </ol>
        <div className="privacy-card">
          <ShieldCheck size={24} />
          <h3>Your details stay in your hands.</h3>
          <p>
            This website does not save your registration details or create a student
            account.
          </p>
        </div>
      </aside>
      <div>
        <form
          ref={formRef}
          className="registration-form"
          action={web3FormsEndpoint}
          method="POST"
          onSubmit={prepareEnquiry}
        >
          <input type="hidden" name="access_key" value={academy.web3formsKey} />
          <div className="form-heading">
            <h2>Admission enquiry</h2>
            <span>* Required fields</span>
          </div>
          <div className="form-grid">
            {fields.map((field) => (
              <label key={field.name}>
                {field.name}
                {field.required ? ' *' : ' (optional)'}
                {field.name === 'State' ? (
                  <select name={field.name} required defaultValue="">
                    <option value="" disabled>
                      Select your state or UT
                    </option>
                    {indiaStates.map((state) => (
                      <option key={state}>{state}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    maxLength={field.type === 'date' ? undefined : 120}
                    onChange={field.type === 'tel' ? checkMobileNumbers : undefined}
                    pattern={field.type === 'tel' ? '[6-9][0-9]{9}' : undefined}
                    title={
                      field.type === 'tel'
                        ? 'Enter a 10-digit Indian mobile number starting with 6–9.'
                        : undefined
                    }
                    placeholder={
                      field.name === 'District' ? 'Enter your district' : undefined
                    }
                  />
                )}
              </label>
            ))}
            <label>
              Preferred Course *
              <select
                name="Preferred Course"
                required
                value={selectedCourse}
                onChange={(event) => setSelectedCourse(event.target.value)}
              >
                <option value="" disabled>
                  Select a course
                </option>
                {courses.map((course) => (
                  <option key={course.id}>{course.name}</option>
                ))}
              </select>
              {selectedCourse && (
                <span className="age-criteria">
                  <strong>Age guidance:</strong>{' '}
                  {courses.find((course) => course.name === selectedCourse)?.ageCriteria}
                </span>
              )}
            </label>
            <label>
              Gender *
              <select name="Gender" required defaultValue="">
                <option value="" disabled>
                  Select
                </option>
                {['Female', 'Male', 'Other', 'Prefer not to say'].map((gender) => (
                  <option key={gender}>{gender}</option>
                ))}
              </select>
            </label>
            <label>
              Hostel Required *
              <select name="Hostel Required" required defaultValue="">
                <option value="" disabled>
                  Select
                </option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>
            <label className="full-width">
              Message (optional)
              <textarea name="Message" rows={4} maxLength={1500} />
            </label>
          </div>
          <div className="honeypot" aria-hidden="true">
            <label>
              Leave this field unchecked
              <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div id="privacy" className="privacy-notice">
            <p>
              <strong>Before you continue</strong>
            </p>
            <p>
              Submitting sends your enquiry details as an email notification to the
              academy. If you choose Yes to send on WhatsApp, Click to Chat opens WhatsApp
              with your details ready to send.
            </p>
            <label className="checkbox-label">
              <input name="consent" type="checkbox" required />I understand and agree to
              prepare my details for sharing with the academy.
            </label>
          </div>
          <div className="robot-verification">
            <label className="checkbox-label">
              <input
                name="robotCheck"
                type="checkbox"
                checked={notRobotChecked}
                onChange={(event) => setNotRobotChecked(event.target.checked)}
                required
              />
              I am not a robot
            </label>
            <div className="robot-challenge">
              <label htmlFor="robot-answer">
                Human verification: What is {challenge.a} + {challenge.b}? *
              </label>
              <div className="robot-challenge-row">
                <input
                  id="robot-answer"
                  name="robotAnswer"
                  type="text"
                  inputMode="numeric"
                  required
                  value={robotAnswer}
                  onChange={(event) => setRobotAnswer(event.target.value)}
                  placeholder="Enter answer"
                />
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => {
                    setChallenge(createChallenge());
                    setRobotAnswer('');
                  }}
                >
                  <RefreshCw size={15} />
                  New question
                </button>
              </div>
            </div>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button" type="submit" disabled={emailStatus === 'sending'}>
            {emailStatus === 'sending'
              ? 'Sending registration…'
              : isEditing
                ? 'Update & review enquiry'
                : 'Review registration enquiry'}{' '}
            <ArrowUpRight size={18} />
          </button>
        </form>
        {message && (
          <section ref={reviewRef} className="review-panel" aria-live="polite">
            <h2>Review your enquiry</h2>
            {emailStatus !== 'idle' && (
              <div className={`email-status email-status-${emailStatus}`} role="status">
                <Mail size={18} />
                <span>
                  {emailStatus === 'sending'
                    ? `Sending registration notification to ${academy.email}…`
                    : emailNote}
                </span>
              </div>
            )}
            <div className="whatsapp-prompt">
              {link ? (
                <>
                  <h3>Do you want to send your registration on WhatsApp?</h3>
                  {whatsappChoice === 'pending' && (
                    <>
                      <p>
                        If you click Yes, WhatsApp will open with your filled registration
                        details ready to send.
                      </p>
                      <div className="review-actions">
                        <button
                          className="button button-gold"
                          type="button"
                          onClick={sendToWhatsApp}
                        >
                          Yes, send on WhatsApp <ArrowUpRight size={18} />
                        </button>
                        <button
                          className="button button-outline"
                          type="button"
                          onClick={() => setWhatsappChoice('declined')}
                        >
                          No
                        </button>
                      </div>
                    </>
                  )}
                  {whatsappChoice === 'accepted' && (
                    <>
                      <p>Opening WhatsApp with your registration details…</p>
                      <div className="review-actions">
                        <button
                          className="button button-gold"
                          type="button"
                          onClick={sendToWhatsApp}
                        >
                          Open WhatsApp again <ArrowUpRight size={18} />
                        </button>
                      </div>
                    </>
                  )}
                  {whatsappChoice === 'declined' && (
                    <>
                      <p>No problem — your registration was not opened in WhatsApp.</p>
                      <div className="review-actions">
                        <button
                          className="button button-outline"
                          type="button"
                          onClick={sendToWhatsApp}
                        >
                          Send on WhatsApp instead <ArrowUpRight size={18} />
                        </button>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <p className="verification-note">
                  WhatsApp sending is unavailable until the academy confirms its WhatsApp
                  number. You can still copy your enquiry below.
                </p>
              )}
            </div>
            <p className="review-intro">Submitted registration details:</p>
            <pre tabIndex={0}>{message}</pre>
            <div className="review-actions">
              <button
                className="button button-outline"
                type="button"
                onClick={editEnquiry}
              >
                Edit details
              </button>
              <button
                className="button button-outline"
                type="button"
                onClick={copyMessage}
              >
                {copied && <Check size={17} />}
                {!copied && <Copy size={17} />}
                {copied ? 'Copied' : 'Copy enquiry'}
              </button>
            </div>
            <p className="fine-print">
              Your details are not saved by this website. WhatsApp opens only if you click
              Yes.
            </p>
          </section>
        )}
      </div>
    </section>
  );
}
