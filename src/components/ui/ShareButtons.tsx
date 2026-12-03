'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Download, Share2, Check } from 'lucide-react';
import { copyToClipboard, shareContent, downloadElementAsPng } from '@/lib/sharing';

interface ShareButtonsProps {
  textToCopy: string;
  shareTitle: string;
  shareText: string;
  downloadRef?: React.RefObject<HTMLElement | null>;
  downloadFilename?: string;
  compact?: boolean;
}

export default function ShareButtons({
  textToCopy,
  shareTitle,
  shareText,
  downloadRef,
  downloadFilename,
  compact = false,
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(textToCopy);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    await shareContent({
      title: shareTitle,
      text: shareText,
      url: typeof window !== 'undefined' ? window.location.href : '',
    });
  };

  const handleDownload = async () => {
    if (!downloadRef?.current) return;
    setDownloading(true);
    await downloadElementAsPng(downloadRef.current, downloadFilename);
    setDownloading(false);
  };

  const btnClass = compact
    ? 'p-2 rounded-full border transition-all duration-200 hover:bg-[#F0F0EE] cursor-pointer'
    : 'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 hover:bg-[#F0F0EE] cursor-pointer';

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        onClick={handleCopy}
        className={btnClass}
        style={{ borderColor: '#E7E7E3', color: '#171717' }}
        title="Copy to clipboard"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="flex items-center gap-2"
            >
              <Check size={14} style={{ color: '#22c55e' }} />
              {!compact && <span style={{ color: '#22c55e' }}>Copied</span>}
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="flex items-center gap-2"
            >
              <Copy size={14} />
              {!compact && 'Copy'}
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <button
        onClick={handleShare}
        className={btnClass}
        style={{ borderColor: '#E7E7E3', color: '#171717' }}
        title="Share"
      >
        <Share2 size={14} />
        {!compact && 'Share'}
      </button>

      {downloadRef && (
        <button
          onClick={handleDownload}
          disabled={downloading}
          className={`${btnClass} disabled:opacity-50`}
          style={{ borderColor: '#E7E7E3', color: '#171717' }}
          title="Download as PNG"
        >
          <Download size={14} />
          {!compact && (downloading ? 'Saving...' : 'Download')}
        </button>
      )}
    </div>
  );
}
