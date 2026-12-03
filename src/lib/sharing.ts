'use client';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      textArea.remove();
    }
  }
}

export async function shareContent(data: {
  title: string;
  text: string;
  url?: string;
}): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share(data);
      return true;
    } catch {
      return false;
    }
  }
  const shareText = `${data.title}\n\n${data.text}${data.url ? `\n\n${data.url}` : ''}`;
  return copyToClipboard(shareText);
}

export async function downloadElementAsPng(
  element: HTMLElement,
  filename: string = 'oddly-result.png'
): Promise<boolean> {
  try {
    const { toPng } = await import('html-to-image');

    // html-to-image iterates every CSSStyleSheet on the page.
    // Cross-origin sheets (e.g. Google Fonts) throw a SecurityError when
    // their cssRules property is read. Passing a filter that skips <link>
    // nodes prevents the library from ever touching those sheets.
    const filter = (node: Node) => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        // Drop external <link rel="stylesheet"> nodes from the clone
        if (el.tagName === 'LINK' && el.getAttribute('rel') === 'stylesheet') {
          const href = el.getAttribute('href') ?? '';
          // Keep only same-origin stylesheets
          if (href.startsWith('http') || href.startsWith('//')) {
            return false;
          }
        }
      }
      return true;
    };

    const options = {
      quality: 1,
      pixelRatio: 2,
      filter,
    };

    let dataUrl: string;
    try {
      dataUrl = await toPng(element, options);
    } catch {
      // Fallback: skip font embedding entirely — avoids all stylesheet access
      dataUrl = await toPng(element, { ...options, skipFonts: true });
    }

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
    return true;
  } catch {
    return false;
  }
}
