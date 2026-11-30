// Clears the signed-in session without touching preferences such as the chosen language.
export function clearAuthStorage(): void {
  try {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user_data')
  } catch {
    /* storage can be unavailable in private mode */
  }
}
