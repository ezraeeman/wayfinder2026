/* Add the full, shareable YouTube or Vimeo URL here once uploaded.
   For an unlisted Vimeo video, retain the privacy hash in the URL. */
const VIDEO_URL = 'https://youtu.be/rodBTdv9A70';

function getVideo(source) {
  try {
    const url = new URL(source);
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (url.protocol !== 'https:') return null;
    if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
      const id = host === 'youtu.be' ? url.pathname.split('/')[1] :
        url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
      if (!/^[\w-]{11}$/.test(id || '')) return null;
      return { provider:'YouTube', embed:'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0', watch:'https://www.youtube.com/watch?v=' + id };
    }
    if (['vimeo.com', 'player.vimeo.com'].includes(host)) {
      const match = url.pathname.match(/^\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?\/?$/);
      if (!match) return null;
      const hash = url.searchParams.get('h') || match[2];
      if (hash && !/^[a-zA-Z0-9]+$/.test(hash)) return null;
      const args = new URLSearchParams({ autoplay:'1', dnt:'1', title:'0', byline:'0', portrait:'0' });
      if (hash) args.set('h', hash);
      return { provider:'Vimeo', embed:'https://player.vimeo.com/video/' + match[1] + '?' + args.toString(), watch:'https://vimeo.com/' + match[1] + (hash ? '/' + hash : '') };
    }
  } catch {}
  return null;
}
const video = getVideo(VIDEO_URL);
if (video) {
  const play = document.querySelector('#play-film');
  const status = document.querySelector('#player-status');
  const external = document.querySelector('#external-video');
  status.hidden = true;
  external.href = video.watch;
  external.textContent = 'Watch on ' + video.provider + ' ↗';
  external.hidden = false;
  play.hidden = false;
  play.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = video.embed;
    iframe.title = 'The Other Side of the Screen — video essay by Ezra Eeman';
    iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    document.querySelector('#film-player').replaceChildren(iframe);
    iframe.focus();
  }, { once:true });
}
