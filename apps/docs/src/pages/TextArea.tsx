import { useState } from 'react';
import { TextArea, Tab } from '@as-designsystem/core';
import '@as-designsystem/core/TextInput.css';
import '@as-designsystem/core/TextArea.css';
import '@as-designsystem/core/Tab.css';
import InstallCommand from '../components/InstallCommand';

const headingStyle = {
  marginTop: '32px',
  marginBottom: '16px',
  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
};

const columnStyle = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '28px', maxWidth: '420px' };

export default function TextAreaPage() {
  const [activeTab, setActiveTab] = useState<'examples' | 'props'>('examples');
  const [comment, setComment] = useState('');
  
  return (
    <div className="component-page">
      <div className="page-header">
        <h1 className="heading-5" style={{ color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
          TextArea
        </h1>
        <InstallCommand componentName="text-area" />
      </div>
      <p
        className="label-regular-m"
        style={{ marginTop: '12px', marginBottom: '24px', color: 'var(--text-secondary, var(--cool-grey-70, #63728a))' }}
      >
        A field for several lines of text. It grows with what is typed, from minRows up to maxRows, then scrolls. It
        has the same looks as TextInput: Default and Outlined.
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
            <h2 className="heading-6" style={headingStyle}>Basic</h2>
            <div className="example-container">
              <div style={columnStyle}>
                <TextArea
                  label="Comment"
                  placeholder="Write a comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="component-section">
            <h2 className="heading-6" style={headingStyle}>States</h2>
            <div className="example-container">
              <div style={columnStyle}>
                <TextArea label="Default" placeholder="Enter text..." minRows={2} />
                <TextArea label="Error" placeholder="Enter text..." minRows={2} state="Error" legend="This field is required" showLegend />
                <TextArea label="Valid" placeholder="Enter text..." minRows={2} state="Valid" legend="Input validated" showLegend />
                <TextArea label="Disabled" placeholder="Enter text..." minRows={2} disabled />
                <TextArea label="Read-only" value="Read-only value" minRows={2} readOnly />
              </div>
            </div>
          </section>

          <section className="component-section">
            <h2 className="heading-6" style={headingStyle}>Outlined Variant</h2>
            <div className="example-container">
              <div style={columnStyle}>
                <TextArea label="Default" placeholder="Enter text..." minRows={2} variant="Outlined" />
                <TextArea label="Error" placeholder="Enter text..." minRows={2} variant="Outlined" state="Error" legend="This field is required" showLegend />
                <TextArea label="Valid" placeholder="Enter text..." minRows={2} variant="Outlined" state="Valid" legend="Input validated" showLegend />
                <TextArea label="Disabled" placeholder="Enter text..." minRows={2} variant="Outlined" disabled />
                <TextArea label="Read-only" value="Read-only value" minRows={2} variant="Outlined" readOnly />
              </div>
            </div>
          </section>

        </>
      )}

      {activeTab === 'props' && (
        <section className="component-section">
          <h2 className="heading-6" style={headingStyle}>Props</h2>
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
                {[
                  ['label', 'string', "'Label'", 'Label of the field'],
                  ['showLabel', 'boolean', 'true', 'Show the label'],
                  ['placeholder', 'string', "'Placeholder'", 'Placeholder text'],
                  ['legend / showLegend', 'string / boolean', "'Legend' / false", 'Helper text under the field'],
                  ['size', "'S' | 'M' | 'L'", "'M'", 'Text size: 12, 14 or 16px'],
                  ['variant', "'Default' | 'Outlined'", "'Default'", 'Look of the field, as on TextInput'],
                  ['state', "'Default' | 'Error' | 'Valid'", "'Default'", 'State colours'],
                  ['autoResize', 'boolean', 'true', 'Grow with the text'],
                  ['minRows', 'number', '3', 'Rows shown when empty'],
                  ['maxRows', 'number', '8', 'Most rows before the field scrolls'],
                  ['...textarea props', 'TextareaHTMLAttributes', '-', 'value, onChange, onKeyDown, disabled, readOnly, ref...'],
                ].map(([prop, type, def, desc]) => (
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
        </section>
      )}
    </div>
  );
}
