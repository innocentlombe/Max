// Gmail Integration utility using Google Identity Services and Gmail API

let accessToken: string | null = null;

const GMAIL_SCOPES = [
  'https://mail.google.com/',
  'https://www.googleapis.com/auth/gmail.send',
  'https://www.googleapis.com/auth/gmail.readonly'
].join(' ');

export function authenticateGmail(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (accessToken) {
      resolve(accessToken);
      return;
    }

    if (!(window as any).google || !(window as any).google.accounts) {
      reject(new Error('Google Identity Services script not loaded.'));
      return;
    }

    // In AI Studio OAuth environment, client ID is managed or we request token via GIS
    const client = (window as any).google.accounts.oauth2.initTokenClient({
      client_id: 'avid-nebula-dxq1s.apps.googleusercontent.com', // Will use runtime Google OAuth client
      scope: GMAIL_SCOPES,
      callback: (response: any) => {
        if (response.error) {
          reject(new Error(response.error_description || response.error));
          return;
        }
        accessToken = response.access_token;
        resolve(accessToken!);
      },
    });

    client.requestAccessToken({ prompt: 'consent' });
  });
}

export async function sendGmailMessage(to: string, subject: string, bodyText: string): Promise<boolean> {
  try {
    const token = await authenticateGmail();
    
    // Construct RFC 5822 email message
    const emailLines = [
      `To: ${to}`,
      `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=utf-8',
      '',
      bodyText,
    ];
    const email = emailLines.join('\r\n');
    const base64EncodedEmail = btoa(unescape(encodeURIComponent(email)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const res = await fetch('https://www.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw: base64EncodedEmail }),
    });

    if (!res.ok) {
      const errData = await res.json();
      console.error('Gmail send error:', errData);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to send Gmail message:', error);
    return false;
  }
}
