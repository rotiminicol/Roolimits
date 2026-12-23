import React, { useRef, useState } from 'react';
import {
  applyCmsOverrides,
  clearSavedCmsData,
  loadSavedCmsData,
  saveCmsData,
  snapshotCmsData,
} from '../data/siteData';

const SECTIONS = [
  { id: 'siteSettings', label: 'Site Settings' },
  { id: 'nav', label: 'Navigation' },
  { id: 'pageText', label: 'Page Text & Copy' },
  { id: 'showreel', label: 'Showreel' },
  { id: 'services', label: 'Services Grid' },
  { id: 'featuredProjects', label: 'Featured Projects (Home)' },
  { id: 'culturePhotos', label: 'Culture Photos' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'inquiry', label: 'Inquiry Form Options' },
  { id: 'work', label: 'Work Page' },
  { id: 'about', label: 'About Page' },
  { id: 'playground', label: 'Playground Panels' },
  { id: 'verseflix', label: 'Verseflix Page' },
  { id: 'manUnited', label: 'Man United Film' },
  { id: 'store', label: 'Store' },
  { id: 'blog', label: 'Blog' },
  { id: 'faq', label: 'Contact FAQs' },
];

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

const itemTitle = (item, idx) => {
  if (!isPlainObject(item)) return `Item ${idx + 1}`;
  return item.name || item.title || item.label || item.question || item.id || `Item ${idx + 1}`;
};

function StringListEditor({ value, onChange }) {
  const list = Array.isArray(value) ? value : [];
  return (
    <div className="cms-string-list">
      {list.map((item, idx) => (
        <div key={idx} className="cms-string-row">
          <input
            className="cms-input"
            value={item ?? ''}
            onChange={(e) =>
              onChange(list.map((it, i) => (i === idx ? e.target.value : it)))
            }
          />
          <button
            type="button"
            className="cms-icon-btn"
            aria-label="Remove item"
            onClick={() => onChange(list.filter((_, i) => i !== idx))}
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="cms-add-btn"
        onClick={() => onChange([...list, ''])}
      >
        + Add item
      </button>
    </div>
  );
}

function JsonFallback({ value, onChange }) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState('');
  return (
    <div className="cms-json-block">
      <textarea
        className="cms-textarea cms-json"
        value={text}
        rows={10}
        onChange={(e) => {
          setText(e.target.value);
          setError('');
        }}
        onBlur={() => {
          try {
            onChange(JSON.parse(text));
          } catch {
            setError('Invalid JSON — fix it to apply.');
          }
        }}
      />
      {error && <p className="cms-error">{error}</p>}
    </div>
  );
}

function ArrayEditor({ value, onChange, depth }) {
  const list = Array.isArray(value) ? value : [];

  if (list.length === 0) {
    return (
      <button type="button" className="cms-add-btn" onClick={() => onChange([''])}>
        + Add first item
      </button>
    );
  }

  const allStrings = list.every((i) => typeof i === 'string');
  const allObjects = list.every((i) => isPlainObject(i));
  const allArrays = list.every((i) => Array.isArray(i));

  if (allStrings) {
    return <StringListEditor value={list} onChange={onChange} />;
  }

  if (allArrays) {
    return (
      <div className="cms-group-list">
        {list.map((group, idx) => (
          <div key={idx} className="cms-group-card">
            <div className="cms-item-head">
              <span className="cms-item-title">Group {idx + 1}</span>
              <div className="cms-item-actions">
                <button
                  type="button"
                  className="cms-icon-btn"
                  disabled={idx === 0}
                  onClick={() =>
                    onChange(list.map((g, i) => (i === idx - 1 ? group : i === idx ? list[idx - 1] : g)))
                  }
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="cms-icon-btn"
                  disabled={idx === list.length - 1}
                  onClick={() =>
                    onChange(list.map((g, i) => (i === idx + 1 ? group : i === idx ? list[idx + 1] : g)))
                  }
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="cms-icon-btn"
                  onClick={() => onChange(list.filter((_, i) => i !== idx))}
                >
                  ×
                </button>
              </div>
            </div>
            <ValueEditor
              value={group}
              onChange={(v) => onChange(list.map((g, i) => (i === idx ? v : g)))}
              depth={depth + 1}
            />
          </div>
        ))}
        <button
          type="button"
          className="cms-add-btn"
          onClick={() => onChange([...list, ['']])}
        >
          + Add group
        </button>
      </div>
    );
  }

  if (allObjects) {
    const keys = [...new Set(list.flatMap((i) => Object.keys(i)))];
    return (
      <div className="cms-item-list">
        {list.map((item, idx) => (
          <div key={idx} className="cms-item-card">
            <div className="cms-item-head">
              <span className="cms-item-title">{itemTitle(item, idx)}</span>
              <div className="cms-item-actions">
                <button
                  type="button"
                  className="cms-icon-btn"
                  disabled={idx === 0}
                  onClick={() => {
                    const next = [...list];
                    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                    onChange(next);
                  }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="cms-icon-btn"
                  disabled={idx === list.length - 1}
                  onClick={() => {
                    const next = [...list];
                    [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                    onChange(next);
                  }}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="cms-icon-btn"
                  onClick={() => onChange(list.filter((_, i) => i !== idx))}
                >
                  ×
                </button>
              </div>
            </div>
            <div className="cms-item-fields">
              {keys.map((key) => (
                <label key={key} className="cms-field">
                  <span className="cms-field__label">{key}</span>
                  <ValueEditor
                    value={item[key]}
                    onChange={(v) =>
                      onChange(
                        list.map((it, i) => (i === idx ? { ...it, [key]: v } : it))
                      )
                    }
                    depth={depth + 1}
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          className="cms-add-btn"
          onClick={() => onChange([...list, cloneForNew(list[list.length - 1])])}
        >
          + Add item
        </button>
      </div>
    );
  }

  return <JsonFallback value={value} onChange={onChange} />;
}

const cloneForNew = (item) => {
  if (isPlainObject(item)) {
    const copy = {};
    Object.keys(item).forEach((k) => {
      copy[k] = Array.isArray(item[k]) ? [] : typeof item[k] === 'number' ? 0 : '';
    });
    return copy;
  }
  return '';
};

function ObjectEditor({ value, onChange, depth = 0 }) {
  const obj = isPlainObject(value) ? value : {};
  const keys = Object.keys(obj);

  const setKey = (key, v) => onChange({ ...obj, [key]: v });

  const addKey = () => {
    const key = window.prompt('Field name (camelCase):');
    if (!key || obj[key] !== undefined) return;
    setKey(key, '');
  };

  return (
    <div className={`cms-object-editor ${depth > 0 ? 'cms-object-editor--nested' : ''}`}>
      {keys.map((key) => (
        <label key={key} className="cms-field">
          <span className="cms-field__label">{key}</span>
          <ValueEditor
            value={obj[key]}
            onChange={(v) => setKey(key, v)}
            depth={depth + 1}
          />
        </label>
      ))}
      <button type="button" className="cms-add-btn cms-add-btn--ghost" onClick={addKey}>
        + Add field
      </button>
    </div>
  );
}

function ValueEditor({ value, onChange, depth = 0 }) {
  if (value === null || value === undefined) {
    return (
      <input
        className="cms-input"
        placeholder="(empty)"
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  if (typeof value === 'boolean') {
    return (
      <label className="cms-bool">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span>{value ? 'Yes' : 'No'}</span>
      </label>
    );
  }
  if (typeof value === 'number') {
    return (
      <input
        type="number"
        className="cms-input"
        value={value}
        onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
      />
    );
  }
  if (typeof value === 'string') {
    const isLong = value.length > 60 || value.includes('\n');
    return isLong ? (
      <textarea
        className="cms-textarea"
        rows={Math.min(8, Math.max(2, value.split('\n').length + 1))}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <input
        className="cms-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  if (Array.isArray(value)) {
    return <ArrayEditor value={value} onChange={onChange} depth={depth} />;
  }
  if (isPlainObject(value)) {
    return <ObjectEditor value={value} onChange={onChange} depth={depth} />;
  }
  return <JsonFallback value={value} onChange={onChange} />;
}

const mergeTwoLevels = (base, override) => {
  const out = { ...base };
  Object.keys(override || {}).forEach((k) => {
    out[k] =
      isPlainObject(base[k]) && isPlainObject(override[k])
        ? { ...base[k], ...override[k] }
        : override[k];
  });
  return out;
};

export function AdminPage({ navigate }) {
  const [doc, setDoc] = useState(() => snapshotCmsData());
  const [activeSection, setActiveSection] = useState('siteSettings');
  const [savedFlash, setSavedFlash] = useState(false);
  const [importError, setImportError] = useState('');
  const fileRef = useRef(null);

  const sectionValue = doc[activeSection];

  const handleSave = () => {
    applyCmsOverrides(doc);
    saveCmsData(doc);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const handleReset = () => {
    if (!window.confirm('Reset all CMS content back to the original site defaults?')) return;
    clearSavedCmsData();
    window.location.href = '/admin';
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roolimits-content.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!isPlainObject(parsed)) throw new Error('bad file');
        setDoc(mergeTwoLevels(snapshotCmsData(), parsed));
        setImportError('');
      } catch {
        setImportError('Could not read that file — expected a Roolimits content JSON export.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const hasSaved = loadSavedCmsData() != null;

  return (
    <div className="cms-page">
      <header className="cms-topbar">
        <div className="cms-topbar__brand">
          <strong>Roolimits CMS</strong>
          <span className="cms-topbar__hint">
            {hasSaved ? 'Custom content saved' : 'Using default content'}
          </span>
        </div>
        <div className="cms-topbar__actions">
          <button type="button" className="cms-btn" onClick={() => navigate('/')}>
            View Site
          </button>
          <button type="button" className="cms-btn" onClick={handleExport}>
            Export JSON
          </button>
          <button type="button" className="cms-btn" onClick={() => fileRef.current?.click()}>
            Import JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={handleImport}
          />
          <button type="button" className="cms-btn cms-btn--danger" onClick={handleReset}>
            Reset
          </button>
          <button type="button" className="cms-btn cms-btn--primary" onClick={handleSave}>
            {savedFlash ? 'Saved ✓' : 'Save Changes'}
          </button>
        </div>
      </header>

      {importError && <p className="cms-import-error">{importError}</p>}

      <div className="cms-body">
        <aside className="cms-sidebar">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`cms-nav-btn ${activeSection === s.id ? 'cms-nav-btn--active' : ''}`}
              onClick={() => setActiveSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </aside>

        <main className="cms-main">
          <h2 className="cms-section-title">
            {SECTIONS.find((s) => s.id === activeSection)?.label}
          </h2>
          <p className="cms-section-hint">
            Edits apply across the whole site after saving. Arrays can be reordered with the
            arrows and extended with “+ Add item”.
          </p>
          {sectionValue !== undefined ? (
            <ValueEditor
              value={sectionValue}
              onChange={(v) => setDoc((d) => ({ ...d, [activeSection]: v }))}
            />
          ) : (
            <p className="cms-section-hint">Nothing editable in this section.</p>
          )}
        </main>
      </div>
    </div>
  );
}
