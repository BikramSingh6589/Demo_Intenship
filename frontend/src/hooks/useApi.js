import { useCallback, useState } from 'react';

export const useApi = (requestFn) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const execute = useCallback(
    async (...args) => {
      setIsLoading(true);
      setError('');

      try {
        const result = await requestFn(...args);
        setData(result);
        return result;
      } catch (requestError) {
        setError(requestError.message);
        throw requestError;
      } finally {
        setIsLoading(false);
      }
    },
    [requestFn],
  );

  return { data, error, isLoading, execute };
};
