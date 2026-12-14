interface Analysis {
  cleanResult: {
    summary: string;
    code: string | null;
    cleaned_df: Record<string, unknown>[] | null;
    csv?: string;
  };
  designResult: string;
  hypothesisTestingResult: { figures: string[]; p_values: (string | null)[] };
  analyzeResult: string;
}
