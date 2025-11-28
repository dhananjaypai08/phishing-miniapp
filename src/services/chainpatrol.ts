const API_BASE_URL = 'https://app.chainpatrol.io/api/v2';

export interface CheckResponse {
  status: 'ALLOWED' | 'BLOCKED';
  source: string;
  sources: Array<{
    source: string;
    status: 'ALLOWED' | 'BLOCKED' | 'UNKNOWN';
  }>;
}

export interface ReportResponse {
  id: number;
  createdAt: string;
  organization: {
    id: number;
    slug: string;
    name: string;
  };
}

export interface ReportRequest {
  organizationSlug?: string;
  discordGuildId?: string;
  telegramGroupId?: string;
  title: string;
  description: string;
  contactInfo?: string;
  attachmentUrls?: string[];
  externalSubmissionLink?: string;
  userAgent?: string;
  referrer?: string;
  rawAssetsInput?: string;
  assets: Array<{
    content: string;
    status?: 'UNKNOWN';
    screenshot?: {
      url?: string;
      takenBy?: string;
    };
  }>;
  externalReporter?: {
    platformIdentifier: string;
    platform: string;
    displayName: string;
    avatarUrl?: string;
  };
}

export async function checkUrl(url: string): Promise<CheckResponse> {
  const response = await fetch(`${API_BASE_URL}/asset/check`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ content: url }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

export async function reportUrl(data: ReportRequest): Promise<ReportResponse> {
  const response = await fetch(`${API_BASE_URL}/report/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

