/**
 * Keep the Netlify staging domain (rogerthatroll.netlify.app) and every deploy
 * preview (*--rogerthatroll.netlify.app) out of search results, so Google only
 * indexes rogerthatrolloff.com. The production domain is untouched.
 *
 * A host check is needed because _headers / netlify.toml headers apply to
 * every domain on the site and can't target one hostname.
 */
type Context = { next: () => Promise<Response> };

export default async (request: Request, context: Context) => {
  const response = await context.next();
  if (new URL(request.url).hostname.endsWith('.netlify.app')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
};

export const config = { path: '/*' };
