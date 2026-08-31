import { LuUser, LuMail } from 'react-icons/lu';
import SettingsSection from './SettingsSection';
import FormInput from '../Common/FormInput';

export default function ProfileSection({ displayName, email, onChangeDisplayName, onChangeEmail }) {
  return (
    <SettingsSection title="Profile" description="Update your personal information.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <FormInput
          label="Display Name"
          name="displayName"
          type="text"
          icon={LuUser}
          value={displayName}
          onChange={(_, val) => onChangeDisplayName(val)}
          onBlur={() => {}}
          touched={false}
          error=""
        />
        <FormInput
          label="Email"
          name="email"
          type="email"
          icon={LuMail}
          value={email}
          onChange={(_, val) => onChangeEmail(val)}
          onBlur={() => {}}
          touched={false}
          error=""
        />
      </div>
    </SettingsSection>
  );
}
