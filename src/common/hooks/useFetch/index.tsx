import { useEffect, useState } from "react";
import { IHttp } from "../../interfaces/http.interface";
import Http from "../../lib/httpClient";

type FetchResult<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
};

const useFetch = <T,>(url: string): FetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const http: IHttp = Http();

  useEffect(() => {
    setIsLoading(true);

    http
      .get<T>(url)
      .then((response) => {
        setData(response);
      })
      .catch(() => {
        setError("Erro ao carregar dados");
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [url]);

  return { data, isLoading, error };
};

export default useFetch;
