export async function guestApplication<T>(action: string,data: object = {}) {
  const response = await fetch("/api/coaching-applications",{
    method:"POST",cache:"no-store",signal:AbortSignal.timeout(12000),
    headers:{"Content-Type":"application/json"},body:JSON.stringify({ ...data,action }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result?.error ?? "coach_request_unavailable");
  return result as T;
}
