import { useState } from 'react';
import { Select, Tab, Button } from '@as-designsystem/core';
import '@as-designsystem/core/Select.css';
import '@as-designsystem/core/Tab.css';
import '@as-designsystem/core/Button.css';
import CodeModal from '../components/CodeModal';
import InstallCommand from '../components/InstallCommand';
import './Select.css';

const domainOptions = [
  { value: 'crew-planning', label: 'Crew Planning', description: 'Claire Dubois' },
  { value: 'flight-operations', label: 'Flight Operations', description: 'Julien Marchand' },
  { value: 'passenger-traffic', label: 'Passenger Traffic', description: 'Amina Diallo' },
  { value: 'maintenance', label: 'Maintenance', description: 'Hanna Vogel' },
];

export default function SelectPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'examples' | 'props'>('examples');
  const [selectValue, setSelectValue] = useState<string>();

  const countryOptions = [
    { value: 'fr', label: 'France' },
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'de', label: 'Germany' },
    { value: 'es', label: 'Spain' },
  ];

  const sizesCode = `import { Select } from '@/design-system/components/Select';

const options = [
  { value: 'fr', label: 'France' },
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
];

<Select label="Size XS" options={options} size="XS" />
<Select label="Size S" options={options} size="S" />
<Select label="Size M" options={options} size="M" />
<Select label="Size L" options={options} size="L" />`;

  const statesCode = `import { Select } from '@/design-system/components/Select';

const options = [
  { value: 'fr', label: 'France' },
  { value: 'us', label: 'United States' },
];

<Select label="Default" options={options} state="Default" />
<Select label="Error" options={options} state="Error" legend="This field is required" showLegend />
<Select label="Valid" options={options} state="Valid" legend="Selection confirmed" showLegend />
<Select label="Disabled" options={options} state="Disabled" />
<Select label="Read-only" options={options} state="Read-only" value="fr" />`;

  const optionsCode = `import { Select } from '@/design-system/components/Select';

const options = [
  { value: 'fr', label: 'France' },
  { value: 'us', label: 'United States' },
];

// With optional text
<Select label="Country" options={options} showOptional />

// With legend
<Select label="Country" options={options} legend="Select your country" showLegend />

// With left icon
<Select label="Country" options={options} showLeftIcon leftIcon="AIR_engine" />

// With info icon and tooltip
<Select label="Country" options={options} showInfo infoText="Select your country of residence" />

// With actions
<Select label="With actions" options={options} actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }]} />
<Select label="All combined" options={options} showOptional legend="Max 10 items" showLegend showInfo infoText="Tooltip text" actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }, { icon: 'edit', tooltip: 'Edit' }, { icon: 'swap_horiz', tooltip: 'Swap' }]} />`;

  return (
    <div className="component-page">
      <div className="page-header">
        <h1
          className="heading-5"
          style={{ color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}
        >
          Select
        </h1>
        <InstallCommand componentName="select" />
      </div>
      <p
        className="label-regular-m"
        style={{
          marginTop: '12px',
          marginBottom: '24px',
          color: 'var(--text-secondary, var(--cool-grey-70, #63728a))',
        }}
      >
        Accessible select component built on Radix UI with keyboard navigation and full customization.
      </p>

      {/* Tabs */}
      <div className="tabs-container">
        <div className="example-container">
          <div style={{ display: 'flex', gap: '0' }}>
            <Tab
              label="Examples"
              size="M"
              status={activeTab === 'examples' ? 'Active' : 'Default'}
              onClick={() => setActiveTab('examples')}
            />
            <Tab
              label="Props"
              size="M"
              status={activeTab === 'props' ? 'Active' : 'Default'}
              onClick={() => setActiveTab('props')}
            />
          </div>
        </div>
      </div>

      {activeTab === 'examples' && (
        <>
          {/* Basic */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                Basic
              </h2>
            </div>
            <div className="example-container">
              <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-end' }}>
                <div style={{ width: '300px' }}>
                  <Select label="Country" options={countryOptions} size="M" value={selectValue} onValueChange={setSelectValue} />
                </div>
                <div style={{ width: '300px' }}>
                  <Select label="Country" options={countryOptions} size="M" value={selectValue} onValueChange={setSelectValue} labelPosition="left" />
                </div>
              </div>
            </div>
          </section>

          {/* Outlined Variant */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                Outlined Variant
              </h2>
            </div>
            <p className="label-regular-m" style={{ marginBottom: '16px', color: 'var(--text-secondary, var(--cool-grey-60, #63728a))' }}>
              A thin border all around, on the main background. The border takes the primary colour while open.
            </p>
            <div className="example-container">
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '28px', maxWidth: '360px' }}>
                <Select label="Default" placeholder="Select a domain" options={domainOptions} variant="Outlined" />
                <Select label="Error" placeholder="Select a domain" options={domainOptions} variant="Outlined" state="Error" legend="This field is required" showLegend />
                <Select label="Valid" placeholder="Select a domain" options={domainOptions} variant="Outlined" state="Valid" legend="Input validated" showLegend />
                <Select label="Disabled" placeholder="Select a domain" options={domainOptions} variant="Outlined" state="Disabled" />
                <Select label="Read-only" placeholder="Select a domain" options={domainOptions} variant="Outlined" state="Read-only" value="crew-planning" />
              </div>
            </div>
          </section>

          {/* Options with a description */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                Options with a description
              </h2>
            </div>
            <p className="label-regular-m" style={{ marginBottom: '16px', color: 'var(--text-secondary, var(--cool-grey-60, #63728a))' }}>
              An option can carry a second line, smaller and greyed, under its label.
            </p>
            <div className="example-container">
              <div style={{ maxWidth: '360px' }}>
                <Select label="Domain" placeholder="Select a domain" options={domainOptions} />
              </div>
            </div>
          </section>

          {/* Sizes */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                Sizes
              </h2>
              <Button
                label="Code"
                leftIcon="code"
                size="S"
                variant="Outlined"
                onClick={() => setOpenModal('sizes')}
              />
            </div>
            <div className="example-container">
              <div className="select-examples">
                <Select label="Size XS" options={countryOptions} size="XS" value={selectValue} onValueChange={setSelectValue} />
                <Select label="Size S" options={countryOptions} size="S" value={selectValue} onValueChange={setSelectValue} />
                <Select label="Size M" options={countryOptions} size="M" value={selectValue} onValueChange={setSelectValue} />
                <Select label="Size L" options={countryOptions} size="L" value={selectValue} onValueChange={setSelectValue} />
              </div>
            </div>
          </section>

          {/* States */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                States
              </h2>
              <Button
                label="Code"
                leftIcon="code"
                size="S"
                variant="Outlined"
                onClick={() => setOpenModal('states')}
              />
            </div>
            <div className="example-container">
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', columnGap: '48px', rowGap: '28px', alignItems: 'start' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary, #63728a)' }}>Vertical</span>
                <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary, #63728a)' }}>Horizontal</span>
                <Select label="Default" options={countryOptions} state="Default" />
                <Select label="Default" options={countryOptions} state="Default" labelPosition="left" />
                <Select label="Error" options={countryOptions} state="Error" legend="This field is required" showLegend />
                <Select label="Error" options={countryOptions} state="Error" legend="This field is required" showLegend labelPosition="left" />
                <Select label="Valid" options={countryOptions} state="Valid" legend="Selection confirmed" showLegend />
                <Select label="Valid" options={countryOptions} state="Valid" legend="Selection confirmed" showLegend labelPosition="left" />
                <Select label="Disabled" options={countryOptions} state="Disabled" />
                <Select label="Disabled" options={countryOptions} state="Disabled" labelPosition="left" />
                <Select label="Read-only" options={countryOptions} state="Read-only" value="fr" />
                <Select label="Read-only" options={countryOptions} state="Read-only" value="fr" labelPosition="left" />
              </div>
            </div>
          </section>

          {/* Other Options */}
          <section className="component-section">
            <div className="section-header">
              <h2
                className="heading-6"
                style={{
                  marginTop: '32px',
                  marginBottom: '16px',
                  color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
                }}
              >
                Other Options
              </h2>
              <Button
                label="Code"
                leftIcon="code"
                size="S"
                variant="Outlined"
                onClick={() => setOpenModal('options')}
              />
            </div>
            <div className="example-container">
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', columnGap: '48px', rowGap: '28px', alignItems: 'start' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary, #63728a)' }}>Vertical</span>
                <span style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary, #63728a)' }}>Horizontal</span>
                <Select label="With optional" options={countryOptions} showOptional />
                <Select label="With optional" options={countryOptions} showOptional labelPosition="left" />
                <Select label="With legend" options={countryOptions} legend="Select your country" showLegend />
                <Select label="With legend" options={countryOptions} legend="Select your country" showLegend labelPosition="left" />
                <Select label="With info tooltip" options={countryOptions} showInfo infoText="Select your country of residence" />
                <Select label="With info tooltip" options={countryOptions} showInfo infoText="Select your country of residence" labelPosition="left" />
                <Select label="With actions" options={countryOptions} actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }]} />
                <Select label="With actions" options={countryOptions} actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }]} labelPosition="left" />
                <Select label="All combined" options={countryOptions} showOptional legend="Max 10 items" showLegend showInfo infoText="Tooltip text" actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }, { icon: 'edit', tooltip: 'Edit' }, { icon: 'swap_horiz', tooltip: 'Swap' }]} />
                <Select label="All combined" options={countryOptions} showOptional legend="Max 10 items" showLegend showInfo infoText="Tooltip text" actions={[{ icon: 'tune', tooltip: 'Suggestion settings' }, { icon: 'edit', tooltip: 'Edit' }, { icon: 'swap_horiz', tooltip: 'Swap' }]} labelPosition="left" />
              </div>
            </div>
          </section>
        </>
      )}

      {activeTab === 'props' && (
        <section className="component-section">
          <h2
            className="heading-6"
            style={{
              marginTop: '32px',
              marginBottom: '16px',
              color: 'var(--text-corporate, var(--sea-blue-90, #00205b))',
            }}
          >
            Props
          </h2>
          <div className="props-table">
            <table>
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>label</code></td>
                  <td><code>string</code></td>
                  <td><code>'Label'</code></td>
                  <td>Select label text</td>
                </tr>
                <tr>
                  <td><code>legend</code></td>
                  <td><code>string</code></td>
                  <td><code>'Legend'</code></td>
                  <td>Helper text below select</td>
                </tr>
                <tr>
                  <td><code>placeholder</code></td>
                  <td><code>string</code></td>
                  <td><code>'Select an option'</code></td>
                  <td>Placeholder text</td>
                </tr>
                <tr>
                  <td><code>size</code></td>
                  <td><code>'XS' | 'S' | 'M' | 'L'</code></td>
                  <td><code>'M'</code></td>
                  <td>Select size</td>
                </tr>
                <tr>
                  <td><code>state</code></td>
                  <td><code>'Default' | 'Hover' | 'Active' | 'Disabled' | 'Error' | 'Valid' | 'Read-only'</code></td>
                  <td><code>'Default'</code></td>
                  <td>Select state</td>
                </tr>
                <tr>
                  <td><code>showLabel</code></td>
                  <td><code>boolean</code></td>
                  <td><code>true</code></td>
                  <td>Show label</td>
                </tr>
                <tr>
                  <td><code>showLegend</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Show legend</td>
                </tr>
                <tr>
                  <td><code>showOptional</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Show "(Optional)" text</td>
                </tr>
                <tr>
                  <td><code>showInfo</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Show info icon</td>
                </tr>
                <tr>
                  <td><code>infoText</code></td>
                  <td><code>string</code></td>
                  <td><code>''</code></td>
                  <td>Tooltip text on info icon hover</td>
                </tr>
                <tr>
                  <td><code>actions</code></td>
                  <td><code>FieldAction[]</code></td>
                  <td><code>-</code></td>
                  <td>Ghost icon buttons aligned to the right edge of the label row</td>
                </tr>
                <tr>
                  <td><code>showLeftIcon</code></td>
                  <td><code>boolean</code></td>
                  <td><code>false</code></td>
                  <td>Show left icon</td>
                </tr>
                <tr>
                  <td><code>leftIcon</code></td>
                  <td><code>string</code></td>
                  <td><code>'AIR_fleet'</code></td>
                  <td>Left icon name</td>
                </tr>
                <tr>
                  <td><code>options</code></td>
                  <td><code>{'SelectOption[]'}</code></td>
                  <td><code>[]</code></td>
                  <td>Array of options</td>
                </tr>
                <tr>
                  <td><code>value</code></td>
                  <td><code>string</code></td>
                  <td><code>undefined</code></td>
                  <td>Selected value</td>
                </tr>
                <tr>
                  <td><code>onValueChange</code></td>
                  <td><code>(value: string) =&gt; void</code></td>
                  <td><code>undefined</code></td>
                  <td>Value change callback</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      <CodeModal isOpen={openModal === 'sizes'} onClose={() => setOpenModal(null)} title="Sizes" code={sizesCode} />
      <CodeModal isOpen={openModal === 'states'} onClose={() => setOpenModal(null)} title="States" code={statesCode} />
      <CodeModal isOpen={openModal === 'options'} onClose={() => setOpenModal(null)} title="Other Options" code={optionsCode} />
    </div>
  );
}
