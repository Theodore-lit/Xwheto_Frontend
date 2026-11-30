/**
 * Utilitaire pour extraire les messages d'erreur du backend
 * Gère différents formats de réponse
 */

interface BackendErrorResponse {
  // Format standard
  detail?: string | { msg?: string; detail?: string };
  message?: string;
  error?: string | { code?: string; message?: string };
  errors?: { [key: string]: string | string[] };
  // Format Xwétô spécifique
  success?: boolean;
}

/**
 * Extrait le message d'erreur principal de la réponse backend
 * Gère le format Xwétô : { success: false, error: { code, message } }
 */
export const getErrorMessage = (
  error: any,
  defaultMessage: string = 'Une erreur est survenue'
): string => {
  if (!error) return defaultMessage;

  const errorData = error.response?.data as BackendErrorResponse | undefined;

  if (!errorData) return defaultMessage;

  // 1. Format Xwétô spécifique : { success: false, error: { code, message } }
  if (!errorData.success && typeof errorData.error === 'object' && errorData.error?.message) {
    return errorData.error.message;
  }

  // 2. Vérifier error.response.data.detail (string ou object)
  if (errorData.detail) {
    if (typeof errorData.detail === 'string') {
      return errorData.detail;
    }
    if (typeof errorData.detail === 'object') {
      if (errorData.detail.msg) return errorData.detail.msg;
      if (errorData.detail.detail) return errorData.detail.detail;
    }
  }

  // 3. Vérifier error.response.data.message
  if (errorData.message && typeof errorData.message === 'string') {
    return errorData.message;
  }

  // 4. Vérifier error.response.data.error (string)
  if (errorData.error && typeof errorData.error === 'string') {
    return errorData.error;
  }

  // 5. Vérifier error.response.data.errors (objet avec liste de champs)
  if (errorData.errors && typeof errorData.errors === 'object') {
    const firstError = Object.values(errorData.errors)[0];
    if (Array.isArray(firstError) && firstError.length > 0) {
      return firstError[0];
    }
    if (typeof firstError === 'string') {
      return firstError;
    }
  }

  // 6. Fallback sur le message du HTTP status
  if (error.response?.statusText) {
    return error.response.statusText;
  }

  // 7. Message par défaut
  return defaultMessage;
};

/**
 * Extrait les erreurs de validation par champ
 * Retourne un objet { fieldName: 'error message' }
 */
export const getFieldErrors = (error: any): { [key: string]: string } => {
  const fieldErrors: { [key: string]: string } = {};
  const errorData = error.response?.data as BackendErrorResponse | undefined;

  if (errorData?.errors && typeof errorData.errors === 'object') {
    Object.entries(errorData.errors).forEach(([field, message]) => {
      if (Array.isArray(message) && message.length > 0) {
        fieldErrors[field] = message[0];
      } else if (typeof message === 'string') {
        fieldErrors[field] = message;
      }
    });
  }

  return fieldErrors;
};
