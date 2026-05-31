export async function requestUserMedia(video = false): Promise<MediaStream> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Media devices are not supported in this browser.');
  }
  return navigator.mediaDevices.getUserMedia({ audio: true, video });
}
