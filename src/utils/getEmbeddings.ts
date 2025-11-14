
export async function getEmbeddings(text: string) {
  const mockVector = Array(512).fill(0).map(() => Math.random());
  return mockVector;
}
