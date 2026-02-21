
/**
 * Memory API client functions
 */

import type {
  CoreMemoryBlocks,
  CoreMemoryLabel,
  ArchivalMemory,
  MemoryStats,
  MemorySearchResponse,
  TranscriptResponse,
  SessionStateResponse,
  DailyLogResponse,
  DailyLogListResponse,
  MemoryFileResponse,
  ReindexResponse,
} from '../types/memory';
import { getApiBase } from './api';
import { apiRequest } from './request';

const MEMORY_ENDPOINT = '/memory';

export const memoryApi = {
  /**
   * Get all core memory blocks
   */
  async getCoreMemory(userId: string = 'default-user', chatId?: string | null): Promise&lt;CoreMemoryBlocks&gt; {
    const params = new URLSearchParams({ user_id: userId });
    if (chatId) {
      params.set('chat_id', chatId);
    }
    const data = await apiRequest&lt;{ blocks: CoreMemoryBlocks }&gt;(`${MEMORY_ENDPOINT}/core?${params}`);
    return data.blocks;
  },

  /**
   * Update a specific core memory block
   */
  async updateCoreMemoryBlock(
    label: CoreMemoryLabel,
    content: string,
    userId: string = 'default-user'
  ): Promise&lt;void&gt; {
    return apiRequest&lt;void&gt;(`${MEMORY_ENDPOINT}/core`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        label,
        content,
        user_id: userId,
      }),
    });
  },

  /**
   * Search archival memories
   */
  async searchArchivalMemory(
    query: string = '',
    userId: string = 'default-user',
    limit: number = 20,
    offset: number = 0
  ): Promise&lt;MemorySearchResponse&gt; {
    const params = new URLSearchParams({
      user_id: userId,
      limit: limit.toString(),
      offset: offset.toString(),
    });

    if (query) {
      params.set('query', query);
    }

    return apiRequest&lt;MemorySearchResponse&gt;(`${MEMORY_ENDPOINT}/archival?${params}`);
  },

  /**
   * Delete an archival memory by ID
   */
  async deleteArchivalMemory(memoryId: string): Promise&lt;void&gt; {
    return apiRequest&lt;void&gt;(`${MEMORY_ENDPOINT}/archival/${encodeURIComponent(memoryId)}`, {
      method: 'DELETE',
    });
  },

  /**
   * Get memory statistics
   */
  async getMemoryStats(userId: string = 'default-user'): Promise&lt;MemoryStats&gt; {
    return apiRequest&lt;MemoryStats&gt;(`${MEMORY_ENDPOINT}/stats?user_id=${encodeURIComponent(userId)}`);
  },

  // --- Session &amp; Memory File APIs (Phase 6) ---

  /**
   * List all available daily memory log dates
   */
  async listDailyLogs(): Promise&lt;DailyLogListResponse&gt; {
    return apiRequest&lt;DailyLogListResponse&gt;(`${MEMORY_ENDPOINT}/daily`);
  },

  /**
   * Get a specific daily memory log by date
   */
  async getDailyLog(date: string): Promise&lt;DailyLogResponse&gt; {
    return apiRequest&lt;DailyLogResponse&gt;(`${MEMORY_ENDPOINT}/daily/${encodeURIComponent(date)}`);
  },

  /**
   * Get the curated MEMORY.md content
   */
  async getMemoryFile(): Promise&lt;MemoryFileResponse&gt; {
    return apiRequest&lt;MemoryFileResponse&gt;(`${MEMORY_ENDPOINT}/file`);
  },

  /**
   * Get session transcript entries
   */
  async getSessionTranscript(sessionId: string, lastN?: number): Promise&lt;TranscriptResponse&gt; {
    const params = new URLSearchParams();
    if (lastN !== undefined) {
      params.set('last_n', lastN.toString());
    }
    const url = `/session/${encodeURIComponent(sessionId)}/transcript`;
    const qs = params.toString();
    return apiRequest&lt;TranscriptResponse&gt;(qs ? `${url}?${qs}` : url);
  },

  /**
   * Get mirrored agent state for a session
   */
  async getSessionState(sessionId: string): Promise&lt;SessionStateResponse&gt; {
    return apiRequest&lt;SessionStateResponse&gt;(`/session/${encodeURIComponent(sessionId)}/state`);
  },

  /**
   * Trigger re-index of markdown memories into LanceDB
   */
  async reindexMemories(clearExisting: boolean = false): Promise&lt;ReindexResponse&gt; {
    return apiRequest&lt;ReindexResponse&gt;(`${MEMORY_ENDPOINT}/reindex`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clear_existing: clearExisting }),
    });
  },
};

