import type { Router } from 'express';

type RouterStack = {
  stack: Array<{
    route?: {
      path: string | RegExp;
      methods: Record<string, boolean>;
    };
  }>;
};

/**
 * @name routerOptions
 * @description Sets up an OPTIONS handler for a route that returns allowed HTTP methods
 */
export function routerOptions(router: Router, path: string): void {
  const methods: string[] = [];
  const stack = (router as unknown as RouterStack).stack;

  for (const layer of stack) {
    if (!layer.route) continue;
    if (layer.route.path !== path) continue;

    for (const method of Object.keys(layer.route.methods)) {
      const upper = method.toUpperCase();
      if (!methods.includes(upper)) methods.push(upper);
    }
  }

  if (!methods.includes('OPTIONS')) methods.push('OPTIONS');

  router.options(path, (req, res) => {
    res.set('Allow', methods.join(','));
    res.status(204).send();
  });
}
