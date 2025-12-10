export async function requestBrowserFullscreen(element: HTMLElement): Promise<void> {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await element.requestFullscreen();
    }
  } catch (error) {
    console.error('Fullscreen request failed:', error);
  }
}

export function isFullscreen(): boolean {
  return !!document.fullscreenElement;
}

export function onFullscreenChange(callback: (isFullscreen: boolean) => void): () => void {
  const handler = () => callback(isFullscreen());
  document.addEventListener('fullscreenchange', handler);
  return () => document.removeEventListener('fullscreenchange', handler);
}
