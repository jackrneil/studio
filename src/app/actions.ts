'use server';

import {
  suggestUsersForBlocking,
  type SuggestUsersForBlockingInput,
} from '@/ai/flows/suggest-users-for-blocking';

export async function getBlockingSuggestions(input: SuggestUsersForBlockingInput) {
  try {
    const suggestions = await suggestUsersForBlocking(input);
    return { success: true, suggestions };
  } catch (error) {
    console.error('Error in getBlockingSuggestions action:', error);
    // In production, you might want to log this error to a monitoring service.
    // Avoid sending detailed internal error messages to the client.
    return { success: false, error: 'Failed to get suggestions from AI model.' };
  }
}
