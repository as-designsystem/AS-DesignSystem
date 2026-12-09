import { useState } from 'react';
import {
  Dropdown,
  DropdownTrigger,
  DropdownField,
  DropdownContent,
  DropdownSearch,
  DropdownList,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  Tab,
  Button,
  Chip,
} from '@as-designsystem/core';
import '@as-designsystem/core/Dropdown.css';
import '@as-designsystem/core/Checkbox.css';
import '@as-designsystem/core/Select.css';
import '@as-designsystem/core/Icon.css';
import '@as-designsystem/core/Tab.css';
import '@as-designsystem/core/Button.css';
import '@as-designsystem/core/Chip.css';
import CodeModal from '../components/CodeModal';
import InstallCommand from '../components/InstallCommand';

const DOMAINS = [
  { name: 'Crew Planning', manager: 'Claire Dubois' },
  { name: 'Flight Operations', manager: 'Julien Marchand' },
  { name: 'Passenger Traffic', manager: 'Amina Diallo' },
  { name: 'Fuel & Emissions', manager: 'Liam O’Connor' },
  { name: 'Maintenance', manager: 'Hanna Vogel' },
];

const MOVEMENTS = [
  { name: 'take-off', count: 1566285 },
  { name: 'landing', count: 1558034 },
  { name: 'go-around', count: 4210 },
];

const headingStyle = {
  marginTop: '32px',
  marginBottom: '16px',
  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
};

const selectCode = `import {
  Dropdown, DropdownTrigger, DropdownContent, DropdownSearch, DropdownList, DropdownItem,
} from '@/design-system/components/Dropdown';

const [open, setOpen] = useState(false);
const [query, setQuery] = useState('');
const visible = domains.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));

<Dropdown open={open} onOpenChange={setOpen}>
  <DropdownField
    label="Domain"
    placeholder="Select a domain"
    value={value}
    trailing={domains.find((d) => d.name === value)?.manager}
    size="S"
    variant="Outlined"
  />
  <DropdownContent size="S">
    <DropdownSearch value={query} onChange={setQuery} placeholder="Search a domain" />
    <DropdownList ariaLabel="Domain">
      {visible.map((d) => (
        <DropdownItem
          key={d.name}
          trailing={d.manager}
          selected={d.name === value}
          onSelect={() => { setValue(d.name); setOpen(false); }}
        >
          {d.name}
        </DropdownItem>
      ))}
    </DropdownList>
  </DropdownContent>
</Dropdown>`;

const filterCode = `<Dropdown>
  <DropdownTrigger>
    <Chip label="Movement type" type="Selectable" size="S" />
  </DropdownTrigger>
  <DropdownContent size="XS" width={300}>
    <DropdownLabel action={<Button label="Clear" size="XS" variant="Ghost" onClick={clear} />}>
      Movement type
    </DropdownLabel>
    <DropdownSearch value={query} onChange={setQuery} />
    <DropdownList ariaLabel="Movement type" multiselectable>
      {visible.map((m) => (
        <DropdownItem
          key={m.name}
          checked={picked.includes(m.name)}
          onSelect={() => toggle(m.name)}
          trailing={<>{m.count.toLocaleString('en-US')}<Bar share={m.count / max} /></>}
        >
          {m.name}
        </DropdownItem>
      ))}
    </DropdownList>
  </DropdownContent>
</Dropdown>`;

const menuCode = `<Dropdown>
  <DropdownTrigger>
    <Button label="Save" rightIcon="keyboard_arrow_down" size="S" variant="Default" />
  </DropdownTrigger>
  <DropdownContent size="S">
    <DropdownList role="menu">
      <DropdownItem icon="edit" description="Only you can see it">Save as draft</DropdownItem>
      <DropdownItem icon="check_circle" description="Readers see this version">Publish</DropdownItem>
      <DropdownSeparator />
      <DropdownItem icon="delete">Discard changes</DropdownItem>
    </DropdownList>
  </DropdownContent>
</Dropdown>`;

function Bar({ share }: { share: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: 40,
        height: 8,
        background: 'var(--background-tertiary, #eff1f4)',
      }}
    >
      <span
        style={{
          display: 'block',
          width: `${Math.round(share * 100)}%`,
          height: '100%',
          background: 'var(--primary-default, #063b9e)',
        }}
      />
    </span>
  );
}

export default function DropdownPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'examples' | 'props'>('examples');

  const [domainOpen, setDomainOpen] = useState(false);
  const [domain, setDomain] = useState<string | null>(null);
  const [domainQuery, setDomainQuery] = useState('');
  const visibleDomains = DOMAINS.filter((d) => d.name.toLowerCase().includes(domainQuery.toLowerCase()));

  const [movements, setMovements] = useState<string[]>(['take-off']);
  const [movementQuery, setMovementQuery] = useState('');
  const visibleMovements = MOVEMENTS.filter((m) => m.name.includes(movementQuery.toLowerCase()));
  const maxCount = Math.max(...MOVEMENTS.map((m) => m.count));
  const toggleMovement = (name: string) =>
    setMovements((current) => (current.includes(name) ? current.filter((n) => n !== name) : [...current, name]));

  return (
    <div className="component-page">
      <div className="page-header">
        <h1 className="heading-5" style={{ color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
          Dropdown
        </h1>
        <InstallCommand componentName="dropdown" />
      </div>
      <p
        className="label-regular-m"
        style={{ marginTop: '12px', marginBottom: '24px', color: 'var(--text-secondary, var(--cool-grey-70, #63728a))' }}
      >
        A dropdown panel you compose yourself. Any element opens it (a button, a chip, or DropdownField, a trigger shaped like Select). Inside, put an
        optional search field and rows that can carry a checkbox, an icon, a second line and a free slot on the
        right. Use it for the lists Select and MultiSelect do not fit.
      </p>

      <div className="tabs-container">
        <div className="example-container">
          <div style={{ display: 'flex', gap: '0' }}>
            <Tab label="Examples" size="M" status={activeTab === 'examples' ? 'Active' : 'Default'} onClick={() => setActiveTab('examples')} />
            <Tab label="Props" size="M" status={activeTab === 'props' ? 'Active' : 'Default'} onClick={() => setActiveTab('props')} />
          </div>
        </div>
      </div>

      {activeTab === 'examples' && (
        <>
          <section className="component-section">
            <div className="section-header">
              <h2 className="heading-6" style={headingStyle}>Field with search and a right slot</h2>
              <Button label="Code" leftIcon="code" size="S" variant="Outlined" onClick={() => setOpenModal('select')} />
            </div>
            <div className="example-container">
              <div style={{ maxWidth: '360px' }}>
              <Dropdown open={domainOpen} onOpenChange={setDomainOpen}>
                <DropdownField
                  label="Domain"
                  placeholder="Select a domain"
                  value={domain ?? undefined}
                  trailing={DOMAINS.find((d) => d.name === domain)?.manager}
                  size="S"
                  variant="Outlined"
                />
                <DropdownContent size="S">
                  <DropdownSearch value={domainQuery} onChange={setDomainQuery} placeholder="Search a domain" />
                  <DropdownList ariaLabel="Domain">
                    {visibleDomains.map((d) => (
                      <DropdownItem
                        key={d.name}
                        trailing={d.manager}
                        selected={d.name === domain}
                        onSelect={() => {
                          setDomain(d.name);
                          setDomainOpen(false);
                        }}
                      >
                        {d.name}
                      </DropdownItem>
                    ))}
                  </DropdownList>
                </DropdownContent>
              </Dropdown>
              </div>
            </div>
          </section>

          <section className="component-section">
            <div className="section-header">
              <h2 className="heading-6" style={headingStyle}>Filter chip with checkboxes and a right slot</h2>
              <Button label="Code" leftIcon="code" size="S" variant="Outlined" onClick={() => setOpenModal('filter')} />
            </div>
            <div className="example-container">
              <Dropdown>
                <DropdownTrigger>
                  <Chip
                    label={movements.length ? `Movement type: ${movements.join(', ')}` : 'Movement type'}
                    type="Selectable"
                    size="S"
                    tone="Neutral"
                    activeVariant="Soft"
                    active={movements.length > 0}
                  />
                </DropdownTrigger>
                <DropdownContent size="XS" width={300}>
                  <DropdownLabel action={<Button label="Clear" size="XS" variant="Ghost" onClick={() => setMovements([])} />}>
                    Movement type
                  </DropdownLabel>
                  <DropdownSearch value={movementQuery} onChange={setMovementQuery} />
                  <DropdownList ariaLabel="Movement type" multiselectable>
                    {visibleMovements.map((m) => (
                      <DropdownItem
                        key={m.name}
                        checked={movements.includes(m.name)}
                        onSelect={() => toggleMovement(m.name)}
                        trailing={
                          <>
                            {m.count.toLocaleString('en-US')}
                            <Bar share={m.count / maxCount} />
                          </>
                        }
                      >
                        {m.name}
                      </DropdownItem>
                    ))}
                  </DropdownList>
                </DropdownContent>
              </Dropdown>
            </div>
          </section>

          <section className="component-section">
            <div className="section-header">
              <h2 className="heading-6" style={headingStyle}>Action menu</h2>
              <Button label="Code" leftIcon="code" size="S" variant="Outlined" onClick={() => setOpenModal('menu')} />
            </div>
            <div className="example-container">
              <Dropdown>
                <DropdownTrigger>
                  <Button label="Save" rightIcon="keyboard_arrow_down" size="S" variant="Default" />
                </DropdownTrigger>
                <DropdownContent size="S">
                  <DropdownList role="menu">
                    <DropdownItem icon="edit" description="Only you can see it">Save as draft</DropdownItem>
                    <DropdownItem icon="check_circle" description="Readers see this version">Publish</DropdownItem>
                    <DropdownSeparator />
                    <DropdownItem icon="delete">Discard changes</DropdownItem>
                  </DropdownList>
                </DropdownContent>
              </Dropdown>
            </div>
          </section>
        </>
      )}

      {activeTab === 'props' && (
        <section className="component-section">
          <h2 className="heading-6" style={headingStyle}>Components</h2>
          {[
            {
              name: 'DropdownField',
              rows: [
                ['label', 'string', '-', 'Label above the field; also names the control'],
                ['showLabel', 'boolean', 'true', 'Show the label above the field'],
                ['value', 'ReactNode', '-', 'What the field shows; the placeholder when empty'],
                ['placeholder', 'string', "'Select'", 'Shown while nothing is picked'],
                ['trailing', 'ReactNode', '-', 'Greyed text on the right of the value'],
                ['size', "'XS' | 'S' | 'M' | 'L'", "'M'", 'Height: 24, 32, 40 or 48px'],
                ['variant', "'Default' | 'Outlined'", "'Default'", 'Look of the field, as on Select'],
                ['disabled', 'boolean', 'false', 'Greys the field out'],
              ],
            },
            {
              name: 'DropdownContent',
              rows: [
                ['size', "'XS' | 'S' | 'M'", "'M'", 'Height of the rows: 24, 32 or 40px'],
                ['width', 'number', '-', 'Fixed width; by default at least the trigger width'],
                ['maxHeight', 'number', '320', 'Most the panel grows before the list scrolls'],
                ['side / align', 'Radix placement', "'bottom' / 'start'", 'Where the panel opens'],
              ],
            },
            {
              name: 'DropdownSearch',
              rows: [
                ['value / onChange', 'string / (value) => void', '-', 'The search text'],
                ['placeholder', 'string', "'Search'", 'Placeholder, also the field name'],
                ['autoFocus', 'boolean', 'true', 'Caret in the field when the panel opens'],
              ],
            },
            {
              name: 'DropdownList',
              rows: [
                ['role', "'listbox' | 'menu'", "'listbox'", 'A choice or a set of actions'],
                ['multiselectable', 'boolean', 'false', 'Several rows can be picked'],
              ],
            },
            {
              name: 'DropdownItem',
              rows: [
                ['description', 'ReactNode', '-', 'Second line, smaller and greyed'],
                ['icon', 'string', '-', 'ASDS icon before the label'],
                ['checked', 'boolean', '-', 'Draws a checkbox; leave undefined for none'],
                ['selected', 'boolean', 'false', 'The current choice, in primary colour'],
                ['trailing', 'ReactNode', '-', 'Free slot on the right: a count, a bar...'],
                ['disabled', 'boolean', 'false', 'Greys the row out'],
                ['onSelect', '() => void', '-', 'Click, Enter or Space on the row'],
              ],
            },
            {
              name: 'DropdownLabel',
              rows: [['action', 'ReactNode', '-', 'Slot on the right of the label, e.g. Clear']],
            },
          ].map((block) => (
            <div key={block.name}>
              <h3 className="heading-7" style={{ ...headingStyle, marginTop: '24px', marginBottom: '12px' }}>
                {block.name}
              </h3>
              <div className="props-table-container">
                <table className="props-table">
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Default</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map(([prop, type, def, desc]) => (
                      <tr key={prop}>
                        <td><code>{prop}</code></td>
                        <td><code>{type}</code></td>
                        <td><code>{def}</code></td>
                        <td>{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      )}

      <CodeModal
        isOpen={openModal === 'select'}
        onClose={() => setOpenModal(null)}
        title="Dropdown — Single choice"
        sections={[{ title: 'Dropdown.tsx', language: 'tsx', code: selectCode }]}
      />
      <CodeModal
        isOpen={openModal === 'filter'}
        onClose={() => setOpenModal(null)}
        title="Dropdown — Filter chip"
        sections={[{ title: 'Dropdown.tsx', language: 'tsx', code: filterCode }]}
      />
      <CodeModal
        isOpen={openModal === 'menu'}
        onClose={() => setOpenModal(null)}
        title="Dropdown — Action menu"
        sections={[{ title: 'Dropdown.tsx', language: 'tsx', code: menuCode }]}
      />
    </div>
  );
}
