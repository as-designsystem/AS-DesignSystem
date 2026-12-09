import { useState } from 'react';
import { IconButton, Button, Tab } from '@as-designsystem/core';
import '@as-designsystem/core/IconButton.css';
import '@as-designsystem/core/Button.css';
import '@as-designsystem/core/Tab.css';
import CodeModal from '../components/CodeModal';
import InstallCommand from '../components/InstallCommand';
import './IconButton.css';

export default function IconButtonPage() {
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'examples' | 'props'>('examples');

  const variantsCode = `import { IconButton } from '@/design-system/components/IconButton';

// Default variant - Enabled
<IconButton icon="add" variant="Default" size="M" />
<IconButton icon="delete" variant="Default" size="M" disabled />

// Outlined variant - Enabled
<IconButton icon="construction" variant="Outlined" size="M" />
<IconButton icon="emoji_emotions" variant="Outlined" size="M" disabled />

// Ghost variant - Enabled
<IconButton icon="keyboard_arrow_up" variant="Ghost" size="M" />
<IconButton icon="keyboard_arrow_down" variant="Ghost" size="M" disabled />`;

  const sizesCode = `import { IconButton } from '@/design-system/components/IconButton';

<IconButton icon="add" size="XS" variant="Default" />
<IconButton icon="add" size="S" variant="Default" />
<IconButton icon="add" size="M" variant="Default" />
<IconButton icon="add" size="L" variant="Default" />
<IconButton icon="add" size="XL" variant="Default" />`;

  return (
    <div className="component-page">
      <div className="page-header">
        <h1 className="heading-5" style={{ color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
          IconButton
        </h1>
        <InstallCommand componentName="icon-button" />
      </div>
      <p className="label-regular-m" style={{ marginTop: '12px', marginBottom: '24px', color: 'var(--text-secondary, var(--cool-grey-70, #63728a))' }}>
        The IconButton component displays icon-only buttons with different sizes, states, and variants.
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
          <div className="icon-button-examples">
          <IconButton icon="add" variant="Default" size="M" />
          <IconButton icon="construction" variant="Outlined" size="M" />
          <IconButton icon="keyboard_arrow_up" variant="Ghost" size="M" />
          <IconButton icon="delete" variant="Default" size="M" disabled />
          <IconButton icon="emoji_emotions" variant="Outlined" size="M" disabled />
          <IconButton icon="keyboard_arrow_down" variant="Ghost" size="M" disabled />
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
          <div className="icon-button-examples">
          <IconButton icon="add" size="XS" variant="Default" />
          <IconButton icon="add" size="S" variant="Default" />
          <IconButton icon="add" size="M" variant="Default" />
          <IconButton icon="add" size="L" variant="Default" />
          <IconButton icon="add" size="XL" variant="Default" />
          </div>
        </div>
      </section>
      <section className="component-section">
        <h2 className="heading-6" style={{ marginTop: '32px', marginBottom: '16px', color: 'var(--text-corporate, var(--sea-blue-90, #00205b))' }}>
          Tones, Tinted and Soft
        </h2>
        <div className="example-container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Primary" variant="Default" size="M" alt="Primary Default" />
              <IconButton icon="settings" tone="Primary" variant="Outlined" size="M" alt="Primary Outlined" />
              <IconButton icon="settings" tone="Primary" variant="Ghost" size="M" alt="Primary Ghost" />
              <IconButton icon="settings" tone="Primary" variant="Tinted" size="M" alt="Primary Tinted" />
              <IconButton icon="settings" tone="Primary" variant="Soft" size="M" alt="Primary Soft" />
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Neutral" variant="Default" size="M" alt="Neutral Default" />
              <IconButton icon="settings" tone="Neutral" variant="Outlined" size="M" alt="Neutral Outlined" />
              <IconButton icon="settings" tone="Neutral" variant="Ghost" size="M" alt="Neutral Ghost" />
              <IconButton icon="settings" tone="Neutral" variant="Tinted" size="M" alt="Neutral Tinted" />
              <IconButton icon="settings" tone="Neutral" variant="Soft" size="M" alt="Neutral Soft" />
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Error" variant="Default" size="M" alt="Error Default" />
              <IconButton icon="settings" tone="Error" variant="Outlined" size="M" alt="Error Outlined" />
              <IconButton icon="settings" tone="Error" variant="Ghost" size="M" alt="Error Ghost" />
              <IconButton icon="settings" tone="Error" variant="Tinted" size="M" alt="Error Tinted" />
              <IconButton icon="settings" tone="Error" variant="Soft" size="M" alt="Error Soft" />
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Warning" variant="Default" size="M" alt="Warning Default" />
              <IconButton icon="settings" tone="Warning" variant="Outlined" size="M" alt="Warning Outlined" />
              <IconButton icon="settings" tone="Warning" variant="Ghost" size="M" alt="Warning Ghost" />
              <IconButton icon="settings" tone="Warning" variant="Tinted" size="M" alt="Warning Tinted" />
              <IconButton icon="settings" tone="Warning" variant="Soft" size="M" alt="Warning Soft" />
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Validated" variant="Default" size="M" alt="Validated Default" />
              <IconButton icon="settings" tone="Validated" variant="Outlined" size="M" alt="Validated Outlined" />
              <IconButton icon="settings" tone="Validated" variant="Ghost" size="M" alt="Validated Ghost" />
              <IconButton icon="settings" tone="Validated" variant="Tinted" size="M" alt="Validated Tinted" />
              <IconButton icon="settings" tone="Validated" variant="Soft" size="M" alt="Validated Soft" />
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <IconButton icon="settings" tone="Info" variant="Default" size="M" alt="Info Default" />
              <IconButton icon="settings" tone="Info" variant="Outlined" size="M" alt="Info Outlined" />
              <IconButton icon="settings" tone="Info" variant="Ghost" size="M" alt="Info Ghost" />
              <IconButton icon="settings" tone="Info" variant="Tinted" size="M" alt="Info Tinted" />
              <IconButton icon="settings" tone="Info" variant="Soft" size="M" alt="Info Soft" />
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
                <td><code>icon</code></td>
                <td><code>string</code></td>
                <td><code>-</code></td>
                <td>Icon name to display (or use <code>iconComponent</code>)</td>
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
                <td>Button variant</td>
              </tr>
              <tr>
                <td><code>tone</code></td>
                <td><code>'Primary' | 'Neutral' | 'Error' | 'Warning' | 'Validated' | 'Info'</code></td>
                <td><code>'Primary'</code></td>
                <td>Colour family, as on Button</td>
              </tr>
              <tr>
                <td><code>iconComponent</code></td>
                <td><code>React.ReactNode</code></td>
                <td><code>undefined</code></td>
                <td>Custom icon element, in place of <code>icon</code></td>
              </tr>
              <tr>
                <td><code>alt</code></td>
                <td><code>string</code></td>
                <td><code>undefined</code></td>
                <td>Alternative text for accessibility</td>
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
        isOpen={openModal === 'sizes'}
        onClose={() => setOpenModal(null)}
        title="Sizes Implementation"
        code={sizesCode}
      />
    </div>
  );
}
