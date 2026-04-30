import { useState, useEffect } from "react";

export default function useFetch(asyncFunction) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    asyncFunction()
      .then((res) => {
        if (isMounted) {
          setData(res)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message)
          setLoading(false)
        }
      });

    return () => {
      isMounted = false
    };
  }, [asyncFunction])

  return { data, loading, error }
}
