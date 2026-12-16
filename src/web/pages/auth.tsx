/** @jsxImportSource hono/jsx */
import type { Child, FC } from 'hono/jsx';
import { Bare, Logo } from '../ui.js';
import { PRESETS } from '../../presets/index.js';
import { datesLabel } from '../terms.js';

/**
 * The posters shown beside the sign-in and setup forms (ADR-051): the app's own, the same for every install. Their
 * names and dates come from the ready-made collections themselves, so the board never says something the app doesn't do.
 */
export const AUTH_ART = ['seasonal-christmas', 'seasonal-halloween', 'seasonal-valentine', 'chart-top-movies', 'seasonal-thanksgiving', 'basic-released-movies'];

const board = AUTH_ART.flatMap((key) => {
  const d = PRESETS.find((p) => p.definition.slug === key)?.definition;
  return d ? [{ key, name: d.name, dates: datesLabel(d.window as { type: string; from?: string; to?: string } | null) }] : [];
});

/** Form on paper, the collections on the black rail beside it. The board is decoration: the form says everything needed. */
const AuthPage: FC<{ title: string; children?: Child }> = ({ title, children }) => (
  <Bare title={title}>
    <div class="auth-form">{children}</div>
    <aside class="auth-board" aria-hidden="true">
      <ul>
        {board.map((b) => (
          <li>
            <img src={`/art/${b.key}`} alt="" width={320} height={480} decoding="async" />
            <b>{b.name}</b>
            <span class="num">{b.dates}</span>
          </li>
        ))}
      </ul>
      <p>Collections that appear and go away on their dates.</p>
    </aside>
  </Bare>
);

export const Login: FC<{ error?: string | null; server?: string }> = ({ error, server }) => (
  <AuthPage title="Sign in">
    <form method="post" action="/login">
      <div class="auth-brand"><Logo size={40} /><span>Maverick<small>Jellyfin Complete</small></span></div>
      <h1>Sign in</h1>
      <p>Use a Jellyfin administrator account{server ? <> on <span class="auth-server">{server}</span></> : ''}.</p>
      {error ? <p class="auth-err" role="alert">{error}</p> : null}
      <div class="field"><label for="u">Username</label><input id="u" name="username" type="text" autocomplete="username" autofocus required /></div>
      <div class="field"><label for="p">Password</label><input id="p" name="password" type="password" autocomplete="current-password" /></div>
      <button class="btn primary lg" type="submit">Sign in</button>
    </form>
  </AuthPage>
);

export const Setup: FC<{ error?: string | null; url?: string; needsCode?: boolean }> = ({ error, url, needsCode }) => (
  <AuthPage title="Connect Jellyfin">
    <form method="post" action="/setup">
      <div class="auth-brand"><Logo size={40} /><span>Maverick<small>Jellyfin Complete</small></span></div>
      <h1>Connect Jellyfin</h1>
      <p>Tell the app where Jellyfin is. Create an API key in Jellyfin under Dashboard → API Keys. After this, sign in with a Jellyfin administrator account. Nothing changes in Jellyfin until you approve it.</p>
      {error ? <p class="auth-err" role="alert">{error}</p> : null}
      <div class="field"><label for="url">Jellyfin address</label><input id="url" name="url" type="url" value={url ?? ''} placeholder="http://your-server:8096" autofocus required /></div>
      <div class="field"><label for="key">API key</label><input id="key" name="apiKey" type="password" autocomplete="off" required /></div>
      {needsCode ? (
        <div class="field"><label for="code">Setup code</label><input id="code" name="setupCode" type="text" autocomplete="off" required placeholder="XXXX-XXXX" class="num" /><span class="hint">Printed in this app’s log when it starts, for example with <code>docker logs maverick-jellyfin-complete</code>. It stops anyone else who can reach this page from connecting it first.</span></div>
      ) : null}
      <button class="btn primary lg" type="submit">Test and save</button>
    </form>
  </AuthPage>
);
