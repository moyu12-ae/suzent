
/**
 * Skills API client functions
 */

import { getApiBase } from './api';
import { apiRequest } from './request';
import { Skill } from '../types/skills';

export async function fetchSkills(): Promise&lt;Skill[]&gt; {
  return apiRequest&lt;Skill[]&gt;('/skills');
}

export async function reloadSkills(): Promise&lt;{ loaded: string[], failed: string[] }&gt; {
  return apiRequest&lt;{ loaded: string[], failed: string[] }&gt;('/skills/reload', {
    method: 'POST'
  });
}

export async function toggleSkill(skillName: string, enabled: boolean): Promise&lt;void&gt; {
  return apiRequest&lt;void&gt;(`/skills/${skillName}/toggle`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ enabled })
  });
}

