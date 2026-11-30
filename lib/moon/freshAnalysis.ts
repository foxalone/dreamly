const freshAttempts = new Set<string>();

export function markFreshMoonAnalysis(attemptId?: string) {
  if (attemptId) freshAttempts.add(attemptId);
}

export function takeFreshMoonAnalysis(attemptId: string) {
  return freshAttempts.delete(attemptId);
}
