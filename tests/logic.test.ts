import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areSameMobileNumbers,
  admissionsYear,
  buildWeb3FormsPayload,
  isHumanChallengeAnswerValid,
  noticeStatus,
  validateNotices,
  whatsappMessage,
  whatsappUrl,
  type Notice,
} from '../src/lib/logic';

const notice: Notice = {
  id: 'test-only',
  title: 'Synthetic test record, not a published recruitment notice',
  organization: 'Test authority',
  category: 'NDA',
  publishedAt: '2026-12-01',
  opensAt: '2026-12-10',
  closesAt: '2026-12-31',
  eligibility: 'Test only',
  notificationUrl: 'https://upsc.gov.in/',
  verifiedAt: '2026-12-30',
};

test('admissions year changes exactly at midnight in India', () => {
  assert.equal(admissionsYear(new Date('2026-12-31T18:29:59Z')), '2026–27');
  assert.equal(admissionsYear(new Date('2026-12-31T18:30:00Z')), '2027–28');
});

test('closing date remains active through its last day in India', () => {
  assert.equal(noticeStatus(notice, new Date('2026-12-31T18:29:59Z')), 'Active');
  assert.equal(noticeStatus(notice, new Date('2026-12-31T18:30:00Z')), 'Expired');
});

test('stale or future verifications cannot display as active', () => {
  assert.equal(
    noticeStatus({ ...notice, verifiedAt: '2026-12-01' }, new Date('2026-12-30T12:00Z')),
    'Needs verification',
  );
  assert.equal(
    noticeStatus({ ...notice, verifiedAt: '2027-01-01' }, new Date('2026-12-30T12:00Z')),
    'Needs verification',
  );
});

test('rejects malformed, missing, duplicated and unofficial records', () => {
  assert.deepEqual(validateNotices([]), []);
  assert.equal(validateNotices([notice]).length, 1);
  assert.throws(() => validateNotices({}));
  assert.throws(() => validateNotices([{}]));
  assert.throws(() => validateNotices([notice, notice]));
  assert.throws(() => validateNotices([{ ...notice, closesAt: '2026-02-30' }]));
  assert.throws(() =>
    validateNotices([
      { ...notice, notificationUrl: 'https://upsc.gov.in.fake.example/' },
    ]),
  );
});

test('WhatsApp message preserves punctuation and non-English text', () => {
  const message = whatsappMessage({
    Name: 'Test & sample',
    Message: 'తెలుగు + हिंदी?',
    Empty: ' ',
  });
  const link = whatsappUrl('919999999999', message);
  assert.equal(new URL(link).searchParams.get('text'), message);
  assert.ok(whatsappUrl('8977716831', message).startsWith('https://wa.me/918977716831?'));
  assert.ok(message.includes('తెలుగు + हिंदी?'));
  assert.ok(!message.includes('Empty'));
  assert.throws(() => whatsappUrl('', message));
});

test('detects matching student and father mobile numbers', () => {
  assert.equal(areSameMobileNumbers('9876543210', '9876543210'), true);
  assert.equal(areSameMobileNumbers('9876543210', '987-654-3210'), true);
  assert.equal(areSameMobileNumbers('9876543210', '9876543211'), false);
  assert.equal(areSameMobileNumbers('9876543210', ''), false);
});

test('builds Web3Forms payload and validates human verification answer', () => {
  assert.throws(() => buildWeb3FormsPayload(' ', { 'Full Name': 'Cadet' }));
  const payload = buildWeb3FormsPayload('test-key', {
    'Full Name': '  Cadet Test  ',
    'Email ID': 'cadet@example.com',
    Message: '  ',
  });
  assert.equal(payload.access_key, 'test-key');
  assert.equal(payload.from_name, 'Cadet Test');
  assert.equal(payload.name, 'Cadet Test');
  assert.equal(payload.email, 'cadet@example.com');
  assert.equal(payload.replyto, 'cadet@example.com');
  assert.ok(payload.message.includes('Full Name: Cadet Test'));
  assert.equal('Message' in payload, false);

  assert.equal(isHumanChallengeAnswerValid(9, ' 9 '), true);
  assert.equal(isHumanChallengeAnswerValid(9, '8'), false);
  assert.equal(isHumanChallengeAnswerValid(9, '9a'), false);
  assert.equal(isHumanChallengeAnswerValid(9, ''), false);
});
