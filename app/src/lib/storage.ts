export async function uploadMediaBlob(options: { kind: string; chatId: string; file: Blob | File; mimeType: string }) {
  return Promise.resolve(`https://example.com/${options.kind}/${options.chatId}/${Date.now()}`);
}
