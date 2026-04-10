'use client';

import { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';

// ─── Types ────────────────────────────────────────────────────────────────────

interface FileEntry {
  source: string;
  renamed: string;
  targetDir: string;
}

interface JobData {
  reference: string | number;
  webName: string;
  exploName: string;
  label: string;
  executionType: string;
  relanceMode: string;
  regulation: string;
  usagePaie: string;
  optionsEdition: string;
  preSelectionType: string;
  populationQuery: string;
  comments: string;
  files: FileEntry[];
  codeProcess: string;
  codeTravail: string;
}

interface SheetData {
  sheetName: string;
  jobs: JobData[];
}

// ─── Parsers ──────────────────────────────────────────────────────────────────

function c(row: any[], idx: number): string {
  return row[idx] != null ? String(row[idx]).trim() : '';
}

function emptyJob(): JobData {
  return {
    reference: '', webName: '', exploName: '', label: '',
    executionType: '', relanceMode: '', regulation: '', usagePaie: '',
    optionsEdition: '', preSelectionType: '', populationQuery: '',
    comments: '', files: [], codeProcess: '', codeTravail: '',
  };
}

function parseNJ6(rows: any[][]): JobData[] {
  const jobs: JobData[] = [];
  let cur: JobData | null = null;
  const flush = () => { if (cur) { jobs.push(cur); cur = null; } };

  for (const row of rows) {
    const c1 = c(row, 1), c3 = c(row, 3), c4 = c(row, 4);
    const c6 = c(row, 6), c10 = c(row, 10), c14 = c(row, 14);

    if (c1 === 'Référence du job') {
      flush(); cur = emptyJob(); cur.reference = row[4] ?? ''; continue;
    }
    if (!cur) continue;

    if (c3 === 'Nom de la demande web :') cur.webName = c4;
    else if (c3 === 'Libellé du job à mettre dans $U :') cur.label = c4;
    else if (c3 === "Type d'exécution :") cur.executionType = c4;
    else if (c3 === 'Mode relance :') cur.relanceMode = c4;
    else if (c3 === 'FRR' && c4) { cur.regulation = c3; cur.usagePaie = c4; cur.optionsEdition = c6; }
    else if (c3 === 'Identification de la demande') {
      if (c14) cur.comments = c14;
      if (c10 && c10 !== 'Type de pré-sélection') cur.preSelectionType = c10;
    }
    if (c10.toLowerCase().startsWith('select distinct')) cur.populationQuery = c10;
    if (c3.startsWith('/archive') || (c3.startsWith('/') && !c3.includes(':')))
      cur.files.push({ source: c3, renamed: c4, targetDir: c(row, 7) });
  }
  flush();
  return jobs;
}

function parseGeneric(rows: any[][]): JobData[] {
  const jobs: JobData[] = [];
  let cur: JobData | null = null;
  const flush = () => { if (cur) { jobs.push(cur); cur = null; } };

  for (const row of rows) {
    const c1 = c(row, 1), c3 = c(row, 3), c4 = c(row, 4), c6 = c(row, 6);

    if (c1 === 'Référence du job') {
      flush(); cur = emptyJob(); cur.reference = row[4] ?? ''; continue;
    }
    if (!cur) continue;

    if (c3 === 'Nom de la demande web :') cur.webName = c4;
    else if (c3 === "Nom de l'exploration: ") cur.exploName = c4;
    else if (c3 === 'Libellé du job à mettre dans $U :' || c3 === 'Libellé du job à mettre dans $U:') cur.label = c4;
    else if (c3 === "Type d'exécution :") cur.executionType = c4;
    else if (c3 === 'Mode relance :') cur.relanceMode = c4;
    else if (c3 === 'Réglementation :') cur.regulation = c4;
    else if (c3 === 'Usage de paie :') cur.usagePaie = c4;
    else if (c3 === "Option d'édition : ") cur.optionsEdition = c4;
    else if (c3 === 'Code Processus :') cur.codeProcess = c4;
    else if (c3 === 'Code Travail:' || c3 === 'Code Travail : ') cur.codeTravail = c4;
    else if (c3 === 'FRR') { cur.regulation = c3; cur.usagePaie = c4; cur.optionsEdition = c6; }
    else if (c3 === 'Aucune' && !cur.preSelectionType) cur.preSelectionType = 'Aucune';
    else if (c(row, 8) === 'Aucune' && !cur.preSelectionType) cur.preSelectionType = 'Aucune';

    const c10v = c(row, 10);
    if (c10v.toLowerCase().startsWith('select distinct') && !cur.populationQuery) cur.populationQuery = c10v;
    if (c3.startsWith('/') && !c3.includes(':') && c3.length > 3)
      cur.files.push({ source: c3, renamed: c4, targetDir: c(row, 7) || c(row, 11) });
    const c8v = c(row, 8);
    if (c8v.startsWith('/') && !c8v.includes(':') && c8v.length > 3)
      cur.files.push({ source: c8v, renamed: c(row, 9), targetDir: c(row, 11) });
  }
  flush();
  return jobs;
}

function parseWorkbook(wb: XLSX.WorkBook): SheetData[] {
  const SKIP = new Set(['Accueil', 'Consignes', "Mode d'emploi", 'Historique des modifications',
    'Plan de production exemple', 'Plan de production']);
  return wb.SheetNames
    .filter(n => !SKIP.has(n))
    .map(sheetName => {
      const rows: any[][] = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, blankrows: true });
      return { sheetName, jobs: sheetName === 'NJ6 Bulletin de paie' ? parseNJ6(rows) : parseGeneric(rows) };
    })
    .filter(s => s.jobs.length > 0);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function emptyFileEntry(): FileEntry { return { source: '', renamed: '', targetDir: '' }; }

// ─── Base styles ──────────────────────────────────────────────────────────────

const INP = 'w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white transition placeholder:text-slate-300';
const LBL = 'block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1';
const BTN_DANGER = 'px-2 py-1 text-xs font-semibold text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors';

// ─── Small UI pieces ──────────────────────────────────────────────────────────

function Badge({ children, variant = 'blue' }: { children: React.ReactNode; variant?: string }) {
  const s: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
    gray: 'bg-slate-100 text-slate-500 ring-1 ring-slate-200',
    amber: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${s[variant] ?? s.gray}`}>
      {children}
    </span>
  );
}

function FieldRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{label}</dt>
      <dd className="text-sm text-slate-800">{value}</dd>
    </div>
  );
}

function SqlBlock({ sql }: { sql: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
      >
        <span className={`transition-transform duration-150 ${open ? 'rotate-90' : ''}`}>▶</span>
        Requête SQL population
      </button>
      {open && (
        <pre className="mt-2 p-4 rounded-xl bg-slate-900 text-green-400 text-xs font-mono whitespace-pre-wrap overflow-x-auto border border-slate-700 leading-relaxed">
          {sql.trim()}
        </pre>
      )}
    </div>
  );
}

function CommentsBlock({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-800 transition-colors"
      >
        <span className={`transition-transform duration-150 ${open ? 'rotate-90' : ''}`}>▶</span>
        Commentaires / Consignes
      </button>
      {open && (
        <div className="mt-2 p-4 rounded-xl bg-amber-50 border border-amber-100 text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
          {text}
        </div>
      )}
    </div>
  );
}

// ─── SFTP Files — editable (inside modal) ────────────────────────────────────

function SftpFilesEditor({ files, onChange }: { files: FileEntry[]; onChange: (f: FileEntry[]) => void }) {
  const update = (i: number, key: keyof FileEntry, val: string) =>
    onChange(files.map((f, idx) => idx === i ? { ...f, [key]: val } : f));
  const add = () => onChange([...files, emptyFileEntry()]);
  const remove = (i: number) => onChange(files.filter((_, idx) => idx !== i));

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className={LBL}>Fichiers SFTP</p>
        <button
          onClick={add}
          className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 px-2 py-0.5 rounded border border-indigo-200 hover:bg-indigo-50 transition-colors"
        >
          + Ajouter fichier
        </button>
      </div>
      {files.length === 0 && (
        <p className="text-xs text-slate-300 italic py-2">Aucun fichier. Cliquez sur « + Ajouter fichier ».</p>
      )}
      <div className="space-y-3">
        {files.map((f, i) => (
          <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Fichier {i + 1}</span>
              <button onClick={() => remove(i)} className={BTN_DANGER}>✕</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 w-8 shrink-0 text-right">src</span>
              <input className={`${INP} font-mono text-xs`} value={f.source}
                onChange={e => update(i, 'source', e.target.value)} placeholder="/archive/nj6/d2c8/xxxxx" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 w-8 shrink-0 text-right">→</span>
              <input className={`${INP} font-mono text-xs`} value={f.renamed}
                onChange={e => update(i, 'renamed', e.target.value)} placeholder="ndmat_DBG_bul_C201_AAAAMMJJ_HHMMSS.pdf" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 w-8 shrink-0 text-right">sftp</span>
              <input className={`${INP} font-mono text-xs`} value={f.targetDir}
                onChange={e => update(i, 'targetDir', e.target.value)} placeholder="OUT/Interfaces/PEOPLEDOC" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SFTP Files — read-only (job card) ───────────────────────────────────────

function SftpFilesView({ files }: { files: FileEntry[] }) {
  if (files.length === 0) return null;
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Fichiers SFTP</p>
      <div className="space-y-2">
        {files.map((f, i) => (
          <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 overflow-hidden">
            <div className="px-3 py-1.5 border-b border-slate-100 bg-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Fichier {i + 1}</span>
            </div>
            <div className="px-3 py-2 space-y-1 font-mono text-xs text-slate-600 leading-relaxed">
              <div className="flex items-start gap-3">
                <span className="text-slate-400 shrink-0 w-7 text-right font-bold">src</span>
                <span className="break-all">{f.source || <span className="text-slate-300 italic not-italic">—</span>}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-slate-400 shrink-0 w-7 text-right font-bold">→</span>
                <span className="break-all">{f.renamed || <span className="text-slate-300 italic not-italic">—</span>}</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-slate-400 shrink-0 w-7 text-right font-bold">sftp</span>
                <span className="break-all">{f.targetDir || <span className="text-slate-300 italic not-italic">—</span>}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Edit Job Modal ───────────────────────────────────────────────────────────

function EditJobModal({ job, onSave, onClose }: {
  job: JobData;
  onSave: (j: JobData) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<JobData>(JSON.parse(JSON.stringify(job)));
  const set = (k: keyof JobData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <h3 className="font-bold text-slate-900">Modifier — Job #{form.reference}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-xl leading-none">&times;</button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 space-y-5 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={LBL}>Demande web</label><input className={INP} value={form.webName} onChange={set('webName')} /></div>
            <div><label className={LBL}>Libellé job</label><input className={INP} value={form.label} onChange={set('label')} /></div>
            <div><label className={LBL}>Type d'exécution</label><input className={INP} value={form.executionType} onChange={set('executionType')} /></div>
            <div><label className={LBL}>Mode relance</label><input className={INP} value={form.relanceMode} onChange={set('relanceMode')} /></div>
            <div><label className={LBL}>Réglementation</label><input className={INP} value={form.regulation} onChange={set('regulation')} /></div>
            <div><label className={LBL}>Usage paie</label><input className={INP} value={form.usagePaie} onChange={set('usagePaie')} /></div>
            <div className="sm:col-span-2"><label className={LBL}>Options d'édition</label><input className={INP} value={form.optionsEdition} onChange={set('optionsEdition')} /></div>
            <div className="sm:col-span-2"><label className={LBL}>Type pré-sélection</label><input className={INP} value={form.preSelectionType} onChange={set('preSelectionType')} /></div>
          </div>
          <SftpFilesEditor files={form.files} onChange={files => setForm(f => ({ ...f, files }))} />
          <div>
            <label className={LBL}>Requête SQL</label>
            <textarea className={`${INP} font-mono text-xs`} rows={8} value={form.populationQuery} onChange={set('populationQuery')} />
          </div>
          <div>
            <label className={LBL}>Commentaires</label>
            <textarea className={INP} rows={4} value={form.comments} onChange={set('comments')} />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex gap-3 shrink-0">
          <button
            onClick={() => { onSave(form); onClose(); }}
            className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-colors"
          >
            Enregistrer
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Job Card ─────────────────────────────────────────────────────────────────

function JobCard({ job, onEdit, onPushSql, onCreerProc }: {
  job: JobData;
  onEdit: () => void;
  onPushSql: () => void;
  onCreerProc: () => void;
}) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Card header */}
      <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-50">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Job #{job.reference}</span>
            {job.executionType && <Badge variant="blue">{job.executionType}</Badge>}
            {job.relanceMode && <Badge variant={job.relanceMode === 'Désactivé' ? 'gray' : 'amber'}>{job.relanceMode}</Badge>}
          </div>
          <p className="font-bold text-slate-900 text-sm leading-snug">
            {job.label || job.webName || job.exploName || `Job #${job.reference}`}
          </p>
          {job.webName && (job.label || job.exploName) && (
            <p className="text-xs text-slate-400 font-mono mt-0.5">{job.webName}</p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
          {/* Push SQL */}
          <button
            onClick={onPushSql}
            title="Push SQL"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-sky-700 border border-sky-200 bg-sky-50 hover:bg-sky-100 transition-colors"
          >
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 1v10M4 7l4 4 4-4" />
              <path d="M2 13h12" />
            </svg>
            Push SQL
          </button>

          {/* Créer Proc */}
          <button
            onClick={onCreerProc}
            title="Créer Proc"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-colors"
          >
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="8" r="6" />
              <path d="M8 5v6M5 8h6" />
            </svg>
            Créer proc
          </button>

          {/* Modifier */}
          <button
            onClick={onEdit}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-indigo-700 border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 transition-colors"
          >
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 2l3 3-9 9H2v-3L11 2z" />
            </svg>
            Modifier
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="px-5 py-4 space-y-4">
        <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
          <FieldRow label="Réglementation" value={job.regulation} />
          <FieldRow label="Usage paie" value={job.usagePaie} />
          <FieldRow label="Options édition" value={job.optionsEdition} />
          <FieldRow label="Pré-sélection" value={job.preSelectionType} />
          <FieldRow label="Code processus" value={job.codeProcess} />
          <FieldRow label="Code travail" value={job.codeTravail} />
          <FieldRow label="Exploration" value={job.exploName} />
        </dl>
        <SftpFilesView files={job.files} />
        {job.populationQuery && <SqlBlock sql={job.populationQuery} />}
        {job.comments && <CommentsBlock text={job.comments} />}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function NavettePage() {
  const [sheets, setSheets] = useState<SheetData[]>([]);
  const [activeSheet, setActiveSheet] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const [editingJob, setEditingJob] = useState<{ si: number; ji: number } | null>(null);

  const processFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const wb = XLSX.read(e.target?.result, { type: 'array' });
        const parsed = parseWorkbook(wb);
        if (parsed.length === 0) { setError('Aucun job trouvé. Vérifiez le format du fichier.'); return; }
        setSheets(parsed);
        setActiveSheet(parsed[0].sheetName);
        setError(null);
      } catch (err) { setError((err as Error).message); }
    };
    reader.readAsArrayBuffer(file);
  }, []);

  const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (f) processFile(f);
  };

  const handleSaveJob = (updated: JobData) => {
    if (!editingJob) return;
    setSheets(prev => prev.map((s, si) =>
      si !== editingJob.si ? s : { ...s, jobs: s.jobs.map((j, ji) => ji !== editingJob.ji ? j : updated) }
    ));
  };

  const currentSheet = sheets.find(s => s.sheetName === activeSheet);
  const editJob = editingJob ? sheets[editingJob.si]?.jobs[editingJob.ji] : null;

  // Placeholder handlers — to be wired up later
  const handlePushSql = (job: JobData) => { console.log('Push SQL', job); };
  const handleCreerProc = (job: JobData) => { console.log('Créer proc', job); };
  const handleCreerSession = () => { console.log('Créer session', currentSheet?.sheetName); };

  // ── Upload screen ──
  if (sheets.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6">
        <div
          onDragOver={e => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files?.[0]; if (f) processFile(f); }}
          className={`w-full max-w-md rounded-3xl border-2 border-dashed p-14 text-center transition-all duration-200
            ${drag ? 'border-indigo-400 bg-indigo-50 scale-105' : 'border-slate-200 bg-white hover:border-slate-300'}`}
        >
          <div className="text-5xl mb-4">📊</div>
          <h1 className="text-xl font-bold text-slate-900 mb-1">Fiche Navette d'Automatisation</h1>
          <p className="text-sm text-slate-400 mb-7">Importez votre fichier Excel pour visualiser et éditer les jobs</p>
          <label className="cursor-pointer inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl shadow-md transition-colors">
            Choisir un fichier .xlsx
            <input type="file" accept=".xlsx" className="hidden" onChange={onFileInput} />
          </label>
          {error && <p className="mt-5 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    );
  }

  const totalJobs = sheets.reduce((n, s) => n + s.jobs.length, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-bold text-slate-900 text-sm leading-tight">
              Fiche Navette d'Automatisation · NJ6 / C2 / C3 / Nexus
            </h1>
            <p className="text-xs text-slate-400">{sheets.length} onglets · {totalJobs} jobs détectés</p>
          </div>
          <label className="cursor-pointer px-4 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors">
            Changer de fichier
            <input type="file" accept=".xlsx" className="hidden" onChange={onFileInput} />
          </label>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-52 shrink-0">
          <div className="sticky top-20 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-50">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Onglets</p>
            </div>
            <nav className="py-2 max-h-[calc(100vh-130px)] overflow-y-auto">
              {sheets.map(sheet => (
                <button
                  key={sheet.sheetName}
                  onClick={() => setActiveSheet(sheet.sheetName)}
                  className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-2 transition-colors
                    ${activeSheet === sheet.sheetName ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <span className="truncate text-xs font-medium">{sheet.sheetName}</span>
                  <span className={`text-[10px] font-bold shrink-0 px-1.5 py-0.5 rounded-full
                    ${activeSheet === sheet.sheetName ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                    {sheet.jobs.length}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 space-y-4">
          {/* Mobile sheet selector */}
          <select
            className="lg:hidden w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={activeSheet}
            onChange={e => setActiveSheet(e.target.value)}
          >
            {sheets.map(s => (
              <option key={s.sheetName} value={s.sheetName}>
                {s.sheetName} ({s.jobs.length} job{s.jobs.length > 1 ? 's' : ''})
              </option>
            ))}
          </select>

          {currentSheet && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">{currentSheet.sheetName}</h2>
                  <p className="text-xs text-slate-400">
                    {currentSheet.jobs.length} job{currentSheet.jobs.length > 1 ? 's' : ''} dans cet onglet
                  </p>
                </div>
                <button
                  onClick={() => handleCreerSession()}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-violet-700 border border-violet-200 bg-violet-50 hover:bg-violet-100 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="12" height="10" rx="2" />
                    <path d="M2 7h12" />
                    <path d="M6 3v4" />
                    <path d="M10 3v4" />
                  </svg>
                  Créer session
                </button>
              </div>

              <div className="space-y-4">
                {currentSheet.jobs.map((job, ji) => {
                  const si = sheets.findIndex(s => s.sheetName === activeSheet);
                  return (
                    <JobCard
                      key={ji}
                      job={job}
                      onEdit={() => setEditingJob({ si, ji })}
                      onPushSql={() => handlePushSql(job)}
                      onCreerProc={() => handleCreerProc(job)}
                    />
                  );
                })}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Edit modal */}
      {editingJob && editJob && (
        <EditJobModal job={editJob} onSave={handleSaveJob} onClose={() => setEditingJob(null)} />
      )}
    </div>
  );
}