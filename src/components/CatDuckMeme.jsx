import AnimatedDuck from './AnimatedDuck';
import { HeartIcon } from './Decor';
import { birthdayConfig } from '../config/birthdayConfig';

function Cat() {
  return (
    <svg className="cat" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="188" rx="62" ry="8" fill="rgba(95,115,48,.14)" />
      <path className="cat__tail" d="M150 168 C 190 170 196 130 176 118" fill="none" stroke="#e8b988" strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="100" cy="152" rx="50" ry="40" fill="#f6e3cb" stroke="#d9b48a" strokeWidth="2.5" />
      <ellipse cx="100" cy="162" rx="30" ry="26" fill="#fff6e8" />
      {/* ears */}
      <path d="M44 70 L50 14 L92 46 Z" fill="#f6e3cb" stroke="#d9b48a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M156 70 L150 14 L108 46 Z" fill="#f6e3cb" stroke="#d9b48a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 54 L56 28 L78 46 Z" fill="#f9b8c8" />
      <path d="M146 54 L144 28 L122 46 Z" fill="#f9b8c8" />
      {/* head */}
      <ellipse cx="100" cy="94" rx="64" ry="52" fill="#f6e3cb" stroke="#d9b48a" strokeWidth="2.5" />
      <path d="M100 44 L100 62 M86 48 L89 62 M114 48 L111 62" stroke="#e8b988" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="46" cy="106" rx="12" ry="7.5" fill="#f9b8c8" opacity=".75" />
      <ellipse cx="154" cy="106" rx="12" ry="7.5" fill="#f9b8c8" opacity=".75" />
      {/* side-eye */}
      {[74, 126].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="92" rx="16" ry="18" fill="#fff" stroke="#c9a47a" strokeWidth="2" />
          <circle className="cat__pupil" cx={cx + 5} cy="95" r="8.5" fill="#4a3426" />
          <circle className="cat__pupil" cx={cx + 8} cy="91" r="2.6" fill="#fff" />
          <path d={`M${cx - 18} 82 Q${cx} 70 ${cx + 18} 82 L${cx + 18} 86 L${cx - 18} 86 Z`} fill="#f6e3cb" stroke="#c9a47a" strokeWidth="2" strokeLinejoin="round" />
        </g>
      ))}
      <path d="M94 108 L106 108 L100 115 Z" fill="#f08aab" stroke="#e0789a" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M100 115 Q96 124 88 121 M100 115 Q104 124 112 121" fill="none" stroke="#a37a56" strokeWidth="2.6" strokeLinecap="round" />
      <g stroke="#c9a47a" strokeWidth="2" strokeLinecap="round">
        <path d="M60 112 L28 106 M60 118 L30 124 M140 112 L172 106 M140 118 L170 124" />
      </g>
      {/* paws */}
      <ellipse cx="80" cy="184" rx="15" ry="8" fill="#fff6e8" stroke="#d9b48a" strokeWidth="2" />
      <ellipse cx="120" cy="184" rx="15" ry="8" fill="#fff6e8" stroke="#d9b48a" strokeWidth="2" />
    </svg>
  );
}

/** Sticker-style cat & duck scene for the bottom of page 2. */
export default function CatDuckMeme({ caption = birthdayConfig.text.page2.memeCaption }) {
  return (
    <figure className="meme">
      <div className="meme__sticker">
        <div className="meme__cat"><Cat /></div>
        <HeartIcon size={26} className="meme__heart meme__heart--a" />
        <HeartIcon size={16} className="meme__heart meme__heart--b" fill="var(--c-pink)" />
        <div className="meme__duck"><AnimatedDuck mood="flower" size="100%" flip /></div>
      </div>
      <figcaption className="meme__caption">{caption}</figcaption>
    </figure>
  );
}
