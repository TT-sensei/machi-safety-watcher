import { MachiSafetyGame } from './game';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load errors and continue with system fallback
    }
  }

  const canvas = document.getElementById('town-canvas') as HTMLCanvasElement | null;
  if (!canvas) {
    throw new Error('Missing #town-canvas element');
  }

  const game = new MachiSafetyGame(canvas);
  await game.init();
}

void bootstrap();
