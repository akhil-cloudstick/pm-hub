import { useState } from 'react';
import { Panel } from '../../components/Panel';
import { ItemRow } from '../../components/ItemRow';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { useToast } from '../../components/Toast';
import './Account.css';

interface DeviceToken {
  id: string;
  device: string;
  lastUsed: string;
}

const INITIAL_TOKENS: DeviceToken[] = [
  { id: 'tok-1', device: 'Ravi — MacBook Pro (work)', lastUsed: '2 minutes ago' },
  { id: 'tok-2', device: 'Ravi — Home desktop', lastUsed: '3 days ago' },
];

export function Account() {
  const { show } = useToast();
  const [tokens, setTokens] = useState(INITIAL_TOKENS);

  function revoke(t: DeviceToken) {
    setTokens((prev) => prev.filter((x) => x.id !== t.id));
    show(`Revoked token for ${t.device}`);
  }

  return (
    <>
      <div className="th-page-head">
        <div>
          <h2>Account</h2>
          <p>One MCP token per device · project folders on this machine</p>
        </div>
      </div>

      <Panel title="Device tokens" action={<Badge tone="muted">{tokens.length} active</Badge>}>
        <div className="th-row-list">
          {tokens.map((t) => (
            <ItemRow
              key={t.id}
              avatarLabel="●"
              title={t.device}
              subtitle={`Last used ${t.lastUsed}`}
              trailing={
                <Button variant="small-bad" onClick={() => revoke(t)}>
                  Revoke
                </Button>
              }
            />
          ))}
          {tokens.length === 0 && <p className="th-account-empty">No active device tokens.</p>}
        </div>
      </Panel>

      <Panel title="Project folder on this machine">
        <div className="th-account-paths">
          <label>
            CloudHouse ERP
            <input type="text" defaultValue="D:\CloudHouse\ERP" readOnly />
          </label>
        </div>
      </Panel>
    </>
  );
}
