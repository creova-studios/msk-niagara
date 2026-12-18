import { evaluate, parse } from 'groq-js';
import documents from 'virtual:repository-content';

export async function repositoryQuery<T>(query: string, params: Record<string, unknown>): Promise<T> {
  const value = await evaluate(parse(query), { dataset: documents, params });
  return value.get();
}
