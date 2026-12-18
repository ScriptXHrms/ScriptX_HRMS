import { BankStatement, ClientPayment, FinanceAccount, Income } from '../models/index.js';
import { dayKey } from './dates.js';

/** Marks the Income entry that mirrors a client payment's advance. */
export const CLIENT_ADVANCE = 'client-advance';

// Client payment -> Income syncs run one at a time; overlapping page loads
// would otherwise each see an entry as missing and create it twice.
let queue = Promise.resolve();
const serial = (task) => {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
};

/** Keeps the bank statement line for an income or expense entry in step with it. */
export async function syncLedgerToBankStatement(doc, isIncome) {
  try {
    if (!doc || !doc.account) return;
    const date = doc.date || (doc.month ? `${doc.month}-01` : dayKey());
    await BankStatement.findOneAndUpdate(
      { sourceRef: doc._id },
      {
        date,
        account: doc.account,
        amount: Number(doc.amount) || 0,
        type: isIncome ? 'Credit' : 'Debit',
        accountType: isIncome ? 'Income' : 'Expense',
        narration: doc.narration || doc.description || doc.source || (isIncome ? 'Income' : 'Expense'),
        ledger: doc.source || (isIncome ? 'Income' : 'Expense'),
        notes: doc.notes || doc.description || '',
        sourceRef: doc._id,
        sourceModel: isIncome ? 'Income' : 'Expense',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  } catch (err) {
    console.error(`Error syncing ${isIncome ? 'Income' : 'Expense'} to BankStatement:`, err);
  }
}

export async function removeLedgerFromBankStatement(doc) {
  try {
    if (doc?._id) await BankStatement.deleteMany({ sourceRef: doc._id });
  } catch (err) {
    console.error('Error removing synced BankStatement:', err);
  }
}

/** Pending / Partial / Completed from the budget against advance plus installments. */
export function clientPaymentStatus(cp) {
  const budget = Number(cp.budget) || Number(cp.amount) || 0;
  const received = (Number(cp.advance) || 0) + (cp.payments || []).reduce((s, p) => s + (Number(p.amount) || 0), 0);
  return budget > 0 && received >= budget ? 'Completed' : received > 0 ? 'Partial' : 'Pending';
}

async function defaultAccountId() {
  const account = await FinanceAccount.findOne({ status: 'Active' }).sort({ createdAt: 1 }).select('_id').lean();
  return account?._id ?? null;
}

async function removeAdvanceIncome(income) {
  if (!income) return;
  await removeLedgerFromBankStatement(income);
  await income.deleteOne();
}

/**
 * Creates, updates or removes the Income entry for a client payment's advance,
 * so money received on the Client Payments page shows up in the Income list
 * (and the bank statement) without being entered twice.
 */
async function syncAdvance(cpOrId) {
  try {
    const cpId = cpOrId?._id ?? cpOrId;
    const cp = await ClientPayment.findById(cpId)
      .populate('client', 'client_name company_name')
      .populate('project', 'name');
    const existing = await Income.findOne({ clientPaymentRef: cpId, entryType: CLIENT_ADVANCE });

    const advance = Number(cp?.advance) || 0;
    if (!cp || advance <= 0) {
      await removeAdvanceIncome(existing);
      return;
    }

    const account = cp.account || existing?.account || (await defaultAccountId());
    if (!account) {
      console.warn(`Client payment ${cp._id}: no finance account exists, so its advance was not added to Income.`);
      return;
    }

    const clientName = cp.client?.company_name || cp.client?.client_name || 'Client';
    const projectName = cp.project?.name || '';
    const date = existing?.date || dayKey(cp.createdAt || new Date());
    const fields = {
      date,
      month: date.slice(0, 7),
      account,
      amount: advance,
      source: clientName,
      narration: `Client Payment Advance - ${clientName}${projectName ? ` (${projectName})` : ''}`,
      description: 'Advance received (from Client Payments)',
      clientPaymentRef: cp._id,
      entryType: CLIENT_ADVANCE,
    };

    // Atomic upsert, backed by a unique index on (clientPaymentRef, entryType).
    const income = await Income.findOneAndUpdate(
      { clientPaymentRef: cp._id, entryType: CLIENT_ADVANCE },
      { $set: fields, $setOnInsert: { paymentMode: '', notes: '' } },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
    );
    await syncLedgerToBankStatement(income, true);
  } catch (err) {
    console.error('Error syncing client payment advance to Income:', err);
  }
}

export const syncClientAdvanceIncome = (cpOrId) => serial(() => syncAdvance(cpOrId));

/** Removes the advance Income entry of a deleted client payment. */
export const removeClientAdvanceIncome = (cpId) => serial(() => removeAdvance(cpId));

async function removeAdvance(cpId) {
  try {
    const existing = await Income.findOne({ clientPaymentRef: cpId, entryType: CLIENT_ADVANCE });
    await removeAdvanceIncome(existing);
  } catch (err) {
    console.error('Error removing client payment advance Income:', err);
  }
}

/**
 * Adds an Income entry for every installment in cp.payments that has none yet
 * (installments recorded through the Income list already have one).
 */
async function syncMissingInstallmentIncomes(cpId) {
  const cp = await ClientPayment.findById(cpId)
    .populate('client', 'client_name company_name')
    .populate('project', 'name')
    .lean();
  const installments = (cp?.payments || []).filter((p) => p.date && Number(p.amount) > 0);
  if (!installments.length) return;

  const linked = await Income.find(
    { clientPaymentRef: cp._id, entryType: { $ne: CLIENT_ADVANCE } },
    { date: 1, amount: 1 },
  ).lean();
  const unmatched = [...linked];

  let account = cp.account;
  const clientName = cp.client?.company_name || cp.client?.client_name || 'Client';
  const projectName = cp.project?.name || '';

  for (const p of installments) {
    const amount = Number(p.amount);
    const idx = unmatched.findIndex((i) => i.date === p.date && Math.abs(Number(i.amount) - amount) < 0.01);
    if (idx >= 0) {
      unmatched.splice(idx, 1);
      continue;
    }
    account = account || (await defaultAccountId());
    if (!account) {
      console.warn(`Client payment ${cp._id}: no finance account exists, so its installments were not added to Income.`);
      return;
    }
    const income = await Income.create({
      date: p.date,
      month: p.date.slice(0, 7),
      account,
      amount,
      source: clientName,
      paymentMode: '',
      narration: `Client Payment - ${clientName}${projectName ? ` (${projectName})` : ''}`,
      description: 'Installment received (from Client Payments)',
      notes: p.reference_no || '',
      clientPaymentRef: cp._id,
      installmentDate: p.date,
    });
    await syncLedgerToBankStatement(income, true);
  }
}

/** Puts everything received on a client payment (advance and installments) into Income. */
export const syncClientPaymentIncome = (cpId) =>
  serial(async () => {
    await syncAdvance(cpId);
    try {
      await syncMissingInstallmentIncomes(cpId);
    } catch (err) {
      console.error('Error syncing client payment installments to Income:', err);
    }
  });

/** Backfills Income entries for client payments saved before this sync existed. */
export const syncMissingClientAdvances = () => serial(backfill);

async function backfill() {
  try {
    const [received, synced, linked] = await Promise.all([
      ClientPayment.find(
        { $or: [{ advance: { $gt: 0 } }, { 'payments.0': { $exists: true } }] },
        { _id: 1, advance: 1, payments: 1 },
      ).lean(),
      Income.find({ entryType: CLIENT_ADVANCE }, { clientPaymentRef: 1 }).lean(),
      Income.aggregate([
        { $match: { clientPaymentRef: { $ne: null }, entryType: { $ne: CLIENT_ADVANCE } } },
        { $group: { _id: '$clientPaymentRef', count: { $sum: 1 } } },
      ]),
    ]);
    const advanceSynced = new Set(synced.map((i) => String(i.clientPaymentRef)));
    const linkedCount = new Map(linked.map((l) => [String(l._id), l.count]));
    for (const cp of received) {
      const id = String(cp._id);
      const advanceMissing = (Number(cp.advance) || 0) > 0 && !advanceSynced.has(id);
      const installments = (cp.payments || []).filter((p) => p.date && Number(p.amount) > 0).length;
      const installmentsMissing = installments > (linkedCount.get(id) || 0);
      if (advanceMissing) await syncAdvance(cp._id);
      if (installmentsMissing) await syncMissingInstallmentIncomes(cp._id);
    }
  } catch (err) {
    console.error('Error backfilling client payment Income:', err);
  }
}
