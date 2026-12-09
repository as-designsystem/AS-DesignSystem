import { useState } from 'react';
import { Button, Tab } from '@as-designsystem/core';
import '@as-designsystem/core/Button.css';
import '@as-designsystem/core/Tab.css';
import CodeModal from '../components/CodeModal';
import InstallCommand from '../components/InstallCommand';
import './Button.css';

export default function ButtonPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'examples' | 'props'>('examples');

  const variantsCode = `import { Button } from '@/design-system/components/Button';

// Enabled
<Button label="Default" variant="Default" size="M" />
<Button label="Outlined" variant="Outlined" size="M" />
<Button label="Ghost" variant="Ghost" size="M" />

// Disabled
<Button label="Default" variant="Default" size="M" disabled />
<Button label="Outlined" variant="Outlined" size="M" disabled />
<Button label="Ghost" variant="Ghost" size="M" disabled />
<Button label="Tinted" variant="Tinted" size="M" disabled />
<Button label="Soft" variant="Soft" size="M" disabled />`;

  const tonesCode = `import { Button } from '@/design-system/components/Button';

// tone sets the colour family; it works with every variant
<Button label="Primary" tone="Primary" variant="Default" />
<Button label="Neutral" tone="Neutral" variant="Outlined" />
<Button label="Delete" tone="Error" variant="Default" leftIcon="delete" />
<Button label="Warning" tone="Warning" variant="Tinted" />
<Button label="Validated" tone="Validated" variant="Outlined" />
<Button label="Info" tone="Info" variant="Ghost" />`;

  const sizesCode = `import { Button } from '@/design-system/components/Button';

<Button label="Size XS" size="XS" variant="Default" />
<Button label="Size S" size="S" variant="Default" />
<Button label="Size M" size="M" variant="Default" />
<Button label="Size L" size="L" variant="Default" />
<Button label="Size XL" size="XL" variant="Default" />`;

  const iconsCode = `import { Button } from '@/design-system/components/Button';

// Left icon
<Button label="Add" leftIcon="add" size="M" variant="Default" />
<Button label="Delete" leftIcon="delete" size="M" variant="Outlined" />
<Button label="Construction" leftIcon="construction" size="M" variant="Ghost" />

// Right icon
<Button label="Next" rightIcon="keyboard_arrow_down" size="M" variant="Default" />
<Button label="Up" rightIcon="keyboard_arrow_up" size="M" variant="Outlined" />

// Both icons
<Button label="Action" leftIcon="add" rightIcon="keyboard_arrow_down" size="M" variant="Default" />`;


  return (
    <div className="component-page">
      <div className="page-header">
        <h1 className="heading-5" style={{ color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
          Button
        </h1>
        <InstallCommand componentName="button" />
      </div>
      <p className="label-regular-m" style={{ marginTop: '12px', marginBottom: '24px', color: 'var(--text-secondary, var(--cool-grey-70, #63728a))' }}>
        The Button component allows you to create buttons with different sizes, states, and variants.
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

      {/* Examples Tab */}
      {activeTab === 'examples' && (
        <>
      {/* Variants */}
      <section className="component-section">
        <div className="section-header">
          <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
            Variants
          </h2>
          <Button
            label="Code"
            leftIcon="code"
            size="S"
            variant="Outlined"
            onClick={() => setOpenModal('variants')}
          />
        </div>
        <div className="example-container">
          <div className="button-examples">
            <Button label="Default" variant="Default" size="M" />
            <Button label="Outlined" variant="Outlined" size="M" />
            <Button label="Ghost" variant="Ghost" size="M" />
            <Button label="Tinted" variant="Tinted" size="M" />
            <Button label="Soft" variant="Soft" size="M" />
            <Button label="Default Disabled" variant="Default" size="M" disabled />
            <Button label="Outlined Disabled" variant="Outlined" size="M" disabled />
            <Button label="Ghost Disabled" variant="Ghost" size="M" disabled />
            <Button label="Tinted Disabled" variant="Tinted" size="M" disabled />
            <Button label="Soft Disabled" variant="Soft" size="M" disabled />
          </div>
        </div>
      </section>

      <section className="component-section">
        <div className="section-header">
          <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
            Tones
          </h2>
          <Button
            label="Code"
            leftIcon="code"
            size="S"
            variant="Outlined"
            onClick={() => setOpenModal('tones')}
          />
        </div>
        <div className="example-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="button-examples">
              <Button label="Primary Default" tone="Primary" variant="Default" size="M" />
              <Button label="Primary Outlined" tone="Primary" variant="Outlined" size="M" />
              <Button label="Primary Ghost" tone="Primary" variant="Ghost" size="M" />
              <Button label="Primary Tinted" tone="Primary" variant="Tinted" size="M" />
              <Button label="Primary Soft" tone="Primary" variant="Soft" size="M" />
            </div>
            <div className="button-examples">
              <Button label="Neutral Default" tone="Neutral" variant="Default" size="M" />
              <Button label="Neutral Outlined" tone="Neutral" variant="Outlined" size="M" />
              <Button label="Neutral Ghost" tone="Neutral" variant="Ghost" size="M" />
              <Button label="Neutral Tinted" tone="Neutral" variant="Tinted" size="M" />
              <Button label="Neutral Soft" tone="Neutral" variant="Soft" size="M" />
            </div>
            <div className="button-examples">
              <Button label="Error Default" tone="Error" variant="Default" size="M" />
              <Button label="Error Outlined" tone="Error" variant="Outlined" size="M" />
              <Button label="Error Ghost" tone="Error" variant="Ghost" size="M" />
              <Button label="Error Tinted" tone="Error" variant="Tinted" size="M" />
              <Button label="Error Soft" tone="Error" variant="Soft" size="M" />
            </div>
            <div className="button-examples">
              <Button label="Warning Default" tone="Warning" variant="Default" size="M" />
              <Button label="Warning Outlined" tone="Warning" variant="Outlined" size="M" />
              <Button label="Warning Ghost" tone="Warning" variant="Ghost" size="M" />
              <Button label="Warning Tinted" tone="Warning" variant="Tinted" size="M" />
              <Button label="Warning Soft" tone="Warning" variant="Soft" size="M" />
            </div>
            <div className="button-examples">
              <Button label="Validated Default" tone="Validated" variant="Default" size="M" />
              <Button label="Validated Outlined" tone="Validated" variant="Outlined" size="M" />
              <Button label="Validated Ghost" tone="Validated" variant="Ghost" size="M" />
              <Button label="Validated Tinted" tone="Validated" variant="Tinted" size="M" />
              <Button label="Validated Soft" tone="Validated" variant="Soft" size="M" />
            </div>
            <div className="button-examples">
              <Button label="Info Default" tone="Info" variant="Default" size="M" />
              <Button label="Info Outlined" tone="Info" variant="Outlined" size="M" />
              <Button label="Info Ghost" tone="Info" variant="Ghost" size="M" />
              <Button label="Info Tinted" tone="Info" variant="Tinted" size="M" />
              <Button label="Info Soft" tone="Info" variant="Soft" size="M" />
            </div>
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section className="component-section">
        <div className="section-header">
          <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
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
          <div className="button-examples">
            <Button label="Size XS" size="XS" variant="Default" />
            <Button label="Size S" size="S" variant="Default" />
            <Button label="Size M" size="M" variant="Default" />
            <Button label="Size L" size="L" variant="Default" />
            <Button label="Size XL" size="XL" variant="Default" />
          </div>
        </div>
      </section>

      {/* Icons */}
      <section className="component-section">
        <div className="section-header">
          <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
            Icons
          </h2>
          <Button 
            label="Code" 
            leftIcon="code" 
            size="S" 
            variant="Outlined"
            onClick={() => setOpenModal('icons')}
          />
        </div>
        <div className="button-showcase">
          <div className="button-group">
            <h3 className="label-bold-m" style={{ marginBottom: '12px', color: 'var(--text-main, #14171d)' }}>Left icon</h3>
            <div className="example-container">
              <div className="button-examples">
                <Button label="Add" leftIcon="add" size="M" variant="Default" />
                <Button label="Delete" leftIcon="delete" size="M" variant="Outlined" />
                <Button label="Construction" leftIcon="construction" size="M" variant="Ghost" />
              </div>
            </div>
          </div>

          <div className="button-group">
            <h3 className="label-bold-m" style={{ marginBottom: '12px', color: 'var(--text-main, #14171d)' }}>Right icon</h3>
            <div className="example-container">
              <div className="button-examples">
                <Button label="Next" rightIcon="keyboard_arrow_down" size="M" variant="Default" />
                <Button label="Up" rightIcon="keyboard_arrow_up" size="M" variant="Outlined" />
              </div>
            </div>
          </div>

          <div className="button-group">
            <h3 className="label-bold-m" style={{ marginBottom: '12px', color: 'var(--text-main, #14171d)' }}>Both icons</h3>
            <div className="example-container">
              <div className="button-examples">
                <Button label="Action" leftIcon="add" rightIcon="keyboard_arrow_down" size="M" variant="Default" />
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Props Tab */}
      {activeTab === 'props' && (
      <section className="component-section">
        <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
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
                <td><code>'BUTTON LABEL'</code></td>
                <td>Button text</td>
              </tr>
              <tr>
                <td><code>size</code></td>
                <td><code>'XS' | 'S' | 'M' | 'L' | 'XL'</code></td>
                <td><code>'M'</code></td>
                <td>Button size</td>
              </tr>
              <tr>
                <td><code>state</code></td>
                <td><code>'Default' | 'Hover' | 'Active' | 'Disabled'</code></td>
                <td><code>'Default'</code></td>
                <td>Button state</td>
              </tr>
              <tr>
                <td><code>variant</code></td>
                <td><code>'Default' | 'Outlined' | 'Ghost' | 'Tinted' | 'Soft'</code></td>
                <td><code>'Default'</code></td>
                <td>Button variant. Tinted is outlined on a light wash of its colour; Soft is the same wash without the border.</td>
              </tr>
              <tr>
                <td><code>tone</code></td>
                <td><code>'Primary' | 'Neutral' | 'Error' | 'Warning' | 'Validated' | 'Info'</code></td>
                <td><code>'Primary'</code></td>
                <td>Colour family. The feedback tones use the same families as Alert.</td>
              </tr>
              <tr>
                <td><code>leftIcon</code></td>
                <td><code>string</code></td>
                <td><code>undefined</code></td>
                <td>Left icon name</td>
              </tr>
              <tr>
                <td><code>rightIcon</code></td>
                <td><code>string</code></td>
                <td><code>undefined</code></td>
                <td>Right icon name</td>
              </tr>
              <tr>
                <td><code>disabled</code></td>
                <td><code>boolean</code></td>
                <td><code>false</code></td>
                <td>Disables the button</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      )}

      {/* Modals */}
      <CodeModal
        isOpen={openModal === 'variants'}
        onClose={() => setOpenModal(null)}
        title="Variants Implementation"
        code={variantsCode}
      />
      <CodeModal
        isOpen={openModal === 'tones'}
        onClose={() => setOpenModal(null)}
        title="Tones Implementation"
        code={tonesCode}
      />
      <CodeModal
        isOpen={openModal === 'sizes'}
        onClose={() => setOpenModal(null)}
        title="Sizes Implementation"
        code={sizesCode}
      />
      <CodeModal
        isOpen={openModal === 'icons'}
        onClose={() => setOpenModal(null)}
        title="Icons Implementation"
        code={iconsCode}
      />
    </div>
  );
}


