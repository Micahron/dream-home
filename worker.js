import indexHtml from './index.html';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Serve the app for root and any sub-path
    return new Response(indexHtml, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        // Allow Supabase realtime and external scripts to load
        'X-Frame-Options': 'SAMEORIGIN',
      },
    });
  },
};
