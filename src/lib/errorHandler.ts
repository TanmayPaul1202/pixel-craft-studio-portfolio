/**
 * Maps raw backend/auth errors to safe, user-friendly messages.
 * Full error details are kept in the browser console for debugging,
 * but are never surfaced in UI to avoid leaking schema or internals.
 */
export function getUserFriendlyError(error: unknown): string {
  // Always log full error details client-side for debugging
  // (these are not exposed in UI toasts).
  // eslint-disable-next-line no-console
  console.error('Handled error:', error);

  const message = (
    (error as { message?: string })?.message ?? ''
  ).toLowerCase();

  if (!message) {
    return 'Something went wrong. Please try again.';
  }

  if (
    message.includes('invalid login credentials') ||
    message.includes('invalid email or password')
  ) {
    return 'Invalid email or password.';
  }
  if (message.includes('user already registered')) {
    return 'An account with this email already exists.';
  }
  if (message.includes('email not confirmed')) {
    return 'Please confirm your email address before signing in.';
  }
  if (
    message.includes('rate limit') ||
    message.includes('too many requests')
  ) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  if (message.includes('network') || message.includes('fetch')) {
    return 'Network error. Please check your connection and try again.';
  }
  if (message.includes('jwt') || message.includes('session')) {
    return 'Your session has expired. Please sign in again.';
  }
  if (message.includes('password')) {
    return 'Password does not meet the required criteria.';
  }
  if (
    message.includes('not allowed') ||
    message.includes('permission') ||
    message.includes('denied')
  ) {
    return 'You do not have permission to perform this action.';
  }

  return 'An unexpected error occurred. Please try again.';
}
